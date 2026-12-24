import { siteConfig } from "@/config/site";

// Contact details shown on the /gps-tracking-uae landing page.
// Calls go to the Dubai head office line, as on the reference design and the
// locator.ae contact page. WhatsApp uses the site-wide WhatsApp line.
export const PHONE_DISPLAY = `${siteConfig.phoneDisplay}`;
export const PHONE_HREF = `tel:${siteConfig.phone}`;
export const WHATSAPP_HREF = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  "Hello LOCATOR, I'm interested in GPS tracking for my fleet."
)}`;
export const EMAIL = "info@locator.ae";

// Identifies this page in lead emails and in the dataLayer.
export const LANDING_PAGE_ID = "gps-tracking-uae";
