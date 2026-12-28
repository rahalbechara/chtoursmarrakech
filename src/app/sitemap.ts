import type { MetadataRoute } from "next";
import { getTours } from "@/lib/data";
import { SITE } from "@/lib/site";
import { LOCALES } from "@/content/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/excursions", "/circuits", "/activities", "/transfers", "/faq", "/contact"];
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of LOCALES) {
    for (const p of staticPaths) {
      entries.push({
        url: `${SITE.url}/${locale}${p}`,
        lastModified: new Date("2026-12-26"),
        changeFrequency: p === "" ? "weekly" : "monthly",
        priority: p === "" ? 1 : 0.8,
        alternates: {
          languages: {
            fr: `${SITE.url}/fr${p}`,
            en: `${SITE.url}/en${p}`,
            it: `${SITE.url}/it${p}`,
            es: `${SITE.url}/es${p}`,
            ar: `${SITE.url}/ar${p}`,
          },
        },
      });
    }
  }
  for (const tour of getTours()) {
    const cat = tour.type === "EXCURSION" ? "excursions" : tour.type === "CIRCUIT" ? "circuits" : tour.type === "ACTIVITY" ? "activities" : "transfers";
    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE.url}/${locale}/${cat}/${tour.slug}`,
        lastModified: new Date("2026-12-26"),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: { fr: `${SITE.url}/fr/${cat}/${tour.slug}`, en: `${SITE.url}/en/${cat}/${tour.slug}`, it: `${SITE.url}/it/${cat}/${tour.slug}`, es: `${SITE.url}/es/${cat}/${tour.slug}`, ar: `${SITE.url}/ar/${cat}/${tour.slug}` } },
      });
    }
  }
  return entries;
}
