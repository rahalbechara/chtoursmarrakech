import { cache } from "react";
import { getPrisma } from "@/lib/db";
import { SITE } from "@/lib/site";
import type { Locale } from "@/content/types";

export type SiteSettingsData = {
  brand: string;
  logoUrl: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappBase: string;
  email: string;
  address: string;
  hoursFr: string;
  hoursEn: string;
  hoursIt: string;
  hoursEs: string;
  hoursAr: string;
  tripAdvisor: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  youtube: string;
  latitude: string;
  longitude: string;
  ga4Id: string;
  gtmId: string;
  fbPixelId: string;
  tiktokPixelId: string;
  linkedinPartnerId: string;
  pinterestTagId: string;
};

export const TRACKING_PATTERNS = {
  ga4Id: /^G-[A-Z0-9]{6,}$/i,
  gtmId: /^GTM-[A-Z0-9]{4,}$/i,
  fbPixelId: /^\d{6,20}$/,
  tiktokPixelId: /^[A-Z0-9]{8,32}$/i,
  linkedinPartnerId: /^\d{4,12}$/,
  pinterestTagId: /^\d{6,20}$/,
} as const;

export type TrackingKey = keyof typeof TRACKING_PATTERNS;

export function cleanTrackingId(key: TrackingKey, value: string | null | undefined): string {
  const v = (value || "").trim();
  return TRACKING_PATTERNS[key].test(v) ? v : "";
}

export const DEFAULT_SETTINGS: SiteSettingsData = {
  brand: SITE.brand,
  logoUrl: "/images/logo.webp",
  phone: SITE.phone,
  phoneHref: SITE.phoneHref,
  whatsapp: SITE.whatsappNumber,
  whatsappBase: SITE.whatsappBase,
  email: SITE.email,
  address: SITE.address,
  hoursFr: SITE.hoursFr,
  hoursEn: SITE.hoursEn,
  hoursIt: "Disponibile 24 ore su 24, 7 giorni su 7",
  hoursEs: "Disponible 24 horas al día, 7 días a la semana",
  hoursAr: "متاح على مدار الساعة طوال أيام الأسبوع",
  tripAdvisor: SITE.tripAdvisor,
  instagram: "",
  facebook: "",
  tiktok: "",
  youtube: "",
  latitude: SITE.latitude,
  longitude: SITE.longitude,
  ga4Id: SITE.ga4Id,
  gtmId: "",
  fbPixelId: "",
  tiktokPixelId: "",
  linkedinPartnerId: "",
  pinterestTagId: "",
};

export function safeUrl(value: string): string {
  const v = value.trim();
  if (!v) return "";
  if (/^https?:\/\/[^\s]+$/i.test(v)) return v;
  if (/^\/(images|api\/uploads)\/[^\s]+$/.test(v)) return v;
  return "";
}

export function normalizeWhatsapp(value: string): string {
  const v = value.trim();
  const digits = (v.match(/\d/g) || []).join("");
  if (digits.length >= 8) return `https://wa.me/${digits}`;
  return DEFAULT_SETTINGS.whatsappBase;
}

export function phoneHref(value: string): string {
  const digits = (value.match(/\d/g) || []).join("");
  const prefix = value.trim().startsWith("+") ? "+" : "";
  return `tel:${prefix}${digits || DEFAULT_SETTINGS.phone.replace(/\s/g, "")}`;
}

export const getSiteSettings = cache(async (): Promise<SiteSettingsData> => {
  const prisma = getPrisma();
  if (!prisma) return DEFAULT_SETTINGS;
  try {
    const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    if (!row) return DEFAULT_SETTINGS;
    const whatsapp = row.whatsapp || DEFAULT_SETTINGS.whatsapp;
    return {
      brand: row.brand || DEFAULT_SETTINGS.brand,
      logoUrl: safeUrl(row.logoUrl || "") || DEFAULT_SETTINGS.logoUrl,
      phone: row.phone || DEFAULT_SETTINGS.phone,
      phoneHref: phoneHref(row.phone || DEFAULT_SETTINGS.phone),
      whatsapp,
      whatsappBase: normalizeWhatsapp(whatsapp),
      email: row.email || DEFAULT_SETTINGS.email,
      address: row.address || DEFAULT_SETTINGS.address,
      hoursFr: row.hoursFr || DEFAULT_SETTINGS.hoursFr,
      hoursEn: row.hoursEn || DEFAULT_SETTINGS.hoursEn,
      hoursIt: row.hoursIt || DEFAULT_SETTINGS.hoursIt,
      hoursEs: row.hoursEs || DEFAULT_SETTINGS.hoursEs,
      hoursAr: row.hoursAr || DEFAULT_SETTINGS.hoursAr,
      tripAdvisor: safeUrl(row.tripAdvisor || "") || DEFAULT_SETTINGS.tripAdvisor,
      instagram: safeUrl(row.instagram || ""),
      facebook: safeUrl(row.facebook || ""),
      tiktok: safeUrl(row.tiktok || ""),
      youtube: safeUrl(row.youtube || ""),
      latitude: row.latitude || DEFAULT_SETTINGS.latitude,
      longitude: row.longitude || DEFAULT_SETTINGS.longitude,
      ga4Id: cleanTrackingId("ga4Id", row.ga4Id),
      gtmId: cleanTrackingId("gtmId", row.gtmId),
      fbPixelId: cleanTrackingId("fbPixelId", row.fbPixelId),
      tiktokPixelId: cleanTrackingId("tiktokPixelId", row.tiktokPixelId),
      linkedinPartnerId: cleanTrackingId("linkedinPartnerId", row.linkedinPartnerId),
      pinterestTagId: cleanTrackingId("pinterestTagId", row.pinterestTagId),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
});

export type TrackingSettings = Pick<SiteSettingsData, TrackingKey>;

export function trackingConfig(settings: SiteSettingsData): TrackingSettings {
  return {
    ga4Id: settings.ga4Id,
    gtmId: settings.gtmId,
    fbPixelId: settings.fbPixelId,
    tiktokPixelId: settings.tiktokPixelId,
    linkedinPartnerId: settings.linkedinPartnerId,
    pinterestTagId: settings.pinterestTagId,
  };
}

export function settingsWhatsappUrl(settings: SiteSettingsData, text?: string): string {
  if (!text) return settings.whatsappBase;
  return `${settings.whatsappBase}?text=${encodeURIComponent(text)}`;
}

export function settingsAddressLabel(settings: SiteSettingsData, locale: Locale): string {
  if (settings.address !== DEFAULT_SETTINGS.address) return settings.address;
  return {
    fr: settings.address,
    en: "Marrakech, Morocco",
    it: "Marrakech, Marocco",
    es: "Marrakech, Marruecos",
    ar: "مراكش، المغرب",
  }[locale];
}

export function settingsHours(settings: SiteSettingsData, locale: Locale): string {
  return {
    fr: settings.hoursFr,
    en: settings.hoursEn,
    it: settings.hoursIt,
    es: settings.hoursEs,
    ar: settings.hoursAr,
  }[locale];
}

export function socialLinks(settings: SiteSettingsData): Array<{ key: string; label: string; href: string }> {
  return [
    { key: "instagram", label: "Instagram", href: settings.instagram },
    { key: "facebook", label: "Facebook", href: settings.facebook },
    { key: "tiktok", label: "TikTok", href: settings.tiktok },
    { key: "youtube", label: "YouTube", href: settings.youtube },
    { key: "tripadvisor", label: "Tripadvisor", href: settings.tripAdvisor },
  ].filter((x) => Boolean(x.href));
}
