import { SITE } from "./site";
import type { Locale, TourData } from "@/content/types";
import { tourPath } from "./data";

export function travelAgencyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE.brand,
    url: SITE.url,
    logo: `${SITE.url}/images/logo.webp`,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Marrakech",
      addressCountry: "MA",
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
    ],
    areaServed: { "@type": "Country", name: "Morocco" },
    sameAs: [SITE.tripAdvisor],
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function tourJsonLd(tour: TourData, locale: Locale) {
  const tr = tour.translations[locale];
  const url = `${SITE.url}${tourPath(locale, tour)}`;
  const base = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tr.name,
    description: tr.summary,
    url,
    image: tour.images[0] ? `${SITE.url}/images/${tour.images[0].filename}` : undefined,
    touristType: "Culture, Nature and Desert tourism",
    provider: { "@type": "TravelAgency", name: SITE.brand, url: SITE.url, telephone: SITE.phone },
  };
  const offer = tour.minPrice !== null && tour.priceBasis !== "ON_REQUEST"
    ? {
        "@type": "Offer",
        price: tour.minPrice.toFixed(2),
        priceCurrency: tour.currency,
        availability: "https://schema.org/InStock",
        url,
        description: (locale === "fr" ? tour.priceNoteFr : locale === "en" ? tour.priceNoteEn : locale === "it" ? tour.priceNoteIt : locale === "es" ? tour.priceNoteEs : tour.priceNoteAr) ?? undefined,
      }
    : undefined;
  return {
    ...base,
    ...(offer ? { offers: offer } : {}),
    itinerary: tour.itinerary.length
      ? {
          "@type": "Itinerary",
          name: tr.name,
          itineraryItem: tour.itinerary.map((d) => ({
            "@type": "TouristTrip",
            name: locale === "fr" ? d.titleFr : locale === "en" ? d.titleEn : locale === "it" ? d.titleIt : locale === "es" ? d.titleEs : d.titleAr,
            description: locale === "fr" ? d.bodyFr : locale === "en" ? d.bodyEn : locale === "it" ? d.bodyIt : locale === "es" ? d.bodyEs : d.bodyAr,
          })),
        }
      : undefined,
  };
}

export function faqJsonLd(faqs: Array<{ q: string; a: string }>) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
