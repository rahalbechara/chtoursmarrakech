import { SITE } from "./site";
import { DEFAULT_SETTINGS, socialLinks, type SiteSettingsData } from "./settings";
import { postKeywords, type BlogPostView, type BlogTranslationView } from "./blog";
import type { Locale, TourData } from "@/content/types";
import { tourPath } from "./data";

export function travelAgencyJsonLd(settings: SiteSettingsData = DEFAULT_SETTINGS) {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: settings.brand,
    url: SITE.url,
    logo: settings.logoUrl.startsWith("http") ? settings.logoUrl : `${SITE.url}${settings.logoUrl}`,
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Marrakech",
      addressCountry: "MA",
      streetAddress: settings.address,
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
    ],
    areaServed: { "@type": "Country", name: "Morocco" },
    sameAs: socialLinks(settings).map((s) => s.href),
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

export function tourJsonLd(tour: TourData, locale: Locale, settings: SiteSettingsData = DEFAULT_SETTINGS) {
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
    provider: { "@type": "TravelAgency", name: settings.brand, url: SITE.url, telephone: settings.phone },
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

export function blogPostingJsonLd(
  post: BlogPostView,
  tr: BlogTranslationView,
  locale: Locale,
  settings: SiteSettingsData = DEFAULT_SETTINGS
) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: tr.title,
    description: tr.seoDesc || tr.excerpt,
    image: post.coverImage ? (post.coverImage.startsWith("http") ? post.coverImage : `${SITE.url}${post.coverImage}`) : undefined,
    datePublished: post.publishedAt.toISOString(),
    inLanguage: locale,
    keywords: postKeywords(post, locale).join(", "),
    author: { "@type": "Organization", name: post.author || settings.brand },
    publisher: {
      "@type": "Organization",
      name: settings.brand,
      url: SITE.url,
      logo: settings.logoUrl.startsWith("http") ? settings.logoUrl : `${SITE.url}${settings.logoUrl}`,
    },
    mainEntityOfPage: `${SITE.url}/${locale}/blog/${post.slug}`,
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
