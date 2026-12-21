import { SITE_CONFIG } from '../data/siteConfig';

export function openWhatsAppEnquiry(message: string) {
  const url = `${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(url, '_blank');

  if (whatsappWindow) {
    whatsappWindow.opener = null;
  } else {
    window.location.assign(url);
  }
}
