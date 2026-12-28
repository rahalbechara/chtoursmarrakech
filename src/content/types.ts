export type Locale = "fr" | "en" | "it" | "es" | "ar";
export type TourType = "EXCURSION" | "CIRCUIT" | "ACTIVITY" | "TRANSFER";
export type PriceBasis = "PER_PERSON" | "PER_GROUP" | "ON_REQUEST";

export const LOCALES: readonly Locale[] = ["fr", "en", "it", "es", "ar"];

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TourTranslationData {
  name: string;
  summary: string;
  description: string[];
  inclusions: string[];
  exclusions: string[];
  faqs: FaqItem[];
  seoTitle: string;
  seoDesc: string;
}

export interface TourImageData {
  src: string;
  filename: string;
  altFr: string;
  altEn: string;
  isPrimary: boolean;
}

export interface ItineraryDayData {
  day: number;
  titleFr: string;
  titleEn: string;
  bodyFr: string;
  bodyEn: string;
}

export interface TourData {
  slug: string;
  type: TourType;
  durationDays: number;
  minPrice: number | null;
  currency: "EUR";
  priceBasis: PriceBasis;
  priceNoteFr: string | null;
  priceNoteEn: string | null;
  departurePointFr: string;
  departurePointEn: string;
  cancellationTermsFr: string | null;
  cancellationTermsEn: string | null;
  priceTableFr?: string[][];
  priceTableEn?: string[][];
  todo?: string;
  translations: { fr: TourTranslationData; en: TourTranslationData };
  itinerary: ItineraryDayData[];
  images: TourImageData[];
  related: string[];
}
