import { Phone } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { Breadcrumbs } from '../components/UI';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { CLEANING_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link, useRouter } from '../lib/router';
import { openWhatsAppEnquiry } from '../lib/whatsapp';
import { buildBreadcrumbSchema, PageMeta } from '../lib/seo';

const PROPERTY_TYPES = [
  'House or apartment',
  'Office',
  'Commercial premises',
  'School or institution',
  'Other',
];

export function PricingPage() {
  const { search } = useRouter();
  const initialService = useMemo(() => {
    const slug = new URLSearchParams(search).get('service');
    return CLEANING_SERVICES.find((service) => service.slug === slug)?.slug
      ?? CLEANING_SERVICES[0].slug;
  }, [search]);
  const [service, setService] = useState(initialService);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const enquiry = [
      `Hello Kinga Safi, I would like to request a cleaning or fumigation quote.`,
      `Name: ${formData.get('name')}`,
      `Phone: ${formData.get('phone')}`,
      `Email: ${formData.get('email') || 'Not provided'}`,
      `Service: ${CLEANING_SERVICES.find((item) => item.slug === service)?.name ?? service}`,
      `Property type: ${formData.get('propertyType')}`,
      `Town / area in Kenya: ${formData.get('area')}`,
      `Approximate size / rooms: ${formData.get('size') || 'Not provided'}`,
      `Preferred timing: ${formData.get('timing') || 'Flexible'}`,
      `Details: ${formData.get('details') || 'No additional details'}`,
    ].join('\n');

    openWhatsAppEnquiry(enquiry);
  };

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Request a Quote', to: '/pricing' },
  ];

  return (
    <>
      <PageMeta
        title="Request a Cleaning or Fumigation Quote | Kinga Safi Kenya"
        description="Request a quote from Kinga Safi Cleaning and Fumigation. Share your service, property and location details and enquire in Kenyan Shillings."
        structuredData={buildBreadcrumbSchema(window.location.origin, breadcrumbs)}
      />

      <section className="border-b border-[#DCE2E0] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#0F5257]">Quotes in Kenyan Shillings</p>
            <h1 className="font-display mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-medium leading-[1.1] tracking-tight text-[#111E22]">
              Tell us what you need cleaned.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#334147]">
              Pricing depends on the service, property and requested scope. We have not published
              set rates; share a few details and continue your enquiry in WhatsApp to discuss a
              quote in KSh.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F9FAFB] py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 sm:px-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-[#DCE2E0] bg-white p-7">
              <p className="text-sm font-semibold text-[#0F5257]">Requesting a quote</p>
              <h2 className="font-display mt-2 text-2xl font-medium text-[#111E22]">
                Prices confirmed directly
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C6B73]">
                We do not display unconfirmed prices or automatic estimates. Your details will be
                placed in a WhatsApp message addressed to Kinga Safi; review and send it there to
                complete your enquiry.
              </p>
              <div className="mt-6 space-y-3 border-t border-[#DCE2E0] pt-5">
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#0F5257] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3E42]"
                >
                  <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                  Open WhatsApp
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#C3CECB] px-4 py-2.5 text-sm font-semibold text-[#111E22] hover:border-[#0F5257]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>

          <div className="rounded-xl border border-[#DCE2E0] bg-white p-6 sm:p-9 lg:col-span-8">
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#111E22]">
              Request a cleaning quote
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C6B73]">
              Complete the form to open a pre-filled WhatsApp message. It will only be sent after
              you review and tap Send in WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-name" className="block text-sm font-medium text-[#111E22]">
                    Your name *
                  </label>
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3.5 text-sm focus:border-[#0F5257]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-phone" className="block text-sm font-medium text-[#111E22]">
                    Phone number *
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="e.g. 07xx xxx xxx"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3.5 text-sm focus:border-[#0F5257]"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-email" className="block text-sm font-medium text-[#111E22]">
                    Email address (optional)
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3.5 text-sm focus:border-[#0F5257]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-service" className="block text-sm font-medium text-[#111E22]">
                    Service *
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    required
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3.5 text-sm focus:border-[#0F5257]"
                  >
                    {CLEANING_SERVICES.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-property" className="block text-sm font-medium text-[#111E22]">
                    Property type *
                  </label>
                  <select
                    id="quote-property"
                    name="propertyType"
                    required
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3.5 text-sm focus:border-[#0F5257]"
                  >
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-area" className="block text-sm font-medium text-[#111E22]">
                    Town or area in Kenya *
                  </label>
                  <input
                    id="quote-area"
                    name="area"
                    type="text"
                    autoComplete="address-level2"
                    required
                    placeholder="Town, estate or neighbourhood"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3.5 text-sm focus:border-[#0F5257]"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-size" className="block text-sm font-medium text-[#111E22]">
                    Approximate size or rooms (optional)
                  </label>
                  <input
                    id="quote-size"
                    name="size"
                    type="text"
                    placeholder="e.g. 3 bedrooms or 120 m²"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3.5 text-sm focus:border-[#0F5257]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-timing" className="block text-sm font-medium text-[#111E22]">
                    Preferred timing (optional)
                  </label>
                  <input
                    id="quote-timing"
                    name="timing"
                    type="text"
                    placeholder="Your preferred date or schedule"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3.5 text-sm focus:border-[#0F5257]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="quote-details" className="block text-sm font-medium text-[#111E22]">
                  What would you like us to know? (optional)
                </label>
                <textarea
                  id="quote-details"
                  name="details"
                  rows={4}
                  maxLength={1500}
                  placeholder="Share the areas or tasks you would like us to discuss."
                  className="mt-1.5 w-full rounded-lg border border-[#C3CECB] bg-white p-3.5 text-sm leading-relaxed focus:border-[#0F5257]"
                />
              </div>

              <p className="text-xs leading-relaxed text-[#5C6B73]">
                Your information is added to a WhatsApp draft only when you submit. Review the
                message before choosing to send it. See our{' '}
                <Link to="/privacy-policy" className="font-medium text-[#0F5257] underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0F5257] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B3E42]"
              >
                Continue to WhatsApp
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
