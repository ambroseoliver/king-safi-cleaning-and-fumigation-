import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/blog';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../lib/router';
import { buildBreadcrumbSchema, PageMeta } from '../lib/seo';
import { Breadcrumbs, FinalCTA, SafeImage } from '../components/UI';

type CategoryFilter = 'All' | BlogArticle['category'];
const CATEGORIES: CategoryFilter[] = ['All', 'Guides', 'Home Care', 'Workplace', 'Supplies'];

export function BlogPage() {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catMatch = category === 'All' || article.category === category;
      const textMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Blog & Resources', to: '/blog' },
  ];

  return (
    <>
      <PageMeta
        title={`Cleaning Guides & Resources | ${SITE_CONFIG.brandName}`}
        description="Practical cleaning guides for homes, rental properties and workplaces in Kenya."
        structuredData={buildBreadcrumbSchema(window.location.origin, breadcrumbs)}
      />

      <section className="border-b border-[#DCE2E0] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F5257]">Blog &amp; resources</p>
            <h1 className="font-display mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-medium leading-[1.1] tracking-tight text-[#111E22]">
              Practical guides for calmer, cleaner interiors.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#334147]">
              Straightforward maintenance checklists, product chemistry notes, and preparation
              guides written for homeowners, tenants, and workplace managers.
            </p>
          </div>

          <div className="mt-9 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div
              role="tablist"
              aria-label="Filter articles by category"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-[#DCE2E0] bg-[#F1F4F3] p-1"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    category === cat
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
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <input
                id="blog-search"
                type="search"
                placeholder="Search guides…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="min-h-[42px] w-full rounded-lg border border-[#C3CECB] bg-white pl-10 pr-4 text-sm text-[#111E22] placeholder:text-[#7E8C93] focus:border-[#0F5257]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F9FAFB] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#DCE2E0] bg-white p-12 text-center">
              <p className="text-base font-medium text-[#111E22]">No articles match your filter.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-4 min-h-[40px] rounded-lg border border-[#C3CECB] px-4 py-2 text-sm font-medium text-[#111E22] hover:bg-[#F1F4F3]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {filtered.map((article) => (
                <Link
                  key={article.slug}
                  to={`/blog/${article.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE2E0] bg-white transition-colors hover:border-[#0F5257]"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#F1F4F3]">
                    <SafeImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="text-xs font-medium text-[#5C6B73]">
                        {article.category} · {article.readTime}
                      </p>
                      <h2 className="mt-2.5 font-display text-2xl font-medium leading-snug tracking-tight text-[#111E22] group-hover:text-[#0F5257]">
                        {article.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#334147]">
                        {article.excerpt}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#0F5257]">
                      Read article
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
