import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUp, ChevronDown, Sparkles } from 'lucide-react';
import { Link } from '../lib/router';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  fallbackTitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF1F1] via-[#F1F4F3] to-[#E2EAE8] p-6 text-center text-[#0F5257] ${className}`}
      >
        <Sparkles className="mb-2 h-6 w-6 opacity-70" aria-hidden="true" />
        <span className="text-sm font-medium text-[#111E22]">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; to?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C6B73]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {item.to && !isLast ? (
                <Link to={item.to} className="transition-colors hover:text-[#0F5257]">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className="text-[#111E22]">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
}

export function AccordionList({
  items,
  defaultOpenId,
}: {
  items: AccordionEntry[];
  defaultOpenId?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="divide-y divide-[#DCE2E0] border-t border-b border-[#DCE2E0]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `acc-btn-${item.id}`;
        const panelId = `acc-panel-${item.id}`;
        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold text-[#111E22] transition-colors hover:text-[#0F5257] focus-visible:outline-offset-[-2px]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#5C6B73] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#0F5257]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 pr-8 text-[15px] leading-relaxed text-[#334147]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE2E0] bg-white text-[#111E22] shadow-sm transition-colors hover:border-[#0F5257] hover:bg-[#0F5257] hover:text-white"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

export function FinalCTA({
  heading = 'Ready for a calmer, consistently spotless space?',
  description = 'Share a few details about your home or workplace and contact us to discuss a quote in KSh.',
  primaryLabel = 'Request a Quote',
  primaryTo = '/pricing',
  secondaryLabel = 'Contact Our Team',
  secondaryTo = '/contact',
}: {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}) {
  return (
    <section className="border-t border-[#DCE2E0] bg-[#111E22] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-white">
              {heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5D7]">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
            <Link
              to={primaryTo}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#111E22] transition-colors hover:bg-[#EAF1F1]"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={secondaryTo}
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg border border-[#3B4E54] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
