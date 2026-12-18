export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.yofohomes.com";
export const SITE_NAME = "YoFo Homes: Your Own Freedom";
// ponytail: BHuME Pay URL is a kimi.page placeholder; swap in the real URL here.
export const BHUME_URL = "https://zdkmnw2kx7veq.kimi.page";
export const SUPPORT_EMAIL = "support@yofohomes.com";
export const WHATSAPP_NUMBER = "917090507355";
export const WHATSAPP_ENQUIRY_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi YoFo Homes! I'd like to enquire. I am a: Property owner / Tenant / Investor. My property or requirement is in (area): ",
)}`;

/** WhatsApp chat with a prefilled enquiry about one home or society. */
export const whatsappAbout = (name: string, where: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi YoFo Homes! I'm interested in ${name}${where ? ` (${where})` : ""}. Please share availability and details.`,
  )}`;
