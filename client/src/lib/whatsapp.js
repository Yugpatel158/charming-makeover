/**
 * Sends form enquiries to the studio on WhatsApp: opens WhatsApp (the app on a
 * phone, WhatsApp Web on a computer) with the message already written to the
 * studio's number, so the visitor only taps Send.
 */
import { site } from "@content";

export const whatsappUrl = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/**
 * Opens WhatsApp with `text`. Call it straight from the submit handler, before
 * any `await`, or the browser may block the new tab. Returns the link, so the
 * page can show an "Open WhatsApp" button in case it was blocked.
 */
export function openWhatsApp(text) {
  const url = whatsappUrl(text);
  window.open(url, "_blank", "noopener");
  return url;
}
