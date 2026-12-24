import { Mail, MapPin, Phone } from 'lucide-react';
import type { FormEvent } from 'react';
import { Breadcrumbs } from '../components/UI';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../lib/router';
import { buildBreadcrumbSchema, PageMeta } from '../lib/seo';
import { openWhatsAppEnquiry } from '../lib/whatsapp';

const CONTACT_TOPICS = [
  'Cleaning enquiry',
  'Fumigation enquiry',
  'Existing booking',
  'Other question',
];

export function ContactPage() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const enquiry = [
      'Hello Kinga Safi, I have an enquiry.',
      `Name: ${formData.get('name')}`,
      `Phone: ${formData.get('phone') || 'Not provided'}`,
      `Email: ${formData.get('email')}`,
      `Enquiry type: ${formData.get('topic')}`,
      `Message: ${formData.get('message')}`,
    ].join('\n');

    openWhatsAppEnquiry(enquiry);
  };

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <>
      <PageMeta
        title="Contact Kinga Safi | Cleaning and Fumigation in Kenya"
        description="Contact Kinga Safi Cleaning and Fumigation by phone, email or WhatsApp. Serving residential, commercial and institutional customers in Kenya."
        structuredData={buildBreadcrumbSchema(window.location.origin, breadcrumbs)}
      />

      <section className="border-b border-[#DCE2E0] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#0F5257]">Get in touch</p>
            <h1 className="font-display mt-3 text-[clamp(2.2rem,3.8vw,3.3rem)] font-medium leading-[1.1] tracking-tight text-[#111E22]">
              Speak with Kinga Safi.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#334147]">
              Contact us about cleaning or fumigation for your home, business or institution. Let us
              know your location so we can confirm service availability.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F9FAFB] py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 sm:px-8 lg:grid-cols-12">
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#DCE2E0] bg-white p-7">
              <h2 className="font-display text-2xl font-medium text-[#111E22]">Contact details</h2>
              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5257]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#5C6B73]">Call us</p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-1 inline-block font-semibold text-[#111E22] hover:text-[#0F5257]"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5257]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#5C6B73]">Email</p>
                    <a
                      href={SITE_CONFIG.emailComposeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block break-all font-semibold text-[#111E22] hover:text-[#0F5257]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#5C6B73]">WhatsApp</p>
                    <a
                      href={SITE_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-semibold text-[#0F5257] hover:underline"
                    >
                      Message Kinga Safi
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5257]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#5C6B73]">Service area</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#334147]">
                      Kenya. Contact us with your town or area to confirm availability.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-7 border-t border-[#DCE2E0] pt-5">
                <p className="text-sm leading-relaxed text-[#5C6B73]">
                  For current availability in your area, call, email or WhatsApp us.
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-[#111E22] p-7 text-white">
              <h2 className="font-display text-2xl font-medium">Request a quote</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5D7]">
                Share your service and location details, then continue your enquiry in WhatsApp.
                Quotes are discussed in Kenyan Shillings (KSh).
              </p>
              <Link
                to="/pricing#quote-form"
                className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#111E22] hover:bg-[#F1F4F3]"
              >
                Request a quote
              </Link>
            </div>
          </aside>

          <div className="rounded-xl border border-[#DCE2E0] bg-white p-6 sm:p-9 lg:col-span-7">
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#111E22]">
              Send an enquiry
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C6B73]">
              This form prepares a WhatsApp message. Review and send it in WhatsApp to reach us.
            </p>
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#111E22]">
                    Your name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] px-3.5 text-sm focus:border-[#0F5257]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[#111E22]">
                    Phone number (optional)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. 07xx xxx xxx"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] px-3.5 text-sm focus:border-[#0F5257]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#111E22]">
                  Email address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] px-3.5 text-sm focus:border-[#0F5257]"
                />
              </div>
              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-[#111E22]">
                  What is your enquiry about? *
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  required
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-[#C3CECB] bg-white px-3.5 text-sm focus:border-[#0F5257]"
                >
                  {CONTACT_TOPICS.map((topic) => (
                    <option key={topic}>{topic}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#111E22]">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={2500}
                  className="mt-1.5 w-full rounded-lg border border-[#C3CECB] p-3.5 text-sm leading-relaxed focus:border-[#0F5257]"
                />
              </div>
              <p className="text-xs leading-relaxed text-[#5C6B73]">
                Submitting opens WhatsApp with your message for review. Your details are not sent
                until you choose Send in WhatsApp. Read our{' '}
                <Link to="/privacy-policy" className="font-medium text-[#0F5257] underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0F5257] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B3E42]"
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
