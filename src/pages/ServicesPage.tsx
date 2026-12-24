import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CLEANING_SERVICES, type ServiceCategory } from '../data/services';
import { Link } from '../lib/router';
import { buildBreadcrumbSchema, PageMeta } from '../lib/seo';
import { Breadcrumbs, FinalCTA, SafeImage } from '../components/UI';

type FilterValue = 'all' | ServiceCategory;

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All services' },
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'specialty', label: 'Specialty' },
];

export function ServicesPage() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleServices =
    filter === 'all'
      ? CLEANING_SERVICES
      : CLEANING_SERVICES.filter((service) => service.category === filter);

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
  ];

  return (
    <>
      <PageMeta
        title="Cleaning & Fumigation Services | Kinga Safi Kenya"
        description="Explore residential, office, commercial, deep and post-construction cleaning, carpet cleaning and fumigation services from Kinga Safi in Kenya."
        structuredData={buildBreadcrumbSchema(window.location.origin, breadcrumbs)}
      />

      <section className="border-b border-[#DCE2E0] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#0F5257]">Services overview</p>
            <h1 className="font-display mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-medium leading-[1.1] tracking-tight text-[#111E22]">
              Cleaning and fumigation for homes, businesses and institutions.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#334147]">
              Choose a service to learn more and send an enquiry. Scope, availability and pricing
              are confirmed directly with you in KSh.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter cleaning services"
            className="mt-9 inline-flex flex-wrap gap-1 rounded-xl border border-[#DCE2E0] bg-[#F1F4F3] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.value)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-white text-[#111E22] shadow-sm'
                      : 'text-[#5C6B73] hover:text-[#111E22]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F9FAFB] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE2E0] bg-white transition-colors hover:border-[#0F5257]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F1F4F3]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="tabular-nums text-xs font-medium text-[#5C6B73]">
                      {service.number} · {service.category === 'specialty' ? 'Specialist' : service.category}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#111E22] group-hover:text-[#0F5257]">
                      {service.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#334147]">
                      {service.summary}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#DCE2E0] pt-4 text-sm">
                    <span className="tabular-nums font-medium text-[#111E22]">
                      {service.startingRateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0F5257]">
                      Details
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Need a combined package or custom schedule?"
        description="Tell us which rooms or services you would like to pair—such as deep cleaning plus interior windows—and we will build a single itemised estimate."
      />
    </>
  );
}
