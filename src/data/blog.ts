import { SITE_CONFIG } from './siteConfig';

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Guides' | 'Home Care' | 'Workplace' | 'Supplies';
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  relatedServiceSlug: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'room-by-room-residential-cleaning-checklist',
    title: 'A practical room-by-room home cleaning checklist',
    excerpt: 'A realistic order of operations for refreshing kitchens, bathrooms, woodwork, and living areas without cleaning the same surface twice.',
    category: 'Guides',
    readTime: '6 min read',
    author: SITE_CONFIG.brandName,
    image: SITE_CONFIG.images.deepKitchen,
    imageAlt: 'Spotless stone countertop with folded white cloths prepared for methodical residential cleaning',
    relatedServiceSlug: 'residential-cleaning',
    sections: [
      {
        heading: 'Always work top to bottom, dry to wet',
        paragraphs: [
          'The single most common mistake in residential cleaning is mopping or polishing counters before tackling high dust. Starting dry at ceiling height lets loose lint and cobwebs fall onto floors that have not been vacuumed yet—saving substantial rework.',
          'Keep two cloths on hand for each room: one slightly damp for lifting fine dust without scattering it, and one dry microfibre for buffing glass, steel, and sealed stone.',
        ],
      },
      {
        heading: 'Kitchens: degrease before you shine',
        paragraphs: [
          'Apply a mild alkaline or plant-derived degreaser to hob grates, extractor baffles, and upper cabinet faces first. Let the solution dwell for five minutes so grease releases without harsh scrubbing.',
        ],
        bullets: [
          'Empty and wipe toaster trays, kettle bases, and behind freestanding appliances.',
          'Clean rubber fridge door seals with warm soapy water and dry thoroughly.',
          'Finish sinks and brushed steel taps with a soft dry cloth to avoid mineral rings.',
        ],
      },
      {
        heading: 'Bathrooms: respect dwell times',
        paragraphs: [
          'Soap scum and limescale dissolve best with mild acid-based cleaners appropriate for porcelain and glass—never on unsealed marble, travertine, or limestone. Spray, wait five to ten minutes, gently agitate grout joints, and rinse completely.',
          'Always check ventilation grilles while you are in the room; clearing dust from extractor fans reduces moisture buildup and delays mildew return.',
        ],
      },
      {
        heading: 'Bedrooms and living spaces',
        paragraphs: [
          'Vacuum upholstered cushions and curtain edges using a soft brush attachment before changing bed linen. Finish by wiping light switches, skirting boards, and window sills, then vacuum outward toward the doorway.',
        ],
      },
    ],
  },
  {
    slug: 'preparing-your-home-for-a-move-out-clean',
    title: 'How to prepare your home for a smooth move-out clean',
    excerpt: 'Five practical steps before checkout day that help protect your deposit, shorten cleaning hours, and pass inventory inspections.',
    category: 'Home Care',
    readTime: '5 min read',
    author: SITE_CONFIG.brandName,
    image: SITE_CONFIG.images.heroLiving,
    imageAlt: 'Bright empty living and kitchen space prepared for property handover',
    relatedServiceSlug: 'residential-cleaning',
    sections: [
      {
        heading: 'Schedule the clean after removals leave',
        paragraphs: [
          'Booking your end-of-tenancy or move-out clean while boxes are still stacked forces cleaners to work around obstacles and leaves marks behind once furniture shifts. Aim for a full empty day between removals and the inventory check.',
        ],
      },
      {
        heading: 'Defrost freezers the evening before',
        paragraphs: [
          'A frosted freezer cannot be safely wiped dry on the same morning. Unplugging and propping the door open with an absorbent towel at the base the night before ensures every drawer and seal can be sanitised properly.',
        ],
      },
      {
        heading: 'Keep water and electricity connected',
        paragraphs: [
          'Make sure lighting, hot water, and power sockets remain active during your booking window. Teams rely on clear daylight or overhead fixtures to spot streaks, dust lines, and oven residue before locking up.',
        ],
        bullets: [
          'Remove small wall hooks only if agreed in your tenancy terms.',
          'Gather spare keys and parking permits ahead of arrival.',
          'Set aside your original check-in report so known wear can be distinguished from cleaning items.',
        ],
      },
    ],
  },
  {
    slug: 'office-cleaning-schedule-by-team-size',
    title: 'Choosing an office cleaning schedule for hybrid teams',
    excerpt: 'How headcount, attendance patterns, and shared kitchens determine the right weekly cleaning cadence—without overpaying for empty desks.',
    category: 'Workplace',
    readTime: '5 min read',
    author: SITE_CONFIG.brandName,
    image: SITE_CONFIG.images.officeCommercial,
    imageAlt: 'Modern glass-walled meeting room and sunlit office desks cleanly maintained',
    relatedServiceSlug: 'office-cleaning',
    sections: [
      {
        heading: 'Match visits to peak occupancy days',
        paragraphs: [
          'Most hybrid workplaces concentrate attendance on Tuesday through Thursday. Scheduling full kitchen, washroom, and meeting-room resets immediately after peak days prevents Friday odours and gives Monday teams a composed arrival.',
        ],
      },
      {
        heading: 'Suggested cadence by team size',
        paragraphs: [
          'Use these baselines as a starting point before adjusting for client visits, food preparation, or pets in the studio:',
        ],
        bullets: [
          '5–12 people: Once weekly standard clean, plus a quarterly deep clean.',
          '13–30 people: Two to three evening visits weekly, focusing on washrooms, coffee areas, and boardroom glass.',
          '30–80 people: Four to five visits weekly with scheduled consumable restocking and bi-annual carpet extraction.',
        ],
      },
      {
        heading: 'Establish a clear desk policy',
        paragraphs: [
          'Leaving shared meeting tables and hot desks free of loose mugs and paperwork at 17:30 allows cleaning staff to disinfect surfaces properly without touching confidential documents or shifting hardware.',
        ],
      },
    ],
  },
  {
    slug: 'fragrance-free-cleaning-guide',
    title: 'Why clean should smell like nothing at all',
    excerpt: 'How neutral, plant-derived, and fragrance-free cleaning products improve indoor comfort for households with asthma, sensitivities, or pets.',
    category: 'Supplies',
    readTime: '4 min read',
    author: SITE_CONFIG.brandName,
    image: SITE_CONFIG.images.carpetUpholstery,
    imageAlt: 'Fresh calm living corner with natural wool rug and linen armchair free from heavy fragrances',
    relatedServiceSlug: 'residential-cleaning',
    sections: [
      {
        heading: 'Perfume masks dirt—it does not remove it',
        paragraphs: [
          'Strong citrus or pine scents are often mistaken for thorough cleaning. In practice, volatile fragrance compounds sit in indoor air long after wiping and can irritate sensitive airways without contributing to soil removal.',
        ],
      },
      {
        heading: 'Mechanical cleaning does the heavy lifting',
        paragraphs: [
          'Use clean cloths and follow the cleaning-product label. Avoid using more product than directed, and never mix cleaning chemicals.',
        ],
        bullets: [
          'Check labels for dye-free, fragrance-free, neutral-pH formulations.',
          'Avoid mixing acidic products (vinegar or descaler) with chlorine bleach.',
          'Open windows for ten minutes during and after bathroom work to clear humidity.',
        ],
      },
      {
        heading: 'Protecting natural interior finishes',
        paragraphs: [
          'Oiled oak, honed limestone, and unlacquered brass react poorly to harsh multipurpose sprays. Using plain water or a specialist neutral cleaner keeps finishes matte, supple, and even across decades of everyday use.',
        ],
      },
    ],
  },
];

export const getArticleBySlug = (slug: string): BlogArticle | undefined =>
  BLOG_ARTICLES.find((article) => article.slug === slug);
