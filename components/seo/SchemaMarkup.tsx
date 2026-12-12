import { SITE, hasRating } from '@/lib/site';

export default function SchemaMarkup() {
  const sameAs = [SITE.social.instagram, SITE.social.youtube, SITE.googleMapsUrl].filter(Boolean);

  const business: Record<string, unknown> = {
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#business`,
    name: `${SITE.name} (${SITE.shortName})`,
    url: SITE.url,
    image: `${SITE.url}/opengraph-image`,
    telephone: SITE.phone.tel,
    email: SITE.email,
    description: "Vedic astrology consultations: kundali reading and matching, career and marriage guidance, gemstone consultation. Delhi and online across India.",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: SITE.hours.opens,
      closes: SITE.hours.closes,
    },
    areaServed: [{ "@type": "City", name: "Delhi" }, { "@type": "Country", name: "India" }],
    knowsLanguage: ["hi", "en"],
    sameAs,
    founder: { "@id": `${SITE.url}/#manjul` },
  };
  // Only emitted once real, confirmed values are set in lib/site.ts and match Google reviews.
  if (hasRating()) {
    business.aggregateRating = { "@type": "AggregateRating", ratingValue: SITE.rating, reviewCount: SITE.reviewCount };
  }

  const person: Record<string, unknown> = {
    "@type": "Person",
    "@id": `${SITE.url}/#manjul`,
    name: SITE.astrologer,
    jobTitle: "Vedic Astrologer",
    worksFor: { "@id": `${SITE.url}/#business` },
    url: `${SITE.url}/about`,
    image: `${SITE.url}/images/manjul-hero.webp`,
  };

  const website = { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "en-IN", publisher: { "@id": `${SITE.url}/#business` } };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [business, person, website] }) }}
    />
  );
}
