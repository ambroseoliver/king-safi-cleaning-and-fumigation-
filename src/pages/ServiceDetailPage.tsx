import { ArrowRight, Check, Minus } from 'lucide-react';
import { CLEANING_SERVICES, type CleaningService } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../lib/router';
import { buildBreadcrumbSchema, PageMeta } from '../lib/seo';
import { AccordionList, Breadcrumbs, FinalCTA, SafeImage } from '../components/UI';

export function ServiceDetailPage({ service }: { service: CleaningService }) {
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: service.name, to: `/services/${service.slug}` },
  ];

  const relatedServices = CLEANING_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const origin = window.location.origin;
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.metaDescription,
    serviceType: service.name,
    provider: {
      '@type': 'LocalBusiness',
      name: SITE_CONFIG.legalName,
      url: origin,
    },
    areaServed: SITE_CONFIG.country,
    url: `${origin}/services/${service.slug}`,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <PageMeta
        title={service.metaTitle}
        description={service.metaDescription}
        image={service.image}
        structuredData={[
          buildBreadcrumbSchema(origin, breadcrumbs),
          serviceSchema,
          faqSchema,
        ]}
      />

      {/* Service Hero */}
      <section className="border-b border-[#DCE2E0] bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="tabular-nums text-sm font-medium text-[#0F5257]">
                {service.number} · {service.category.charAt(0).toUpperCase() + service.category.slice(1)} Service
              </p>
              <h1 className="font-display mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-medium leading-[1.09] tracking-tight text-[#111E22]">
                {service.name}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334147]">
                {service.heroLead}
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-6 border-t border-b border-[#DCE2E0] py-5 text-sm">
                <div>
                  <dt className="text-xs font-medium text-[#5C6B73]">Pricing</dt>
                  <dd className="tabular-nums mt-1 font-semibold text-[#111E22]">
                    {service.startingRateLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5C6B73]">Scope &amp; timing</dt>
                  <dd className="mt-1 font-semibold text-[#111E22]">{service.typicalDuration}</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to={`/pricing?service=${service.slug}#quote-form`}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F5257] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#0B3E42] sm:w-auto sm:px-6"
                >
                  Request a quote for {service.shortTitle}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex min-h-[46px] items-center px-2 py-3 text-sm font-semibold text-[#111E22] hover:text-[#0F5257]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-[#DCE2E0] bg-[#F1F4F3]">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="bg-[#F9FAFB] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F5257]">Service overview</p>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,2.8vw,2.25rem)] font-medium tracking-tight text-[#111E22]">
              Who this service may suit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C6B73]">{service.idealFor}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {service.benefits.map((benefit, idx) => (
              <div key={benefit.title} className="rounded-xl border border-[#DCE2E0] bg-white p-7">
                <p className="tabular-nums text-xs font-semibold text-[#0F5257]">0{idx + 1}.</p>
                <h3 className="mt-2.5 text-lg font-semibold text-[#111E22]">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6B73]">{benefit.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scope Checklist */}
      <section className="border-t border-[#DCE2E0] bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-medium tracking-tight text-[#111E22] sm:text-3xl">
              Scope to discuss
            </h2>
            <p className="mt-2 text-sm text-[#5C6B73]">
              These are useful details to discuss when you enquire. Confirm the final task list with
              Kinga Safi before booking.
            </p>
            <ul className="mt-7 space-y-4">
              {service.includedTasks.map((task) => (
                <li
                  key={task}
                  className="flex items-start gap-3 border-b border-[#DCE2E0] pb-4 text-[15px] leading-relaxed text-[#334147]"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#0F5257]" aria-hidden="true" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#DCE2E0] bg-[#F9FAFB] p-7">
              <h2 className="text-lg font-semibold text-[#111E22]">
                Details to confirm
              </h2>
              <p className="mt-2 text-sm text-[#5C6B73]">
                Service methods, products, access and any additional requirements are confirmed
                directly before booking.
              </p>
              <ul className="mt-5 space-y-3">
                {service.excludedOrOptional.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#334147]">
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-[#5C6B73]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-[#DCE2E0] pt-5">
                <Link
                  to={`/pricing?service=${service.slug}#quote-form`}
                  className="inline-flex min-h-[42px] w-full items-center justify-center rounded-lg bg-[#0F5257] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3E42]"
                >
                  Build a tailored quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="border-t border-[#DCE2E0] bg-[#F9FAFB] py-16 sm:py-20">
        <div className="mx-auto max-w-[820px] px-6 sm:px-8">
          <h2 className="font-display mb-8 text-2xl font-medium tracking-tight text-[#111E22] sm:text-3xl">
            {service.name} FAQs
          </h2>
          <AccordionList
            items={service.faqs.map((faq, idx) => ({
              id: `${service.slug}-faq-${idx}`,
              question: faq.question,
              answer: faq.answer,
            }))}
            defaultOpenId={`${service.slug}-faq-0`}
          />
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-[#DCE2E0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="flex items-end justify-between gap-4 pb-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-[#111E22]">
              Related services
            </h2>
            <Link to="/services" className="text-sm font-semibold text-[#0F5257] hover:underline">
              View all services
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group rounded-xl border border-[#DCE2E0] bg-[#F9FAFB] p-6 transition-colors hover:border-[#0F5257] hover:bg-white"
              >
                <p className="tabular-nums text-xs font-medium text-[#5C6B73]">
                  {rel.number} · {rel.startingRateLabel}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#111E22] group-hover:text-[#0F5257]">
                  {rel.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6B73]">{rel.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        heading={`Ready to book ${service.name.toLowerCase()}?`}
        primaryTo={`/pricing?service=${service.slug}#quote-form`}
        primaryLabel="Request a quote"
      />
    </>
  );
}
