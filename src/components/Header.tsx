import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link, useRouter } from '../lib/router';

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Resources', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const isActive = (to: string) =>
    pathname === to || (to !== '/' && pathname.startsWith(`${to}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE2E0] bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-5 px-4 sm:h-[76px] sm:gap-8 sm:px-8">
        <Link
          to="/"
          aria-label={`${SITE_CONFIG.brandName} home`}
          className="flex shrink-0 items-center gap-2.5 text-[#111E22] transition-colors hover:text-[#0F5257]"
        >
          <img
            src={SITE_CONFIG.images.logo}
            alt=""
            className="h-12 w-[68px] rounded-md object-cover sm:h-[54px] sm:w-[78px]"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold tracking-tight sm:text-lg">
              {SITE_CONFIG.shortBrandName}
            </span>
            <span className="mt-1 text-[10px] font-medium text-[#5C6B73] sm:text-xs">
              Cleaning &amp; Fumigation
            </span>
          </span>
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#0F5257] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#0F5257]'
                    : 'text-[#334147] hover:text-[#111E22]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile menu toggle on small screens) */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/pricing#quote-form"
            className="hidden min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#0F5257] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B3E42] lg:inline-flex"
          >
            Request a Quote
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCE2E0] text-[#111E22] transition-colors hover:bg-[#F1F4F3] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#DCE2E0] bg-white px-6 py-6 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#EAF1F1] text-[#0F5257]'
                        : 'text-[#111E22] hover:bg-[#F1F4F3]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                to="/faq"
                aria-current={isActive('/faq') ? 'page' : undefined}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                  isActive('/faq')
                    ? 'bg-[#EAF1F1] text-[#0F5257]'
                    : 'text-[#111E22] hover:bg-[#F1F4F3]'
                }`}
              >
                FAQ
              </Link>
            </li>
          </ul>
          <div className="mt-5 border-t border-[#DCE2E0] pt-5">
            <Link
              to="/pricing#quote-form"
              className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#0F5257] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B3E42]"
            >
              Request a Quote
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#DCE2E0] px-5 py-2.5 text-sm font-medium text-[#111E22] hover:bg-[#F1F4F3]"
            >
              Call {SITE_CONFIG.phoneDisplay}
            </a>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#0F5257] px-5 py-2.5 text-sm font-medium text-[#0F5257] hover:bg-[#EAF1F1]"
            >
              WhatsApp us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
