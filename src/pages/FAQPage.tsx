import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS, type FAQCategory } from '../data/faq';
import { buildBreadcrumbSchema, PageMeta } from '../lib/seo';
import { AccordionList, Breadcrumbs, FinalCTA } from '../components/UI';

export function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | FAQCategory>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCategory, searchTerm]);

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'FAQ', to: '/faq' },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <PageMeta
        title="Frequently Asked Questions | Kinga Safi Kenya"
        description="Answers about Kinga Safi cleaning and fumigation services, quote requests, KSh pricing and service areas in Kenya."
        structuredData={[buildBreadcrumbSchema(window.location.origin, breadcrumbs), faqSchema]}
      />

      <section className="border-b border-[#DCE2E0] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[960px] px-6 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-sm font-medium text-[#0F5257]">Frequently asked questions</p>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-medium leading-[1.1] tracking-tight text-[#111E22]">
            Clear answers before you book.
          </h1>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div
              role="tablist"
              aria-label="Filter questions by topic"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-[#DCE2E0] bg-[#F1F4F3] p-1"
            >
              {(['All', ...FAQ_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? 'bg-white text-[#111E22] shadow-sm'
                      : 'text-[#5C6B73] hover:text-[#111E22]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C6B73]"
                aria-hidden="true"
              />
              <label htmlFor="faq-search" className="sr-only">
                Search FAQs
              </label>
              <input
                id="faq-search"
                type="search"
                placeholder="Search questions…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="min-h-[42px] w-full rounded-lg border border-[#C3CECB] bg-white pl-10 pr-4 text-sm text-[#111E22] placeholder:text-[#7E8C93] focus:border-[#0F5257]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F9FAFB] py-16 sm:py-20">
        <div className="mx-auto max-w-[960px] px-6 sm:px-8">
          {filteredItems.length === 0 ? (
            <div className="rounded-xl border border-[#DCE2E0] bg-white p-10 text-center">
              <p className="text-base font-medium text-[#111E22]">No matching questions found.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchTerm('');
                }}
                className="mt-4 min-h-[40px] rounded-lg border border-[#C3CECB] px-4 py-2 text-sm font-medium text-[#111E22] hover:bg-[#F1F4F3]"
              >
                Show all questions
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-[#DCE2E0] bg-white px-6 py-2 sm:px-8">
              <AccordionList items={filteredItems} defaultOpenId={filteredItems[0]?.id} />
            </div>
          )}
        </div>
      </section>

      <FinalCTA
        heading="Still have a specific question?"
        description="Contact Kinga Safi by phone, email or WhatsApp. Share your location and requirements so we can assist."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Request a quote"
        secondaryTo="/pricing"
      />
    </>
  );
}
