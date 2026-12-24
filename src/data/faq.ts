export type FAQCategory = 'Booking & Pricing' | 'Services' | 'Fumigation' | 'Contact';

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  'Booking & Pricing',
  'Services',
  'Fumigation',
  'Contact',
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-quote',
    category: 'Booking & Pricing',
    question: 'How do I request a quote?',
    answer: 'Use the quote form to prepare a WhatsApp message with your service, property and location details. Review and send it in WhatsApp, or contact Kinga Safi by phone or email.',
  },
  {
    id: 'faq-price',
    category: 'Booking & Pricing',
    question: 'How much do cleaning and fumigation services cost?',
    answer: 'Prices are not listed on the website. Contact us with your requirements to discuss the scope and receive a quote in Kenyan Shillings (KSh).',
  },
  {
    id: 'faq-location',
    category: 'Booking & Pricing',
    question: 'Which areas in Kenya do you serve?',
    answer: 'Kinga Safi operates in Kenya. Share your town or area when you enquire so we can confirm service availability for your location.',
  },
  {
    id: 'faq-services',
    category: 'Services',
    question: 'What services can I enquire about?',
    answer: 'Residential cleaning, office cleaning, post-construction cleaning, commercial cleaning, fumigation and pest control. Contact us to confirm the service scope and availability.',
  },
  {
    id: 'faq-scope',
    category: 'Services',
    question: 'What information should I include in my enquiry?',
    answer: 'Tell us your town or area, property type, the service you need, the spaces or tasks to discuss and your preferred timing. Add any access instructions or special requirements.',
  },
  {
    id: 'faq-confirm',
    category: 'Booking & Pricing',
    question: 'When is a booking confirmed?',
    answer: 'Contact Kinga Safi to discuss availability, service scope and price. Confirm these details directly before making a booking.',
  },
  {
    id: 'faq-prepare',
    category: 'Fumigation',
    question: 'How should I prepare for fumigation?',
    answer: 'Preparation and re-entry requirements depend on the proposed service. Ask Kinga Safi for instructions specific to your situation before treatment. Do not rely on general guidance.',
  },
  {
    id: 'faq-products',
    category: 'Fumigation',
    question: 'What products or treatments are used?',
    answer: 'Ask us to confirm the proposed treatment and product details for your enquiry. The website does not make claims about specific products or treatment methods.',
  },
  {
    id: 'faq-whatsapp',
    category: 'Contact',
    question: 'Does submitting a website form send my enquiry automatically?',
    answer: 'The form opens a pre-filled WhatsApp message addressed to Kinga Safi. Review the message and tap Send in WhatsApp to submit your enquiry.',
  },
  {
    id: 'faq-phone',
    category: 'Contact',
    question: 'How else can I contact Kinga Safi?',
    answer: 'Call 0736 655 462 or email kingasafiserviceslimited@gmail.com. You can also use the WhatsApp link on the website.',
  },
];
