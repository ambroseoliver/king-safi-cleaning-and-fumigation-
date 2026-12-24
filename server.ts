import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

// Ephemeral fallback avoids hardcoded secrets while remaining stable within a process lifetime
const CSRF_SECRET = process.env.CSRF_SECRET || crypto.randomBytes(32).toString('hex');
const CSRF_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

const ALLOWED_SERVICE_SLUGS = new Set([
  'residential-cleaning',
  'commercial-cleaning',
  'office-cleaning',
  'deep-cleaning',
  'post-construction-cleaning',
  'carpet-upholstery-cleaning',
  'fumigation',
]);

const ALLOWED_FREQUENCIES = new Set(['one-time', 'weekly', 'bi-weekly', 'monthly']);
const ALLOWED_PROPERTY_TYPES = new Set(['home', 'apartment', 'office', 'retail', 'other']);
const ALLOWED_CONTACT_TOPICS = new Set([
  'general',
  'quote',
  'commercial',
  'existing-booking',
  'privacy',
  'accessibility',
]);

const SITEMAP_PATHS = [
  '/',
  '/about',
  '/services',
  '/services/residential-cleaning',
  '/services/commercial-cleaning',
  '/services/office-cleaning',
  '/services/deep-cleaning',
  '/services/post-construction-cleaning',
  '/services/carpet-upholstery-cleaning',
  '/services/fumigation',
  '/pricing',
  '/contact',
  '/blog',
  '/blog/room-by-room-deep-cleaning-checklist',
  '/blog/preparing-your-home-for-a-move-out-clean',
  '/blog/office-cleaning-schedule-by-team-size',
  '/blog/fragrance-free-cleaning-guide',
  '/faq',
  '/privacy-policy',
  '/cookie-policy',
  '/terms',
  '/accessibility',
];

function signCsrfToken(): { token: string; expiresAt: number } {
  const issuedAt = Date.now();
  const nonce = crypto.randomBytes(16).toString('hex');
  const payload = `${issuedAt}.${nonce}`;
  const sig = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');
  return {
    token: `${payload}.${sig}`,
    expiresAt: issuedAt + CSRF_TTL_MS,
  };
}

function verifyCsrfToken(rawToken: unknown): boolean {
  if (typeof rawToken !== 'string') return false;
  const parts = rawToken.split('.');
  if (parts.length !== 3) return false;
  const [issuedStr, nonce, providedSig] = parts;
  if (!/^\d{10,16}$/.test(issuedStr) || !/^[a-f0-9]{32}$/.test(nonce) || !/^[a-f0-9]{64}$/.test(providedSig)) {
    return false;
  }
  const issuedAt = Number(issuedStr);
  const age = Date.now() - issuedAt;
  if (age < 0 || age > CSRF_TTL_MS) return false;
  const payload = `${issuedStr}.${nonce}`;
  const expectedSig = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');
  const a = Buffer.from(providedSig, 'hex');
  const b = Buffer.from(expectedSig, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

// Sliding-window in-memory rate limiter with bounded size
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const rateBuckets = new Map<string, number[]>();

function checkRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (rateBuckets.size > 5000) {
    for (const [k, timestamps] of rateBuckets.entries()) {
      const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (recent.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, recent);
    }
  }
  const existing = rateBuckets.get(key) || [];
  const recent = existing.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0];
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)),
    };
  }
  recent.push(now);
  rateBuckets.set(key, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return email.length >= 5 && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s().-]+$/.test(phone);
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveBaseUrl(req: Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
    return envUrl.replace(/\/+$/, '');
  }
  const forwardedHost = (req.headers['x-forwarded-host'] as string | undefined)?.split(',')[0]?.trim();
  const host = (forwardedHost || req.headers.host || `localhost:${PORT}`).replace(/[^a-zA-Z0-9.:-]/g, '');
  const protocol = req.protocol === 'https' || req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
  return `${protocol}://${host}`;
}

function checkSameOrigin(req: Request): boolean {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const forwardedHost = (req.headers['x-forwarded-host'] as string | undefined)?.split(',')[0]?.trim().toLowerCase();
    const reqHost = (req.headers.host || '').toLowerCase();
    return originHost === forwardedHost || originHost === reqHost;
  } catch {
    return false;
  }
}

