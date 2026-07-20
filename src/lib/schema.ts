import { siteConfig } from "@/config/site";

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    worksFor: {
      "@type": "HairSalon",
      name: siteConfig.salonName,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.location.street,
        addressLocality: siteConfig.location.city,
        addressRegion: siteConfig.location.state,
        postalCode: siteConfig.location.zip,
        addressCountry: "US",
      },
    },
    url: siteConfig.siteUrl,
    areaServed: {
      "@type": "State",
      name: "Indiana",
    },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: `${siteConfig.name} at ${siteConfig.salonName}`,
    description: siteConfig.headline,
    url: siteConfig.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.location.street,
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.state,
      postalCode: siteConfig.location.zip,
      addressCountry: "US",
    },
    employee: {
      "@type": "Person",
      name: siteConfig.name,
      jobTitle: siteConfig.title,
    },
  };
}
