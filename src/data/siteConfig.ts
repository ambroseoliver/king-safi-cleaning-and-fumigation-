import logo from '../assets/images/kinga-safi-emblem.jpg';
import heroLiving from '../assets/images/hero_modern_living_1797872237840.jpg';
import officeCommercial from '../assets/images/service_office_commercial_1797872239263.jpg';
import deepKitchen from '../assets/images/service_deep_kitchen_1797872238226.jpg';
import carpetUpholstery from '../assets/images/service_carpet_upholstery_1797872238636.jpg';
import windowLight from '../assets/images/service_window_light_1797872239501.jpg';
import teamProfessionals from '../assets/images/team_cleaning_professionals_1797872239492.jpg';
import residentialCleaning from '../assets/images/services/residential-cleaning.jpg';
import officeCleaning from '../assets/images/services/office-cleaning.jpg';
import postConstructionCleaning from '../assets/images/services/post-construction-cleaning.jpg';
import commercialCleaning from '../assets/images/services/commercial-cleaning.jpg';
import fumigation from '../assets/images/services/fumigation.jpg';
import pestControl from '../assets/images/services/pest-control.jpg';

const COMPANY_EMAIL = 'kingasafiserviceslimited@gmail.com';

export const SITE_CONFIG = {
  brandName: 'Kinga Safi Cleaning and Fumigation',
  shortBrandName: 'Kinga Safi',
  legalName: 'Kinga Safi Services Limited',
  tagline: 'Protecting Your Space, Perfecting Your Clean',
  phoneDisplay: '0736 655 462',
  phoneHref: 'tel:+254736655462',
  whatsappHref: 'https://wa.me/254736655462',
  email: COMPANY_EMAIL,
  emailComposeHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(COMPANY_EMAIL)}`,
  privacyEmail: COMPANY_EMAIL,
  accessibilityEmail: COMPANY_EMAIL,
  country: 'Kenya',
  currency: 'KSh',
  serviceAreas: ['Kenya'],
  standards: [
    {
      value: 'Homes',
      label: 'Residential cleaning',
      detail: 'Cleaning support for Kenyan homes and households.',
    },
    {
      value: 'Workplaces',
      label: 'Office & commercial cleaning',
      detail: 'Cleaning solutions for offices, businesses and institutions.',
    },
    {
      value: 'Deep cleans',
      label: 'Detailed cleaning',
      detail: 'A focused clean shaped around your space and requirements.',
    },
    {
      value: 'Fumigation',
      label: 'Fumigation services',
      detail: 'Contact us to discuss your fumigation requirements.',
    },
  ],
  images: {
    logo,
    heroLiving,
    officeCommercial,
    deepKitchen,
    carpetUpholstery,
    windowLight,
    teamProfessionals,
    residentialCleaning,
    officeCleaning,
    postConstructionCleaning,
    commercialCleaning,
    fumigation,
    pestControl,
  },
};

export type RouteMeta = {
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  image?: string;
  noIndex?: boolean;
};

