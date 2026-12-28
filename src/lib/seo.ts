import { towns } from "@/lib/towns";
import type { Metadata } from "next";
import { serviceAreas, services, site, siteUrl } from "@/lib/site";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: "en_US",
      type: "website",
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.street,
  addressLocality: site.city,
  addressRegion: site.region,
  postalCode: site.postalCode,
  addressCountry: "US",
};

const businessId = `${siteUrl}/#business`;

const areasServed = [
  ...Object.values(towns).map(({ name, county }) => ({
    "@type": "Place",
    name: `${name}, ${county}, Pennsylvania`,
  })),
  ...serviceAreas.map((area) => ({
    "@type": "AdministrativeArea",
    name: `${area.name}, Pennsylvania`,
  })),
];

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["HVACBusiness", "LocalBusiness"],
  "@id": businessId,
  name: site.name,
  description:
    "Family-owned A&F HVAC in Walnutport, PA provides heating, air conditioning, heat pumps, ductless mini-splits, Carrier side-discharge VRF, refrigeration, and water heater installation in Lehigh, Northampton, and Carbon counties. A&F HVAC is a dealer for Carrier, Whirlpool, and Ducane and can discuss the Carrier Infinity System. Financing is available for qualifying major HVAC installation projects.",
  url: siteUrl,
  logo: `${siteUrl}/brand/af-hvac-logo.png`,
  image: `${siteUrl}/brand/af-hvac-logo.png`,
  telephone: "+1-610-704-4419",
  email: site.email,
  address: postalAddress,
  sameAs: [site.googleProfile],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "13:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "00:00", closes: "00:00" },
  ],
  identifier: {
    "@type": "PropertyValue",
    name: "Pennsylvania contractor license",
    value: site.license,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-610-704-4419",
    email: site.email,
    contactType: "customer service",
    areaServed: ["Walnutport", "Lehigh County", "Northampton County", "Carbon County"],
    availableLanguage: "English",
  },
  areaServed: areasServed,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Heating, air conditioning, heat pumps, Carrier Infinity System consultation, ductless, Carrier side-discharge VRF, refrigeration, water heater installation, and installation financing",
    itemListElement: [
      ...services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.text,
          url: `${siteUrl}${service.href}`,
        },
      })),
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Carrier Infinity System consultation",
          description:
            "A&F HVAC can discuss Carrier Infinity System heating and cooling equipment. Specifications, prices, and warranties are not published on this website.",
          url: `${siteUrl}/carrier-infinity-system`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Financing for qualifying major HVAC installations",
          description:
            "Financing is available for qualifying major HVAC installation projects. Approval is not guaranteed. Rates, lenders, and terms are not published on this website.",
          url: `${siteUrl}/financing`,
        },
      },
    ],
  },
};

export function serviceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteUrl}${path}`,
    provider: { "@id": businessId },
    areaServed: areasServed,
  };
}

export function breadcrumbJsonLd(path: string, currentName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: currentName,
        item: `${siteUrl}${path}`,
      },
    ],
  };
}
