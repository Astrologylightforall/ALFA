import { SITE } from "@/lib/site";
import { SERVICES_DATA } from "@/lib/data";
import { LANDING_PAGES } from "@/lib/landing-pages";
import { copy } from "@/lib/copy";

export const dynamic = "force-static";

export function GET() {
  const services = SERVICES_DATA.map(
    (s) => `### ${s.title}\nURL: ${SITE.url}${s.href}\n${s.description}\nWhat it covers:\n${s.key_points.map((k) => `- ${k}`).join("\n")}`
  ).join("\n\n");
  const pages = LANDING_PAGES.map((l) => `### ${l.h1}\nURL: ${SITE.url}/lp/${l.slug}\n${l.sub}`).join("\n\n");
  const faq = copy.faq.items.map(([q, a]) => `Q: ${q}\nA: ${a}`).join("\n\n");

  const body = `# ${SITE.name} (${SITE.shortName}): full content

> Vedic astrology consultations by ${SITE.astrologer}, Subhash Nagar, New Delhi, and online across India.

## About
${SITE.astrologer} is a Vedic astrologer (Jyotish Shastra practitioner) offering consultations in person at ${SITE.address.full} and online by phone, WhatsApp or video. Languages: ${SITE.languages.join(" and ")}. Hours: ${SITE.hours.text}. Phone / WhatsApp: ${SITE.phone.display}. Email: ${SITE.email}.

## How it works
${copy.how.steps.map(([t, b], i) => `${i + 1}. ${t}: ${b}`).join("\n")}

## Services
${services}

## Consultation pages
${pages}

## Frequently asked questions
${faq}

## Disclaimer
${copy.disclaimer}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
