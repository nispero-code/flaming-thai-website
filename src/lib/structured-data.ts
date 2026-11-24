// schema.org JSON-LD for search engines. Only facts the site already shows go in here.
import { CONTACT, SOCIAL } from "../data/site";

export type JsonLd = Record<string, unknown>;

export function absolute(path: string, site: URL): string {
  return new URL(path, site).href;
}

export function organization(site: URL, logo: string): JsonLd {
  return {
    "@type": "Organization",
    "@id": absolute("/#organization", site),
    name: "Flaming Thai",
    url: absolute("/", site),
    logo: absolute(logo, site),
    email: CONTACT.generalEmail,
    telephone: CONTACT.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "11 Westlake Drive, Westlake",
      addressLocality: "Cape Town",
      addressCountry: "ZA",
    },
    parentOrganization: { "@type": "Organization", name: CONTACT.company, url: CONTACT.malincoHref },
    sameAs: SOCIAL.map((s) => s.href),
  };
}

export function website(site: URL): JsonLd {
  return {
    "@type": "WebSite",
    "@id": absolute("/#website", site),
    name: "Flaming Thai",
    url: absolute("/", site),
    publisher: { "@id": absolute("/#organization", site) },
    inLanguage: "en-ZA",
  };
}

export function breadcrumbs(site: URL, items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path, site),
    })),
  };
}

/** Serialises for a <script type="application/ld+json">; "<" is escaped so content can't close the tag. */
export function toScript(graph: JsonLd[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
