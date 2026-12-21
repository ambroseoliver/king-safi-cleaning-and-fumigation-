import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

interface PageMetaProps {
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  image?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function buildLocalBusinessSchema(origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${origin}/#business`,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    description: SITE_CONFIG.tagline,
    url: origin,
    telephone: SITE_CONFIG.phoneHref.replace('tel:', ''),
    email: SITE_CONFIG.email,
    image: `${origin}${SITE_CONFIG.images.heroLiving}`,
    logo: `${origin}${SITE_CONFIG.images.logo}`,
    areaServed: SITE_CONFIG.serviceAreas.map((name) => ({
      '@type': 'Place',
      name,
    })),
  };
}

export function buildBreadcrumbSchema(origin: string, items: { label: string; to: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: `${origin}${item.to}`,
    })),
  };
}

export function PageMeta({
  title,
  description,
  ogType = 'website',
  image,
  noIndex = false,
  structuredData,
}: PageMetaProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}`;
    const resolvedImage = image ? (image.startsWith('http') ? image : `${origin}${image}`) : `${origin}${SITE_CONFIG.images.heroLiving}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedImage);

    const existingLd = document.head.querySelector('script[data-page-schema="true"]');
    if (existingLd) existingLd.remove();

    const baseBusiness = buildLocalBusinessSchema(origin);
    const graph = structuredData
      ? Array.isArray(structuredData)
        ? [baseBusiness, ...structuredData]
        : [baseBusiness, structuredData]
      : [baseBusiness];

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-page-schema', 'true');
    script.textContent = JSON.stringify(graph);
    document.head.appendChild(script);
  }, [title, description, ogType, image, noIndex, structuredData]);

  return null;
}
