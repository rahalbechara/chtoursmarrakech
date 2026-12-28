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
  altIt: string;
  altEs: string;
  altAr: string;
  isPrimary: boolean;
}

export interface ItineraryDayData {
  day: number;
  titleFr: string;
  titleEn: string;
  titleIt: string;
  titleEs: string;
  titleAr: string;
  bodyFr: string;
  bodyEn: string;
  bodyIt: string;
  bodyEs: string;
  bodyAr: string;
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
  priceNoteIt: string | null;
  priceNoteEs: string | null;
  priceNoteAr: string | null;
  departurePointFr: string;
  departurePointEn: string;
  departurePointIt: string;
  departurePointEs: string;
  departurePointAr: string;
  cancellationTermsFr: string | null;
  cancellationTermsEn: string | null;
  cancellationTermsIt: string | null;
  cancellationTermsEs: string | null;
  cancellationTermsAr: string | null;
  priceTableFr?: string[][];
  priceTableEn?: string[][];
  priceTableIt?: string[][];
  priceTableEs?: string[][];
  priceTableAr?: string[][];
  todo?: string;
  translations: { fr: TourTranslationData; en: TourTranslationData; it: TourTranslationData; es: TourTranslationData; ar: TourTranslationData };
  itinerary: ItineraryDayData[];
  images: TourImageData[];
  related: string[];
}
