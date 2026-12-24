import { SITE_CONFIG } from './siteConfig';

export type ServiceCategory = 'residential' | 'commercial' | 'specialty';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface CleaningService {
  slug: string;
  number: string;
  name: string;
  shortTitle: string;
  category: ServiceCategory;
  summary: string;
  heroLead: string;
  metaTitle: string;
  metaDescription: string;
  startingRateLabel: string;
  typicalDuration: string;
  idealFor: string;
  image: string;
  imageAlt: string;
  benefits: { title: string; detail: string }[];
  includedTasks: string[];
  excludedOrOptional: string[];
  faqs: ServiceFAQ[];
}

const QUOTE_LABEL = `Quote on request (${SITE_CONFIG.currency})`;
const SCOPE_TO_CONFIRM = 'Scope and timing confirmed before booking';

export const CLEANING_SERVICES: CleaningService[] = [
  {
    slug: 'residential-cleaning',
    number: '01',
    name: 'Residential Cleaning',
    shortTitle: 'Residential cleaning',
    category: 'residential',
    summary: 'Reliable cleaning for homes and apartments, shaped around your rooms, schedule and priorities.',
    heroLead: 'Enjoy a fresh, orderly home with cleaning planned around your family and daily routine.',
    metaTitle: 'Residential Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Request residential cleaning from Kinga Safi for houses and apartments across Kenya.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Families, tenants, homeowners and households seeking dependable cleaning support.',
    image: SITE_CONFIG.images.residentialCleaning,
    imageAlt: 'Cleaning a bright kitchen in a Kenyan-style residential home.',
    benefits: [
      { title: 'Tailored to your home', detail: 'Choose the rooms and tasks that matter most.' },
      { title: 'Consistent care', detail: 'Clear expectations help every visit feel organised and dependable.' },
      { title: 'Flexible scheduling', detail: 'Discuss a one-time or recurring arrangement that suits you.' },
    ],
    includedTasks: [
      'Living areas, bedrooms and bathrooms',
      'Kitchen surfaces and common areas',
      'Floors, dusting and finishing touches',
      'Any access instructions or special requests',
    ],
    excludedOrOptional: [
      'The exact task list and products are confirmed in your quote.',
      'Please identify delicate surfaces or valuables before the visit.',
    ],
    faqs: [
      { question: 'Can I request a one-time home clean?', answer: 'Yes. Tell us which rooms you need cleaned and provide your location, property type and preferred date.' },
      { question: 'Do you offer regular residential cleaning?', answer: 'Recurring schedules can be discussed directly based on your needs and availability.' },
    ],
  },
  {
    slug: 'office-cleaning',
    number: '02',
    name: 'Office Cleaning',
    shortTitle: 'Office cleaning',
    category: 'commercial',
    summary: 'Professional cleaning for offices and shared workspaces, planned around your team and operating hours.',
    heroLead: 'Create a clean, welcoming workplace that supports staff, clients and productive work.',
    metaTitle: 'Office Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Request office cleaning for Kenyan workplaces, with scope and timing agreed directly.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Offices, coworking spaces and workplace managers responsible for a professional environment.',
    image: SITE_CONFIG.images.officeCleaning,
    imageAlt: 'A bright, clean modern office workspace.',
    benefits: [
      { title: 'Workplace-ready', detail: 'Plan cleaning around meetings, staff hours and office activity.' },
      { title: 'Shared-space focus', detail: 'Give attention to desks, kitchens, washrooms and reception areas.' },
      { title: 'Recurring options', detail: 'Discuss daily, weekly or custom cleaning arrangements.' },
    ],
    includedTasks: [
      'Desks and shared office areas',
      'Reception, meeting rooms and corridors',
      'Washrooms and kitchen spaces',
      'Preferred days, access and timing',
    ],
    excludedOrOptional: [
      'Electronic equipment and sensitive areas require agreed instructions.',
      'Final scope and visit frequency are confirmed in your quote.',
    ],
    faqs: [
      { question: 'Can cleaning happen outside office hours?', answer: 'Preferred timing can be discussed and confirmed as part of your quote.' },
      { question: 'Can we arrange a regular schedule?', answer: 'Yes. Share your preferred frequency and workplace details so we can discuss an arrangement.' },
    ],
  },
  {
    slug: 'post-construction-cleaning',
    number: '03',
    name: 'Post-Construction Cleaning',
    shortTitle: 'Post-construction cleaning',
    category: 'specialty',
    summary: 'Detailed cleaning after building or renovation work to prepare a property for use.',
    heroLead: 'Move from an active worksite to a clean, presentable space with a carefully planned finishing clean.',
    metaTitle: 'Post-Construction Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Request post-construction cleaning in Kenya for newly built or renovated properties.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Property owners, contractors and managers preparing a new or renovated space.',
    image: SITE_CONFIG.images.postConstructionCleaning,
    imageAlt: 'Post-construction cleaning of a recently completed interior.',
    benefits: [
      { title: 'Detailed finishing', detail: 'Focus on dust, residue and the visible final result.' },
      { title: 'Site-aware planning', detail: 'Discuss access, work completion and each area to be cleaned.' },
      { title: 'Move-in ready support', detail: 'Prepare the property for inspection, handover or occupation.' },
    ],
    includedTasks: [
      'Dust and residue removal from agreed surfaces',
      'Rooms and areas completed by the contractor',
      'Fixtures, fittings and floor finishing',
      'Waste or debris scope agreed before the visit',
    ],
    excludedOrOptional: [
      'Construction debris, heavy waste and specialist disposal require prior agreement.',
      'Further trade work must be completed before the final clean.',
    ],
    faqs: [
      { question: 'When should the final clean be booked?', answer: 'Book after construction work has finished and before the property is handed over or occupied.' },
      { question: 'Can you quote from photographs?', answer: 'Photos and site details can help, but a further assessment may be needed before the final scope is confirmed.' },
    ],
  },
  {
    slug: 'commercial-cleaning',
    number: '04',
    name: 'Commercial Cleaning',
    shortTitle: 'Commercial cleaning',
    category: 'commercial',
    summary: 'Flexible cleaning support for retail, hospitality, institutions and other commercial premises.',
    heroLead: 'Keep customer-facing and staff spaces clean, orderly and ready for daily operations.',
    metaTitle: 'Commercial Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Request commercial cleaning in Kenya for retail, hospitality and institutional premises.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Businesses and organisations needing dependable cleaning for customer or operational spaces.',
    image: SITE_CONFIG.images.commercialCleaning,
    imageAlt: 'A clean, organised commercial office or retail environment.',
    benefits: [
      { title: 'Site-specific scope', detail: 'The task list reflects the layout and needs of your premises.' },
      { title: 'Flexible operations', detail: 'Discuss cleaning around customer and staff activity.' },
      { title: 'Professional presentation', detail: 'Support a tidy appearance across shared and public areas.' },
    ],
    includedTasks: [
      'Public areas and customer-facing spaces',
      'Floors, washrooms and shared facilities',
      'Retail, hospitality or institutional areas',
      'Access, timing and frequency requirements',
    ],
    excludedOrOptional: [
      'Large-scale or specialist tasks are assessed and quoted separately.',
      'Site security and operating restrictions must be discussed before booking.',
    ],
    faqs: [
      { question: 'Which commercial properties can you clean?', answer: 'Enquiries are welcome for offices, shops, hospitality premises and institutions. Tell us the property type and required scope.' },
      { question: 'Can services be scheduled regularly?', answer: 'Yes. Weekly, recurring or custom arrangements can be discussed directly.' },
    ],
  },
  {
    slug: 'fumigation',
    number: '05',
    name: 'Fumigation',
    shortTitle: 'Fumigation',
    category: 'specialty',
    summary: 'Fumigation enquiries for homes, offices and commercial properties, with preparation agreed before treatment.',
    heroLead: 'Discuss the concern, property and preparation requirements so the next step is clear before fumigation is arranged.',
    metaTitle: 'Fumigation Services in Kenya | Kinga Safi',
    metaDescription: 'Request fumigation services in Kenya and confirm preparation and treatment details with Kinga Safi.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Property owners, facilities managers and organisations addressing a confirmed fumigation need.',
    image: SITE_CONFIG.images.fumigation,
    imageAlt: 'A professional spraying and fumigation service setup.',
    benefits: [
      { title: 'Requirement-led', detail: 'Share the property type and concern so the right next step can be discussed.' },
      { title: 'Preparation guidance', detail: 'Receive location-specific instructions before treatment.' },
      { title: 'Clear booking terms', detail: 'Scope, timing and re-entry information are confirmed before proceeding.' },
    ],
    includedTasks: [
      'Property type and location',
      'The concern or target pest, if known',
      'Areas discussed for treatment',
      'Preparation and access arrangements',
    ],
    excludedOrOptional: [
      'No treatment or product is assumed until the service is confirmed.',
      'Preparation and re-entry instructions must be followed as provided.',
    ],
    faqs: [
      { question: 'How do I prepare for fumigation?', answer: 'Ask Kinga Safi for preparation instructions specific to your property and proposed treatment.' },
      { question: 'Is a quote confirmed before treatment?', answer: 'Yes. Discuss the scope and price directly before arranging the appointment.' },
    ],
  },
  {
    slug: 'pest-control',
    number: '06',
    name: 'Pest Control',
    shortTitle: 'Pest control',
    category: 'specialty',
    summary: 'Targeted pest-control enquiries for residential and commercial properties, with the recommended approach discussed first.',
    heroLead: 'Report the pest, affected areas and property type so a practical treatment plan can be discussed.',
    metaTitle: 'Pest Control Services in Kenya | Kinga Safi',
    metaDescription: 'Request pest control support in Kenya for homes, offices and commercial properties.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Households and organisations seeking help with identified pest concerns.',
    image: SITE_CONFIG.images.pestControl,
    imageAlt: 'Professional pest control assessment and treatment.',
    benefits: [
      { title: 'Problem-focused', detail: 'Describe the pest, locations and how long it has been observed.' },
      { title: 'Approach discussed', detail: 'Ask which treatment or prevention steps may be suitable.' },
      { title: 'Property-specific', detail: 'The plan is shaped around access, layout and safety requirements.' },
    ],
    includedTasks: [
      'Property location and type',
      'Areas or rooms affected',
      'Pest identification, if known',
      'Follow-up or prevention discussion',
    ],
    excludedOrOptional: [
      'The treatment method and product are confirmed after assessment.',
      'Urgent or severe infestations should be described clearly when enquiring.',
    ],
    faqs: [
      { question: 'What information helps identify the pest concern?', answer: 'Share where you saw it, how often it appears, any photos available and whether indoor or outdoor areas are affected.' },
      { question: 'Is pest control available for commercial premises?', answer: 'Yes. Contact us with the property type, location and affected areas to discuss a suitable scope.' },
    ],
  },
];

export const getServiceBySlug = (slug: string): CleaningService | undefined =>
  CLEANING_SERVICES.find((service) => service.slug === slug);