interface StoredSubmission {
  id: string;
  type: 'quote' | 'contact';
  createdAt: string;
  summary: string;
}

// Bounded memory log for demo confirmation tracking (replace with email/CRM integration in production)
const recentSubmissions: StoredSubmission[] = [];
function recordSubmission(entry: StoredSubmission) {
  recentSubmissions.unshift(entry);
  if (recentSubmissions.length > 200) {
    recentSubmissions.length = 200;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Security headers (kept iframe-friendly — omits X-Frame-Options)
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    if (isProduction) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  // Handle malformed JSON gracefully
  app.use((err: Error & { status?: number }, _req: Request, res: Response, next: NextFunction) => {
    if (err && err.status === 400) {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }
    next(err);
  });

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const lastMod = new Date().toISOString().split('T')[0];
    const entries = SITEMAP_PATHS.map((routePath) => {
      const priority = routePath === '/' ? '1.0' : routePath.startsWith('/services/') ? '0.9' : routePath === '/pricing' ? '0.9' : '0.7';
      const changefreq = routePath.startsWith('/blog') ? 'monthly' : routePath.includes('policy') || routePath === '/terms' || routePath === '/accessibility' ? 'yearly' : 'weekly';
      return [
        '  <url>',
        `    <loc>${xmlEscape(`${baseUrl}${routePath}`)}</loc>`,
        `    <lastmod>${lastMod}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    }).join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    );
  });

  // Dynamic robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    res
      .type('text/plain')
      .send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  // CSRF token endpoint
  app.get('/api/csrf', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const { token, expiresAt } = signCsrfToken();
    res.json({ ok: true, token, expiresAt });
  });

  // Quote submission endpoint
  app.post('/api/quote', (req: Request, res: Response) => {
    if (!checkSameOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
      return;
    }
    if (req.headers['x-requested-with'] !== 'fetch' || !verifyCsrfToken(req.headers['x-csrf-token'])) {
      res.status(403).json({ ok: false, error: 'Your session expired. Please refresh and submit again.' });
      return;
    }

    const clientIp = req.ip || 'unknown';
    const rate = checkRateLimit(`quote:${clientIp}`);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({
        ok: false,
        error: 'Too many requests received. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};

    // Honeypot & timing spam check
    const honeypot = sanitizeText(body.companyWebsite, 200);
    if (honeypot.length > 0) {
      res.status(200).json({ ok: true, referenceId: `QTE-${crypto.randomBytes(3).toString('hex').toUpperCase()}` });
      return;
    }
    const renderedAt = Number(body.renderedAt);
    if (!Number.isFinite(renderedAt) || Date.now() - renderedAt < 1200) {
      res.status(400).json({ ok: false, error: 'Please take a moment to review your details before submitting.' });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 32);
    const postcode = sanitizeText(body.postcode, 24);
    const service = sanitizeText(body.service, 60);
    const frequency = sanitizeText(body.frequency, 24);
    const propertyType = sanitizeText(body.propertyType, 24);
    const bedrooms = Number(body.bedrooms);
    const bathrooms = Number(body.bathrooms);
    const squareFeet = sanitizeText(body.squareFeet, 24);
    const preferredDate = sanitizeText(body.preferredDate, 20);
    const notes = sanitizeText(body.notes, 1500);
    const fragranceFree = Boolean(body.fragranceFree);
    const consent = Boolean(body.consent);

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (!isValidPhone(phone)) fieldErrors.phone = 'Please enter a valid phone number.';
    if (postcode.length < 3) fieldErrors.postcode = 'Please enter your postcode or service area.';
    if (!ALLOWED_SERVICE_SLUGS.has(service)) fieldErrors.service = 'Please select a cleaning service.';
    if (!ALLOWED_FREQUENCIES.has(frequency)) fieldErrors.frequency = 'Please select a cleaning frequency.';
    if (!ALLOWED_PROPERTY_TYPES.has(propertyType)) fieldErrors.propertyType = 'Please select a property type.';
    if (!Number.isFinite(bedrooms) || bedrooms < 0 || bedrooms > 20) fieldErrors.bedrooms = 'Please enter a valid room count.';
    if (!Number.isFinite(bathrooms) || bathrooms < 0 || bathrooms > 20) fieldErrors.bathrooms = 'Please enter a valid bathroom count.';
    if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      fieldErrors.preferredDate = 'Please select a valid date.';
    }
    if (!consent) fieldErrors.consent = 'Please confirm you agree to our privacy notice so we can reply.';

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({ ok: false, error: 'Please correct the highlighted fields.', fieldErrors });
      return;
    }

    const referenceId = `QTE-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    recordSubmission({
      id: referenceId,
      type: 'quote',
      createdAt: new Date().toISOString(),
      summary: `${service} (${frequency}) — ${squareFeet || `${bedrooms}br/${bathrooms}ba`} — fragranceFree:${fragranceFree ? 'yes' : 'no'} — notesLen:${notes.length}`,
    });

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      message: `Thank you, ${fullName}. Your quote request has been recorded under reference ${referenceId}.`,
    });
  });

  // Contact form submission endpoint
  app.post('/api/contact', (req: Request, res: Response) => {
    if (!checkSameOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
      return;
    }
    if (req.headers['x-requested-with'] !== 'fetch' || !verifyCsrfToken(req.headers['x-csrf-token'])) {
      res.status(403).json({ ok: false, error: 'Your session expired. Please refresh and submit again.' });
      return;
    }

    const clientIp = req.ip || 'unknown';
    const rate = checkRateLimit(`contact:${clientIp}`);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};

    const honeypot = sanitizeText(body.companyWebsite, 200);
    if (honeypot.length > 0) {
      res.status(200).json({ ok: true, referenceId: `MSG-${crypto.randomBytes(3).toString('hex').toUpperCase()}` });
      return;
    }
    const renderedAt = Number(body.renderedAt);
    if (!Number.isFinite(renderedAt) || Date.now() - renderedAt < 1200) {
      res.status(400).json({ ok: false, error: 'Please take a moment to review your message before sending.' });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 32);
    const topic = sanitizeText(body.topic, 40);
    const message = sanitizeText(body.message, 2500);
    const consent = Boolean(body.consent);

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) fieldErrors.fullName = 'Please enter your name.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (phone && !isValidPhone(phone)) fieldErrors.phone = 'Please enter a valid phone number or leave blank.';
    if (!ALLOWED_CONTACT_TOPICS.has(topic)) fieldErrors.topic = 'Please choose a subject.';
    if (message.length < 10) fieldErrors.message = 'Please include a short message (at least 10 characters).';
    if (!consent) fieldErrors.consent = 'Please confirm you agree to our privacy notice.';

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({ ok: false, error: 'Please correct the highlighted fields.', fieldErrors });
      return;
    }

    const referenceId = `MSG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    recordSubmission({
      id: referenceId,
      type: 'contact',
      createdAt: new Date().toISOString(),
      summary: `${topic} — msgLen:${message.length}`,
    });

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      message: `Thank you, ${fullName}. Your enquiry has been received under reference ${referenceId}.`,
    });
  });

  // Return JSON 404 for unknown API paths
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  if (!isProduction) {
    // Serve a clean zero-WebSocket Vite client shim when running inside the proxy preview
    // so Vite's default HMR port (24678) never throws unhandled WebSocket errors.
    app.get('/@vite/client', (_req: Request, res: Response) => {
      res.type('application/javascript').send(`
const sheetsMap = new Map();

export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  }
  style.textContent = content;
}

export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}

export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}

export function injectQuery(url, queryToInject) {
  if (!url.startsWith('.') && !url.startsWith('/')) return url;
  const [pathname, hash] = url.split('#');
  const sep = pathname.includes('?') ? '&' : '?';
  return pathname + sep + queryToInject + (hash ? '#' + hash : '');
}

export class ErrorOverlay extends HTMLElement {}
`);
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let html = fs.readFileSync(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, '.');
    const assetsDir = path.join(distDir, 'assets');
    if (fs.existsSync(assetsDir)) {
      app.use(
        '/assets',
        express.static(assetsDir, {
          immutable: true,
          maxAge: '1y',
        }),
      );
    }
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1h',
      }),
    );
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kinga Safi website running on http://localhost:${PORT} (${isProduction ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
