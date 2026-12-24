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
const SCOPE_TO_CONFIRM = 'Scope and timing confirmed when you request a quote.';

export const CLEANING_SERVICES: CleaningService[] = [
  {
    slug: 'residential-cleaning',
    number: '01',
    name: 'Residential Cleaning',
    shortTitle: 'Home cleaning',
    category: 'residential',
    summary: 'Cleaning for houses and apartments, tailored to your home and the areas you would like us to focus on.',
    heroLead: 'Tell us about your home and priorities so we can discuss a suitable cleaning scope.',
    metaTitle: 'Residential Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Ask Kinga Safi about residential cleaning for Kenyan homes. Share your requirements and request a quote in KSh.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Homeowners, tenants and households seeking cleaning support.',
    image: SITE_CONFIG.images.heroLiving,
    imageAlt: 'Illustrative image of a clean, modern living space.',
    benefits: [
      { title: 'Shaped around your home', detail: 'Tell us which rooms, surfaces and priorities matter to you.' },
      { title: 'Clear scope', detail: 'Discuss the requested work before confirming a booking.' },
      { title: 'Easy to enquire', detail: 'Contact Kinga Safi by phone, email or WhatsApp.' },
    ],
    includedTasks: [
      'Rooms and areas you would like cleaned',
      'Kitchen and bathroom cleaning requirements',
      'Floor, furniture and surface care priorities',
      'Any access instructions or special requests',
    ],
    excludedOrOptional: [
      'Exact tasks and products are agreed for each request.',
      'Share delicate surfaces or specific requirements when enquiring.',
    ],
    faqs: [
      { question: 'How do I request a home-cleaning quote?', answer: 'Use the quote form to prepare a WhatsApp enquiry, or call or email us with your location and the areas you would like cleaned.' },
      { question: 'What should I include in my enquiry?', answer: 'Let us know your area, property type, the rooms or tasks you have in mind, and your preferred timing.' },
    ],
  },
  {
    slug: 'office-cleaning',
    number: '02',
    name: 'Office Cleaning',
    shortTitle: 'Office cleaning',
    category: 'commercial',
    summary: 'Cleaning support for offices and workplaces, with the scope discussed to suit your premises and schedule.',
    heroLead: 'Tell us about your workplace, the areas to be cleaned and the timing you have in mind.',
    metaTitle: 'Office Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Request an office-cleaning quote from Kinga Safi. Discuss your workplace requirements and receive pricing in KSh.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Offices and workplace managers looking for cleaning support.',
    image: SITE_CONFIG.images.officeCommercial,
    imageAlt: 'Illustrative image of a clean, modern office.',
    benefits: [
      { title: 'Workplace-focused', detail: 'Share the areas and cleaning priorities for your premises.' },
      { title: 'Schedule discussion', detail: 'Let us know when cleaning would best suit your workplace.' },
      { title: 'Quote before booking', detail: 'Confirm the proposed work and price before proceeding.' },
    ],
    includedTasks: [
      'Office rooms and shared areas to be cleaned',
      'Kitchen, washroom and floor requirements',
      'Preferred visit days or times',
      'Site access and any specific instructions',
    ],
    excludedOrOptional: [
      'The final task list and visit schedule are confirmed in your quote.',
      'Share any specialist equipment or access needs when enquiring.',
    ],
    faqs: [
      { question: 'Can I request regular office cleaning?', answer: 'Contact us with your premises, preferred schedule and cleaning requirements so we can discuss a suitable arrangement.' },
      { question: 'How is an office quote prepared?', answer: 'We need details such as your area, the size or layout of the premises, the required tasks and preferred frequency before confirming a quote.' },
    ],
  },
  {
    slug: 'commercial-cleaning',
    number: '03',
    name: 'Commercial Cleaning',
    shortTitle: 'Commercial cleaning',
    category: 'commercial',
    summary: 'Cleaning services for businesses and commercial premises, discussed around the needs of your site.',
    heroLead: 'Share your business type, site requirements and preferred schedule to start a conversation.',
    metaTitle: 'Commercial Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Contact Kinga Safi for commercial cleaning enquiries in Kenya. Request a tailored quote in Kenyan Shillings.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Businesses and managers responsible for commercial premises.',
    image: SITE_CONFIG.images.officeCommercial,
    imageAlt: 'Illustrative image of a clean commercial interior.',
    benefits: [
      { title: 'Site-specific discussion', detail: 'Describe your premises and the areas requiring attention.' },
      { title: 'Flexible enquiry', detail: 'Ask about cleaning frequency and timing for your business.' },
      { title: 'Local contact', detail: 'Call, email or WhatsApp Kinga Safi to discuss your needs.' },
    ],
    includedTasks: [
      'Premises type and areas to be cleaned',
      'Shared spaces, floors and washroom requirements',
      'Preferred cleaning frequency',
      'Site access and scheduling considerations',
    ],
    excludedOrOptional: [
      'The service scope is confirmed after discussing your site.',
      'Specialist tasks may require additional details before quoting.',
    ],
    faqs: [
      { question: 'Which types of premises can I enquire about?', answer: 'Contact us about your business or commercial premises and tell us what cleaning support you need.' },
      { question: 'Do you publish fixed commercial rates?', answer: 'No rates have been published. Request a quote so the proposed work and KSh price can be discussed directly.' },
    ],
  },
  {
    slug: 'deep-cleaning',
    number: '04',
    name: 'Deep Cleaning',
    shortTitle: 'Deep cleaning',
    category: 'residential',
    summary: 'A more detailed cleaning enquiry for homes or workplaces. Tell us which areas need extra attention.',
    heroLead: 'Describe the space and the areas you would like included in a deeper clean.',
    metaTitle: 'Deep Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Ask Kinga Safi about deep cleaning for your home or workplace in Kenya. Request a quote in KSh.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Customers looking to discuss a more detailed clean of their property.',
    image: SITE_CONFIG.images.deepKitchen,
    imageAlt: 'Illustrative image of a clean kitchen.',
    benefits: [
      { title: 'Priorities first', detail: 'Let us know which rooms or areas need additional attention.' },
      { title: 'Scope agreed', detail: 'Discuss what is included before confirming your booking.' },
      { title: 'Quote on request', detail: 'Pricing is confirmed directly in Kenyan Shillings.' },
    ],
    includedTasks: [
      'Rooms and areas to prioritise',
      'Specific build-up or cleaning concerns',
      'Any surfaces that need special care',
      'Preferred date or timing',
    ],
    excludedOrOptional: [
      'Share photos or details if they will help explain the requested work.',
      'The final scope and price are confirmed before booking.',
    ],
    faqs: [
      { question: 'What is included in a deep clean?', answer: 'The exact scope depends on the property and your priorities. Tell us what you would like addressed and confirm the task list in your quote.' },
      { question: 'Can I request deep cleaning for an office?', answer: 'Yes, you can enquire about a home or workplace. Include the type of premises and areas you would like us to discuss.' },
    ],
  },
  {
    slug: 'post-construction-cleaning',
    number: '05',
    name: 'Post-Construction Cleaning',
    shortTitle: 'Post-construction',
    category: 'specialty',
    summary: 'Cleaning enquiries for properties after building, renovation or other construction work.',
    heroLead: 'Tell us what work has taken place, the condition of the site and when you need it cleaned.',
    metaTitle: 'Post-Construction Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Contact Kinga Safi about post-construction cleaning in Kenya. Discuss the site and request a KSh quote.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Property owners and managers preparing a renovated or newly built space.',
    image: SITE_CONFIG.images.windowLight,
    imageAlt: 'Illustrative image of a bright, recently completed interior.',
    benefits: [
      { title: 'Site details matter', detail: 'Describe the work completed and condition of the property.' },
      { title: 'Discuss access', detail: 'Include any timing, access or site considerations in your enquiry.' },
      { title: 'Confirm the scope', detail: 'Agree on the requested tasks and price before arranging a visit.' },
    ],
    includedTasks: [
      'Type and location of the property',
      'Building or renovation work completed',
      'Areas that need cleaning',
      'Site access and preferred timing',
    ],
    excludedOrOptional: [
      'Describe any construction debris or specialist cleaning needs.',
      'The proposed work is confirmed after assessing your enquiry.',
    ],
    faqs: [
      { question: 'What information should I provide?', answer: 'Tell us where the site is, what construction or renovation work has taken place, which areas need cleaning and your preferred timing.' },
      { question: 'Can you quote without a site visit?', answer: 'Please share site details first. We will let you know what further information is needed before confirming a price.' },
    ],
  },
  {
    slug: 'carpet-upholstery-cleaning',
    number: '06',
    name: 'Carpet Cleaning',
    shortTitle: 'Carpet cleaning',
    category: 'specialty',
    summary: 'Carpet-cleaning enquiries for homes and workplaces. Share the carpet type, area and cleaning concern.',
    heroLead: 'Tell us about the carpet and the cleaning support you are looking for.',
    metaTitle: 'Carpet Cleaning in Kenya | Kinga Safi',
    metaDescription: 'Request a carpet-cleaning quote from Kinga Safi in Kenya. Discuss your requirements and pricing in KSh.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Households and businesses seeking carpet-cleaning support.',
    image: SITE_CONFIG.images.carpetUpholstery,
    imageAlt: 'Illustrative image of a clean carpeted living space.',
    benefits: [
      { title: 'Carpet-specific details', detail: 'Tell us the approximate area, material if known and the issue you have noticed.' },
      { title: 'Discuss your requirements', detail: 'Share any timing or access considerations before arranging a visit.' },
      { title: 'Price in KSh', detail: 'Request a quote based on the details of your carpet-cleaning enquiry.' },
    ],
    includedTasks: [
      'Approximate carpet size or number of rooms',
      'Carpet material, if known',
      'Stains or areas of concern',
      'Property location and preferred timing',
    ],
    excludedOrOptional: [
      'Carpet and upholstery requirements may differ; specify which service you need.',
      'Share any known care instructions before cleaning is agreed.',
    ],
    faqs: [
      { question: 'Can I enquire about upholstery as well?', answer: 'The listed service is carpet cleaning. Contact us to confirm whether your upholstery-cleaning request can be accommodated.' },
      { question: 'What details help with a carpet quote?', answer: 'Share the approximate carpet area, material if known, any stains or concerns, and your location.' },
    ],
  },
  {
    slug: 'fumigation',
    number: '07',
    name: 'Fumigation',
    shortTitle: 'Fumigation',
    category: 'specialty',
    summary: 'Fumigation enquiries for residential, commercial and institutional spaces. Contact us to discuss your requirements.',
    heroLead: 'Describe the property, the concern and your location so we can discuss the appropriate next steps.',
    metaTitle: 'Fumigation Services in Kenya | Kinga Safi',
    metaDescription: 'Contact Kinga Safi about fumigation services in Kenya. Discuss your requirements and request pricing in KSh.',
    startingRateLabel: QUOTE_LABEL,
    typicalDuration: SCOPE_TO_CONFIRM,
    idealFor: 'Households, businesses and institutions enquiring about fumigation.',
    image: SITE_CONFIG.images.teamProfessionals,
    imageAlt: 'Illustrative image representing professional cleaning services.',
    benefits: [
      { title: 'Discuss the concern', detail: 'Describe the issue and the kind of premises involved.' },
      { title: 'Confirm preparation guidance', detail: 'Ask what preparation or access arrangements may be needed.' },
      { title: 'Request a quote', detail: 'Contact us to discuss scope and pricing in Kenyan Shillings.' },
    ],
    includedTasks: [
      'Property type and location',
      'The pest or concern, if known',
      'Areas that may need treatment',
      'Any access or timing requirements',
    ],
    excludedOrOptional: [
      'Treatment details and preparation instructions must be confirmed before booking.',
      'Do not assume a particular treatment, product or safety interval; ask us for guidance.',
    ],
    faqs: [
      { question: 'What details should I share about a fumigation enquiry?', answer: 'Tell us your area, property type and the pest or issue you are experiencing, if known. We will discuss next steps directly.' },
      { question: 'Will you provide preparation instructions?', answer: 'Ask for instructions specific to the proposed service before any appointment. Do not rely on general guidance for treatment or re-entry.' },
    ],
  },
];

export const getServiceBySlug = (slug: string): CleaningService | undefined =>
  CLEANING_SERVICES.find((service) => service.slug === slug);
