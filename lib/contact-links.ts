import { SITE } from "@/lib/site";

export const WA_MESSAGES = {
  default: "Namaste Manjul ji, I would like a free horoscope analysis. My name is ___ and my birth details are: date ___, time ___, place ___.",
  hero: "Namaste Manjul ji, I would like a free horoscope analysis. My name is ___ and my birth details are: date ___, time ___, place ___.",
};

/** Always https://wa.me/91XXXXXXXXXX?text=... (country code, no leading 0). `source` is appended so leads show where they came from. */
export function waUrl(message: string = WA_MESSAGES.default, source?: string) {
  const text = source ? `${message} (Source: ${source})` : message;
  return `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

export const telUrl = `tel:${SITE.phone.tel}`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.address.full)}`;
