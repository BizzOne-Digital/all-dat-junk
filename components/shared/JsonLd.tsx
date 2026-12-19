import { business } from "@/data/business";
import { services } from "@/data/services";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const areaServed = [
  { "@type": "AdministrativeArea", name: "Southeast Louisiana" },
  { "@type": "AdministrativeArea", name: "Northshore, Louisiana" },
  { "@type": "AdministrativeArea", name: "Southshore, Louisiana" },
];

/** Service-area business: no street address is published (none was provided). */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${business.siteUrl}/#business`,
    name: business.name,
    slogan: business.slogan,
    url: business.siteUrl,
    telephone: "+1-985-205-7201",
    email: business.email,
    logo: `${business.siteUrl}${business.logo.src}`,
    image: `${business.siteUrl}/images/home-hero-dump-trailer-desktop.webp`,
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Junk Removal and Hauling Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${business.siteUrl}/services#${s.slug}` },
      })),
    },
  };
}

export function servicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": services.map((s) => ({
      "@type": "Service",
      "@id": `${business.siteUrl}/services#${s.slug}`,
      name: s.title,
      serviceType: s.title,
      description: s.summary,
      provider: { "@id": `${business.siteUrl}/#business` },
      areaServed,
      url: `${business.siteUrl}/services#${s.slug}`,
    })),
  };
}
