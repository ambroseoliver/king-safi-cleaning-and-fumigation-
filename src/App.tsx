/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BackToTopButton } from './components/UI';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { getArticleBySlug } from './data/blog';
import { getServiceBySlug } from './data/services';
import { CookieConsentProvider } from './lib/cookieConsent';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { HomePage } from './pages/HomePage';
import {
  AccessibilityPage,
  CookiePolicyPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import { SITE_CONFIG } from './data/siteConfig';
import { PricingPage } from './pages/PricingPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';

function RouteSwitch() {
  const { pathname } = useRouter();

  if (pathname === '/') {
    return <HomePage />;
  }
  if (pathname === '/about') {
    return <AboutPage />;
  }
  if (pathname === '/services') {
    return <ServicesPage />;
  }
  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '');
    const service = getServiceBySlug(slug);
    return service ? <ServiceDetailPage service={service} /> : <NotFoundPage />;
  }
  if (pathname === '/pricing' || pathname === '/quote') {
    return <PricingPage />;
  }
  if (pathname === '/contact') {
    return <ContactPage />;
  }
  if (pathname === '/blog') {
    return <BlogPage />;
  }
  if (pathname.startsWith('/blog/')) {
    const slug = pathname.replace('/blog/', '');
    const article = getArticleBySlug(slug);
    return article ? <BlogArticlePage article={article} /> : <NotFoundPage />;
  }
  if (pathname === '/faq') {
    return <FAQPage />;
  }
  if (pathname === '/privacy-policy') {
    return <PrivacyPolicyPage />;
  }
  if (pathname === '/cookie-policy') {
    return <CookiePolicyPage />;
  }
  if (pathname === '/terms') {
    return <TermsPage />;
  }
  if (pathname === '/accessibility') {
    return <AccessibilityPage />;
  }

  return <NotFoundPage />;
}

function AppShell() {
  const { pathname } = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-[#F9FAFB] text-[#111E22]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#0F5257] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <div key={pathname} className="page-enter">
          <RouteSwitch />
        </div>
      </main>
      <Footer />
      <a
        href={SITE_CONFIG.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire with Kinga Safi on WhatsApp"
        className="fixed bottom-5 left-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0F5257] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#0B3E42]"
      >
        <WhatsAppIcon className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Kinga Safi</span>
      </a>
      <BackToTopButton />
      <CookieBanner />
    </div>
  );
}

export default function App() {
  return (
    <CookieConsentProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </CookieConsentProvider>
  );
}
