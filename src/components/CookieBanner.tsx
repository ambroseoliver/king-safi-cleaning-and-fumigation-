import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useCookieConsent } from '../lib/cookieConsent';
import { Link } from '../lib/router';

export function CookieBanner() {
  const {
    preferences,
    isBannerVisible,
    isModalOpen,
    acceptAll,
    rejectAll,
    savePreferences,
    openPreferences,
    closePreferences,
  } = useCookieConsent();

  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      setAnalyticsEnabled(preferences?.analytics ?? false);
      setMarketingEnabled(preferences?.marketing ?? false);
    }
  }, [isModalOpen, preferences]);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePreferences();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isModalOpen, closePreferences]);

  return (
    <>
      {isBannerVisible && (
        <aside
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 max-h-[70dvh] overflow-y-auto border-t border-[#DCE2E0] bg-white px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-4px_24px_rgba(17,30,34,0.06)] sm:max-h-none sm:overflow-visible sm:px-6 sm:py-4"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl text-xs leading-relaxed text-[#334147] sm:text-sm">
              <p>
                We use essential cookies to keep this website working securely. Optional analytics
                and marketing cookies remain off unless you accept them. Read our{' '}
                <Link
                  to="/cookie-policy"
                  className="font-medium text-[#0F5257] underline underline-offset-2 hover:text-[#0B3E42]"
                >
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center md:shrink-0">
              <button
                type="button"
                onClick={openPreferences}
                className="col-span-2 min-h-11 w-full rounded-lg px-3.5 py-2 text-xs font-medium text-[#334147] transition-colors hover:bg-[#F1F4F3] hover:text-[#111E22] sm:col-span-1 sm:w-auto sm:whitespace-nowrap sm:text-sm"
              >
                Manage preferences
              </button>
              <button
                type="button"
                onClick={rejectAll}
                className="min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3 py-2 text-xs font-semibold text-[#111E22] transition-colors hover:bg-[#F1F4F3] sm:w-auto sm:px-4 sm:whitespace-nowrap sm:text-sm"
              >
                Reject all
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="min-h-11 w-full rounded-lg bg-[#0F5257] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3E42] sm:w-auto sm:px-4 sm:whitespace-nowrap sm:text-sm"
              >
                Accept all
              </button>
            </div>
          </div>
        </aside>
      )}

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111E22]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePreferences();
          }}
        >
          <div className="max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-xl border border-[#DCE2E0] bg-white p-4 shadow-xl sm:max-h-[calc(100dvh-2rem)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="cookie-modal-title"
                  className="font-display text-2xl font-medium tracking-tight text-[#111E22]"
                >
                  Cookie preferences
                </h2>
                <p className="mt-1.5 text-sm text-[#5C6B73]">
                  Choose which optional cookies may run. Non-essential tracking stays disabled
                  until you opt in.
                </p>
              </div>
              <button
                type="button"
                onClick={closePreferences}
                aria-label="Close cookie preferences"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#5C6B73] hover:bg-[#F1F4F3] hover:text-[#111E22]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 divide-y divide-[#DCE2E0] border-t border-b border-[#DCE2E0]">
              <div className="flex items-start justify-between gap-4 py-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#111E22]">Strictly necessary</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C6B73]">
                    Saves your cookie preferences in this browser. This cannot be disabled while
                    you use preference controls.
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap pt-0.5 text-xs font-medium text-[#0F5257]">
                  Always active
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 py-4">
                <div>
                  <span className="block text-sm font-semibold text-[#111E22]">Analytics</span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#5C6B73]">
                    Helps measure page visits and form completion rates once an analytics provider is
                    configured.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#0F5257]"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 py-4">
                <div>
                  <span className="block text-sm font-semibold text-[#111E22]">Marketing</span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#5C6B73]">
                    Supports campaign attribution and ad measurement if external marketing tags are
                    added later.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#0F5257]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={rejectAll}
                className="min-h-[42px] rounded-lg border border-[#C3CECB] px-4 py-2 text-sm font-medium text-[#111E22] hover:bg-[#F1F4F3]"
              >
                Reject all
              </button>
              <button
                type="button"
                onClick={() =>
                  savePreferences({ analytics: analyticsEnabled, marketing: marketingEnabled })
                }
                className="min-h-[42px] rounded-lg bg-[#0F5257] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0B3E42]"
              >
                Save preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
