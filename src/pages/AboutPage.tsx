import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs, FinalCTA } from '../components/UI';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../lib/router';
import { buildBreadcrumbSchema, PageMeta } from '../lib/seo';

const VALUES = [
  {
    title: 'Professional service',
    detail: 'A clear conversation about your cleaning or fumigation requirements before work is agreed.',
  },
  {
    title: 'Reliable communication',
    detail: 'Direct ways to contact Kinga Safi by telephone, email or WhatsApp.',
  },
  {
    title: 'Careful attention',
    detail: 'A service scope discussed around your property, priorities and instructions.',
  },
  {
    title: 'Clear pricing',
    detail: 'A quote in Kenyan Shillings (KSh) before you decide whether to proceed.',
  },
];

export function AboutPage() {
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'About Kinga Safi', to: '/about' },
  ];

  return (
    <>
      <PageMeta
        title="About Kinga Safi Cleaning and Fumigation | Kenya"
        description="Learn about Kinga Safi Cleaning and Fumigation, a Kenyan provider of residential, commercial and institutional cleaning and fumigation services."
        structuredData={buildBreadcrumbSchema(window.location.origin, breadcrumbs)}
      />

      <section className="border-b border-[#DCE2E0] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#0F5257]">About Kinga Safi</p>
              <h1 className="font-display mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-medium leading-[1.1] tracking-tight text-[#111E22]">
                Professional cleaning and fumigation for Kenyan spaces.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#334147]">
                Kinga Safi Cleaning and Fumigation is the customer-facing name of Kinga Safi Services
                Limited. We provide a point of contact for residential, commercial and institutional
                cleaning and fumigation enquiries in Kenya.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#334147]">
                Our approach starts by understanding the property, requested service and location.
                We discuss the work and price with you before a booking is confirmed.
              </p>
              <Link
                to="/contact"
                className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0F5257] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3E42]"
              >
                Contact Kinga Safi <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#DCE2E0] bg-white p-3">
                <img
                  src={SITE_CONFIG.images.logo}
                  alt="Official Kinga Safi Cleaning and Fumigation logo"
                  className="mx-auto h-auto max-h-[440px] w-full rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F9FAFB] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#0F5257]">Our services</p>
              <h2 className="font-display mt-2 text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-tight tracking-tight text-[#111E22]">
                Cleaning support for different spaces
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#5C6B73]">
                From homes and offices to commercial premises and institutions, share what you need
                and we can discuss the right service scope. Fumigation enquiries are also welcome.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {[
                'Residential cleaning',
                'Office and commercial cleaning',
                'Deep cleaning',
                'Post-construction cleaning',
                'Carpet cleaning',
                'Fumigation',
              ].map((service) => (
                <div
                  key={service}
                  className="flex items-start gap-3 rounded-xl border border-[#DCE2E0] bg-white p-5"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5257]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#111E22]">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#DCE2E0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0F5257]">What to expect</p>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-tight tracking-tight text-[#111E22]">
              Straightforward service, clear expectations
            </h2>
          </div>
          <div className="mt-9 grid gap-6 border-t border-[#DCE2E0] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <div key={value.title}>
                <h3 className="text-base font-semibold text-[#111E22]">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6B73]">{value.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Talk to us about your property."
        description="Call, email or send a WhatsApp enquiry to discuss cleaning or fumigation in your area."
        primaryLabel="Request a quote"
        primaryTo="/pricing"
        secondaryLabel="Explore services"
        secondaryTo="/services"
      />
    </>
  );
}
