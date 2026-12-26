import type { Locale } from "@/content/types";

export const SITE = {
  brand: "CH Tours Marrakech",
  phone: "+212 641295041",
  phoneHref: "tel:+212641295041",
  whatsappNumber: "212641295041",
  whatsappBase: "https://wa.me/212641295041",
  email: "contact@chtoursmarrakech.com",
  legacyEmail: "ch.tours.marrakech@gmail.com",
  address: "Marrakech, Maroc",
  hoursFr: "Service 24h/24 et 7j/7",
  hoursEn: "24/7 service",
  tripAdvisor:
    "https://www.tripadvisor.com/Attraction_Review-g293734-d33404403-Reviews-Chtoursmarrakech-Marrakech_Marrakech_Safi.html",
  // Verified 2026-12-26 directly on the TripAdvisor listing above (agency level).
  verifiedRating: { value: 4.9, count: 20, source: "TripAdvisor" },
  latitude: "31.6295",
  longitude: "-7.9811",
  ga4Id: "G-GR84MXN9DG",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://chtoursmarrakech.com",
} as const;

export function whatsappUrl(text?: string): string {
  if (!text) return SITE.whatsappBase;
  return `${SITE.whatsappBase}?text=${encodeURIComponent(text)}`;
}

export const UI = {
  fr: {
    home: "Accueil",
    excursions: "Excursions",
    circuits: "Circuits",
    activities: "Activités",
    transfers: "Transferts",
    faq: "Questions fréquentes",
    contact: "Contact & réservation",
    book: "Réserver",
    bookWhatsapp: "Réserver via WhatsApp",
    from: "À partir de",
    perPerson: "par personne",
    perGroup: "par groupe",
    onRequest: "Sur devis",
    fullDay: "Journée complète",
    days: "jours",
    day: "jour",
    included: "Inclus",
    notIncluded: "Non inclus",
    itinerary: "Programme",
    duration: "Durée",
    departure: "Départ",
    price: "Tarif",
    related: "À découvrir aussi",
    viewTours: "Voir les offres",
    filterType: "Catégorie",
    filterDuration: "Durée",
    filterPrice: "Prix maximum",
    all: "Tous",
    noResults: "Aucune offre ne correspond à vos filtres.",
    resetFilters: "Réinitialiser les filtres",
    loading: "Chargement…",
    error: "Une erreur est survenue. Veuillez réessayer ou nous contacter par WhatsApp.",
    verifiedOnTripadvisor: "Avis vérifiés sur TripAdvisor",
    reviews: "avis",
    hours: "Disponibilité",
    language: "Langue",
    skipToContent: "Aller au contenu principal",
    notFoundTitle: "Page introuvable",
    notFoundBody: "Cette page n’existe pas ou a été déplacée.",
  },
  en: {
    home: "Home",
    excursions: "Day trips",
    circuits: "Multi-day tours",
    activities: "Activities",
    transfers: "Transfers",
    faq: "Frequently asked questions",
    contact: "Contact & booking",
    book: "Book",
    bookWhatsapp: "Book via WhatsApp",
    from: "From",
    perPerson: "per person",
    perGroup: "per group",
    onRequest: "On request",
    fullDay: "Full day",
    days: "days",
    day: "day",
    included: "Included",
    notIncluded: "Not included",
    itinerary: "Itinerary",
    duration: "Duration",
    departure: "Departure",
    price: "Price",
    related: "You may also like",
    viewTours: "View offers",
    filterType: "Category",
    filterDuration: "Duration",
    filterPrice: "Maximum price",
    all: "All",
    noResults: "No offers match your filters.",
    resetFilters: "Reset filters",
    loading: "Loading…",
    error: "Something went wrong. Please try again or contact us on WhatsApp.",
    verifiedOnTripadvisor: "Verified reviews on TripAdvisor",
    reviews: "reviews",
    hours: "Availability",
    language: "Language",
    skipToContent: "Skip to main content",
    notFoundTitle: "Page not found",
    notFoundBody: "This page does not exist or has been moved.",
  },
} as const;

export function t(locale: Locale) {
  return UI[locale];
}

export function priceLabel(price: number | null, basis: string | null, locale: Locale): string {
  if (price === null || basis === "ON_REQUEST") return t(locale).onRequest;
  const amount = `€${price}`;
  if (basis === "PER_PERSON") return `${t(locale).from} ${amount} ${t(locale).perPerson}`;
  return `${t(locale).from} ${amount} ${t(locale).perGroup}`;
}

export function whatsappBookingText(locale: Locale, tourName?: string): string {
  if (locale === "fr") {
    return tourName
      ? `Bonjour CH Tours Marrakech, je souhaite réserver : ${tourName}. Pouvez-vous me confirmer les disponibilités et le tarif ?`
      : "Bonjour CH Tours Marrakech, je souhaite réserver une excursion ou un transfert. Pouvez-vous m’aider ?";
  }
  return tourName
    ? `Hello CH Tours Marrakech, I would like to book: ${tourName}. Could you confirm availability and the price?`
    : "Hello CH Tours Marrakech, I would like to book a tour or transfer. Could you help me?";
}
