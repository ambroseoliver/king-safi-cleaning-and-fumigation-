import { ArrowRight, Check, Mail, Pause, Phone, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { CLEANING_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../lib/router';
import { PageMeta } from '../lib/seo';
import { FinalCTA, SafeImage } from '../components/UI';
import landingVideo from '../assets/video/kinga-safi-landing.mp4';
import heroPoster from '../assets/video/hero-poster.jpg';

const ENQUIRY_STEPS = [
  {
    number: '01',
    title: 'Tell us what you need',
    detail: 'Choose a service and share a few details about your home, workplace or institution.',
  },
  {
    number: '02',
    title: 'Discuss the scope',
    detail: 'We will discuss your requirements, location and preferred timing with you.',
  },
  {
    number: '03',
    title: 'Receive a quote',
    detail: 'Confirm the proposed work and price in Kenyan Shillings before booking.',
  },
];

export function HomePage() {
  const featuredServices = CLEANING_SERVICES;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  const toggleVideo = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      await video.play();
      setIsVideoPlaying(true);
    } else {
      video.pause();
      setIsVideoPlaying(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Kinga Safi Cleaning and Fumigation | Kenya"
        description="Cleaning and fumigation enquiries for Kenyan homes, offices, businesses and institutions. Contact Kinga Safi for a quote in KSh."
      />

      <section className="overflow-hidden border-b border-[#DCE2E0] bg-[#F9FAFB]">
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="pointer-events-none absolute -right-20 top-4 h-72 w-72 rounded-full bg-[#DDEBEC]/60 blur-3xl" aria-hidden="true" />
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-6 flex items-center gap-3">
            </div>
            <h1 className="font-display text-[clamp(2.35rem,4.2vw,3.8rem)] font-medium leading-[1.08] tracking-tight text-[#111E22]">
              A cleaner space. Care you can count on.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#334147]">
              Kinga Safi Cleaning and Fumigation serves residential, commercial and institutional
              customers. Tell us what you need, and we will discuss the scope and a quote in KSh.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/pricing#quote-form"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0F5257] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B3E42]"
              >
                Request a quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#C3CECB] px-5 py-3 text-sm font-semibold text-[#111E22] transition-colors hover:border-[#0F5257] hover:text-[#0F5257]"
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#5C6B73]">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 font-medium hover:text-[#0F5257]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 font-medium hover:text-[#0F5257]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Kinga Safi
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div className="absolute -left-4 -top-4 z-10 hidden rounded-full border border-white/70 bg-white px-4 py-2 text-xs font-semibold text-[#0F5257] shadow-lg sm:block">
              Careful cleaning. Clear communication.
            </div>
            <div className="relative aspect-[16/11] overflow-hidden rounded-[28px] border border-white/80 bg-[#DDE7E6] shadow-[0_24px_60px_-30px_rgba(17,30,34,0.45)] sm:aspect-[16/10]">
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                poster={heroPoster}
                className="h-full w-full object-cover"
                aria-label="Kinga Safi cleaning and fumigation brand video"
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
              >
                <source src={landingVideo} type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111E22]/35 via-transparent to-transparent" />
              <button
                type="button"
                onClick={toggleVideo}
                aria-label={isVideoPlaying ? 'Pause hero video' : 'Play hero video'}
                className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-[#111E22]/85 text-white backdrop-blur-sm transition-colors hover:bg-[#0F5257]"
              >
                {isVideoPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-[#DCE2E0] bg-[#F9FAFB]">
          <div className="mx-auto grid max-w-[1200px] gap-5 px-6 py-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {SITE_CONFIG.standards.map((item) => (
              <div key={item.label} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5257]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#111E22]">{item.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C6B73]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-5 border-b border-[#DCE2E0] pb-7 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0F5257]">Cleaning &amp; fumigation</p>
              <h2 className="font-display mt-2 text-[clamp(1.9rem,3vw,2.7rem)] font-medium leading-tight tracking-tight text-[#111E22]">
                Services for the spaces you live and work in
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5C6B73]">
                Service scope and pricing depend on your requirements. Get in touch to confirm the
                details and availability for your area.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5257] hover:text-[#0B3E42]"
            >
              Explore all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE2E0] bg-white transition-colors hover:border-[#0F5257]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F1F4F3]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-[#5C6B73]">
                    {service.category === 'residential'
                      ? 'Residential'
                      : service.category === 'commercial'
                        ? 'Commercial'
                        : 'Specialist service'}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-medium text-[#111E22] group-hover:text-[#0F5257]">
                    {service.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C6B73]">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5257]">
                    Ask for a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-[#5C6B73]">
            Images are illustrative. Ask us to confirm the service scope and availability for your
            location.
          </p>
        </div>
      </section>

      <section className="border-y border-[#DCE2E0] bg-[#F1F4F3] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0F5257]">A straightforward enquiry</p>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3vw,2.7rem)] font-medium leading-tight tracking-tight text-[#111E22]">
              From your first message to a clear quote
            </h2>
          </div>
          <div className="mt-9 grid gap-7 border-t border-[#C3CECB] pt-8 sm:grid-cols-3">
            {ENQUIRY_STEPS.map((step) => (
              <div key={step.number}>
                <p className="tabular-nums text-sm font-semibold text-[#0F5257]">{step.number}</p>
                <h3 className="mt-2 text-lg font-semibold text-[#111E22]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6B73]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-[#0F5257]">Serving Kenya</p>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3vw,2.7rem)] font-medium leading-tight tracking-tight text-[#111E22]">
              A local enquiry for your home, business or institution
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#5C6B73]">
              Kinga Safi Cleaning and Fumigation operates in Kenya. Share your town or area when you
              get in touch so we can confirm whether your location is covered.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#C3CECB] px-4 py-2 text-sm font-semibold text-[#111E22] hover:border-[#0F5257] hover:text-[#0F5257]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#C3CECB] px-4 py-2 text-sm font-semibold text-[#111E22] hover:border-[#0F5257] hover:text-[#0F5257]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email us
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-[#111E22] p-7 text-white sm:p-9">
            <p className="text-sm font-semibold text-[#D3B25E]">Kinga Safi Services Limited</p>
            <h3 className="font-display mt-3 text-2xl font-medium leading-snug sm:text-3xl">
              Ready to discuss your cleaning or fumigation needs?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5D7]">
              Send an enquiry on WhatsApp and include your location, service and preferred timing.
            </p>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#111E22] transition-colors hover:bg-[#F1F4F3]"
            >
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
              Start a WhatsApp enquiry
            </a>
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Let’s talk about the space you need cleaned."
        description="Get in touch to discuss the service you need and a quote in KSh."
        primaryLabel="Request a quote"
        primaryTo="/pricing"
        secondaryLabel="Contact Kinga Safi"
        secondaryTo="/contact"
      />
    </>
  );
}
