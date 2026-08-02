/**
 * Central place for business details used across the site.
 * Change these once and every page updates.
 */

export const PHONE_DISPLAY = "07930 634701";
/** International format without "+" — used for WhatsApp deep links. */
export const PHONE_INTERNATIONAL = "447930634701";
/** Plain dialler fallback. */
export const PHONE_TEL = "+447930634701";
export const WHATSAPP_URL = `https://wa.me/${PHONE_INTERNATIONAL}`;

export const CONTACT_EMAIL = "cameronjake73@gmail.com";

/** Final booking step — customers land here after receiving their quote. */
export const CALENDLY_URL = "https://calendly.com/cleanspaceuk/book";

/** Build the Calendly link, carrying the quote summary through for context. */
export function calendlyUrl(summary?: string) {
  if (!summary) return CALENDLY_URL;
  const url = new URL(CALENDLY_URL);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_campaign", "instant-quote");
  url.searchParams.set("utm_content", summary);
  return url.toString();
}
