import { SITE } from "@/lib/site";
import { MAIN_PAGES, LEGAL_PAGES, serviceLinks, landingLinks, getBlogPosts, type IndexLink } from "@/lib/site-index";

export const dynamic = "force-static";

const line = (l: IndexLink) => `- [${l.title}](${SITE.url}${l.href})${l.description ? `: ${l.description}` : ""}`;

export function GET() {
  const body = `# ${SITE.name} (${SITE.shortName})

> Vedic astrology consultations by ${SITE.astrologer} at Subhash Nagar, New Delhi, and online across India. Services include kundali reading, kundali matching, career and marriage astrology, gemstone consultation and Vastu guidance. A free initial horoscope analysis is offered. Consultations are in Hindi and English.

Astrology here is offered as personal guidance. It is not a substitute for medical, legal or financial advice, and it does not guarantee outcomes.

## Business details
- Name: ${SITE.name}
- Astrologer: ${SITE.astrologer}
- Address: ${SITE.address.full}
- Phone / WhatsApp: ${SITE.phone.display}
- Email: ${SITE.email}
- Hours: ${SITE.hours.text}
- Languages: ${SITE.languages.join(", ")}
- Website: ${SITE.url}

## Main pages
${MAIN_PAGES.map(line).join("\n")}

## Services
${serviceLinks().map(line).join("\n")}

## Consultation pages
${landingLinks().map(line).join("\n")}

## Blog
${getBlogPosts().map(line).join("\n") || "- No posts yet"}

## Policies
${LEGAL_PAGES.map(line).join("\n")}

## Optional
- [Sitemap (HTML)](${SITE.url}/site-map)
- [Sitemap (XML)](${SITE.url}/sitemap.xml)
- [Full content for LLMs](${SITE.url}/llms-full.txt)
- [Instagram](${SITE.social.instagram})
- [YouTube](${SITE.social.youtube})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
