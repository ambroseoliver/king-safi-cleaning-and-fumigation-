import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/blog';
import { getServiceBySlug } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../lib/router';
import { buildBreadcrumbSchema, PageMeta } from '../lib/seo';
import { Breadcrumbs, FinalCTA, SafeImage } from '../components/UI';

export function BlogArticlePage({ article }: { article: BlogArticle }) {
  const relatedService = getServiceBySlug(article.relatedServiceSlug);
  const moreArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Blog & Resources', to: '/blog' },
    { label: article.title, to: `/blog/${article.slug}` },
  ];

  const origin = window.location.origin;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: `${origin}${article.image}`,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.legalName,
    },
    mainEntityOfPage: `${origin}/blog/${article.slug}`,
  };

  return (
    <>
      <PageMeta
        title={`${article.title} | ${SITE_CONFIG.brandName}`}
        description={article.excerpt}
        ogType="article"
        image={article.image}
        structuredData={[buildBreadcrumbSchema(origin, breadcrumbs), articleSchema]}
      />

      <article className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[820px] px-6 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-medium text-[#5C6B73]">
            {article.category} · {article.readTime}
          </p>
          <h1 className="font-display mt-3 text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#111E22]">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#334147]">{article.excerpt}</p>
          <p className="mt-4 text-xs text-[#5C6B73]">Written by {article.author}</p>

          <div className="mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-[#DCE2E0] bg-[#F1F4F3]">
            <SafeImage
              src={article.image}
              alt={article.imageAlt}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-10 text-[16px] leading-[1.75] text-[#334147]">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-medium tracking-tight text-[#111E22]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {relatedService && (
            <div className="mt-12 rounded-xl border border-[#DCE2E0] bg-[#F9FAFB] p-6 sm:p-8">
              <p className="text-xs font-medium text-[#0F5257]">Related service</p>
              <h3 className="font-display mt-2 text-2xl font-medium text-[#111E22]">
                {relatedService.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334147]">
                {relatedService.summary}
              </p>
              <Link
                to={`/services/${relatedService.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5257] hover:underline"
              >
                Explore {relatedService.name}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}

          <div className="mt-12 border-t border-[#DCE2E0] pt-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111E22] hover:text-[#0F5257]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all articles
            </Link>
          </div>
        </div>
      </article>

      <section className="border-t border-[#DCE2E0] bg-[#F9FAFB] py-16">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#111E22]">
            More reading
          </h2>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {moreArticles.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group rounded-xl border border-[#DCE2E0] bg-white p-6 transition-colors hover:border-[#0F5257]"
              >
                <p className="text-xs font-medium text-[#5C6B73]">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#111E22] group-hover:text-[#0F5257]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#5C6B73]">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
