import React from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useCookieConsent } from '../lib/cookieConsent';
import { Link } from '../lib/router';
import { buildBreadcrumbSchema, PageMeta } from '../lib/seo';
import { Breadcrumbs } from '../components/UI';

function LegalShell({
  title,
  description,
  slug,
  children,
}: {
  title: string;
  description: string;
  slug: string;
  children: React.ReactNode;
}) {
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: title, to: slug },
  ];

  return (
    <>
      <PageMeta
        title={`${title} | ${SITE_CONFIG.brandName}`}
        description={description}
        structuredData={buildBreadcrumbSchema(window.location.origin, breadcrumbs)}
      />
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[820px] px-6 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-tight text-[#111E22]">
            {title}
          </h1>
          <p className="mt-3 text-xs text-[#5C6B73]">
            This website provides general information. Confirm service and booking terms directly
            with {SITE_CONFIG.legalName}.
          </p>
          <div className="mt-10 space-y-8 text-[15px] leading-[1.75] text-[#334147]">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      description={`Privacy information for ${SITE_CONFIG.brandName} website visitors and enquiries.`}
      slug="/privacy-policy"
    >
      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">1. Who we are</h2>
        <p className="mt-3">
          This website is for {SITE_CONFIG.brandName}, operated by {SITE_CONFIG.legalName} in{' '}
          {SITE_CONFIG.country}. For privacy enquiries, email{' '}
          <a
            href={SITE_CONFIG.emailComposeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0F5257] underline"
          >
            {SITE_CONFIG.privacyEmail}
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">2. Information we collect</h2>
        <p className="mt-3">
          The quote and contact forms prepare a message for WhatsApp. Your details are not sent to
          this website when you fill in a form; they are shared with WhatsApp only if you choose to
          send the prepared message. The website stores your cookie-consent preferences in your
          browser.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">3. Why we use your information</h2>
        <p className="mt-3">
          If you send an enquiry by WhatsApp or email, the details you provide may be used to
          respond to that enquiry and discuss a requested service. Contact us if you have a
          question about information you have shared with Kinga Safi.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">4. Storage, retention &amp; third-party processors</h2>
        <p className="mt-3">
          The website does not submit form details to its server. If you choose to send a message
          through WhatsApp or email, that service will process it under its own terms and privacy
          practices. Contact Kinga Safi for information about handling of enquiries received by the
          business.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">5. Your privacy rights</h2>
        <p className="mt-3">
          For questions about an enquiry you have sent to Kinga Safi, contact us at{' '}
          <a
            href={SITE_CONFIG.emailComposeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0F5257] underline"
          >
            {SITE_CONFIG.privacyEmail}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function CookiePolicyPage() {
  const { preferences, openPreferences } = useCookieConsent();

  return (
    <LegalShell
      title="Cookie Policy"
      description={`Information about website storage and optional cookies for ${SITE_CONFIG.brandName}.`}
      slug="/cookie-policy"
    >
      <section className="rounded-xl border border-[#DCE2E0] bg-[#F9FAFB] p-6">
        <h2 className="text-base font-semibold text-[#111E22]">Your current preference</h2>
        <p className="mt-2 text-sm text-[#334147]">
          {preferences
            ? `Strictly necessary: Active · Analytics: ${preferences.analytics ? 'Allowed' : 'Disabled'} · Marketing: ${preferences.marketing ? 'Allowed' : 'Disabled'}.`
            : 'You have not yet saved optional cookie preferences. Analytics and marketing cookies remain disabled.'}
        </p>
        <button
          type="button"
          onClick={openPreferences}
          className="mt-4 min-h-[42px] rounded-lg bg-[#0F5257] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0B3E42]"
        >
          Manage cookie preferences
        </button>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">1. Strictly necessary cookies &amp; storage</h2>
        <p className="mt-3">
          Essential browser storage remembers your cookie preferences
          (`king_safi_cookie_consent_v1`). It is required to save your choice.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">2. Analytics cookies (optional)</h2>
        <p className="mt-3">
          No third-party analytics tracker runs by default in this build. If you add analytics
          later, gate script loading behind the Analytics consent flag so it activates only after
          explicit opt-in.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">3. Marketing cookies (optional)</h2>
        <p className="mt-3">
          No advertising pixels or marketing cookies are loaded by default. Any future campaign
          tags should be similarly gated behind explicit Marketing consent.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell
      title="Terms & Conditions"
      description={`General booking information for ${SITE_CONFIG.brandName} cleaning and fumigation enquiries.`}
      slug="/terms"
    >
      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">1. Estimates &amp; confirmed bookings</h2>
        <p className="mt-3">
          Prices are not published on this website. Confirm the proposed service scope, price in
          KSh, timing and any booking terms directly with Kinga Safi before proceeding.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">2. Cancellations &amp; rescheduling</h2>
        <p className="mt-3">
          Rescheduling and cancellation terms will be discussed when your service is arranged.
          Confirm any applicable notice periods or charges directly before booking.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">3. Property access &amp; utilities</h2>
        <p className="mt-3">
          Discuss property access and any site-specific requirements with Kinga Safi before your
          appointment. For fumigation, request service-specific preparation and re-entry
          instructions before treatment.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">4. Service concerns</h2>
        <p className="mt-3">
          Contact Kinga Safi if you have a concern about an agreed service. Any follow-up or remedy
          will be discussed directly.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">5. Additional terms</h2>
        <p className="mt-3">
          Any service-specific terms, including applicable liability and payment arrangements, must
          be confirmed directly before booking.
        </p>
      </section>
    </LegalShell>
  );
}

export function AccessibilityPage() {
  return (
    <LegalShell
      title="Accessibility Statement"
      description={`Accessibility information and contact details for ${SITE_CONFIG.brandName}.`}
      slug="/accessibility"
    >
      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">1. Accessibility standard</h2>
        <p className="mt-3">
          We aim to make the website usable with a range of devices and assistive technologies.
          Accessibility features include semantic page landmarks, keyboard-visible focus,
          labelled form controls and reduced-motion support.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">2. Measures implemented</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>Skip-to-content link and keyboard-operable navigation drawer and modals.</li>
          <li>Explicit text error messages paired with ARIA invalid attributes on all forms.</li>
          <li>Alternative text descriptions on meaningful photographs and decorative icons hidden from screen readers.</li>
          <li>Layouts designed to adapt to mobile, tablet and desktop screen sizes.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#111E22]">3. Feedback &amp; assistance</h2>
        <p className="mt-3">
          If you experience any barrier using this site or prefer to request a cleaning quote by
          telephone, call{' '}
          <a href={SITE_CONFIG.phoneHref} className="font-medium text-[#0F5257] underline">
            {SITE_CONFIG.phoneDisplay}
          </a>{' '}
          or email{' '}
          <a
            href={SITE_CONFIG.emailComposeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0F5257] underline"
          >
            {SITE_CONFIG.accessibilityEmail}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title={`Page Not Found | ${SITE_CONFIG.brandName}`}
        description="The page you requested could not be found. Browse cleaning services or return to the homepage."
        noIndex
      />
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[680px] px-6 text-center sm:px-8">
          <p className="tabular-nums text-sm font-semibold text-[#0F5257]">404</p>
          <h1 className="font-display mt-3 text-4xl font-medium tracking-tight text-[#111E22] sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 text-base text-[#5C6B73]">
            The address you followed may have moved or no longer exists. Use the links below to
            find what you need.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0F5257] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3E42]"
            >
              Return home
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#C3CECB] px-6 py-2.5 text-sm font-medium text-[#111E22] hover:bg-[#F1F4F3]"
            >
              Browse services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
