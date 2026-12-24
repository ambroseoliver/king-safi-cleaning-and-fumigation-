import { CLEANING_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { useCookieConsent } from '../lib/cookieConsent';
import { Link } from '../lib/router';

export function Footer() {
  const { openPreferences } = useCookieConsent();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DCE2E0] bg-[#FFFFFF] text-[#334147]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label={`${SITE_CONFIG.brandName} home`}
              className="inline-flex items-center gap-3"
            >
              <img
                src={SITE_CONFIG.images.logo}
                alt=""
                className="h-[66px] w-[96px] rounded-md object-cover"
              />
              <span className="font-display max-w-[190px] text-lg font-semibold leading-tight tracking-tight text-[#111E22]">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5C6B73]">
              {SITE_CONFIG.tagline}. Cleaning and fumigation enquiries for homes, businesses and
              institutions in Kenya.
            </p>
            <div className="mt-6 space-y-1.5 text-sm text-[#334147]">
              <p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-medium text-[#111E22] transition-colors hover:text-[#0F5257]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.emailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#0F5257]"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0F5257] transition-colors hover:text-[#0B3E42]"
                >
                  Enquire on WhatsApp
                </a>
              </p>
              <p className="pt-1 text-xs leading-relaxed text-[#5C6B73]">
                Serving Kenya. Contact us to confirm availability in your area.
              </p>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-[#111E22]">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CLEANING_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[#5C6B73] transition-colors hover:text-[#0F5257]"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-sm font-semibold text-[#111E22]">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-[#5C6B73] transition-colors hover:text-[#0F5257]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#5C6B73] transition-colors hover:text-[#0F5257]">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-[#5C6B73] transition-colors hover:text-[#0F5257]">
                  Pricing &amp; Quote
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-[#5C6B73] transition-colors hover:text-[#0F5257]">
                  Blog &amp; Guides
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-[#5C6B73] transition-colors hover:text-[#0F5257]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#5C6B73] transition-colors hover:text-[#0F5257]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-[#111E22]">Legal &amp; Policies</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[#5C6B73] transition-colors hover:text-[#0F5257]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/cookie-policy"
                  className="text-[#5C6B73] transition-colors hover:text-[#0F5257]"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-[#5C6B73] transition-colors hover:text-[#0F5257]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/accessibility"
                  className="text-[#5C6B73] transition-colors hover:text-[#0F5257]"
                >
                  Accessibility Statement
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="text-[#5C6B73] underline-offset-4 transition-colors hover:text-[#0F5257] hover:underline"
                >
                  Cookie preferences
                </button>
              </li>
            </ul>

          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#DCE2E0] pt-6 text-xs text-[#5C6B73] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p>Kenya · Prices provided on request in KSh</p>
        </div>
      </div>
    </footer>
  );
}
