import { site } from "@/content/site.config";

/** Click-to-chat link with the message pre-filled. Nothing is sent until the visitor taps Send in WhatsApp. */
export function whatsappLink(message: string, number: string = site.contact.whatsapp): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
