import type { Metadata } from "next";
import { SITE } from "./site";
import { LOCALES, type Locale } from "@/content/types";

export function buildMetadata(options: {
  locale: Locale;
  title: string;
  description: string;
  path: string; // path after /fr or /en, starting with /
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
}): Metadata {
  const { locale, title, description, path, image, keywords, type = "website", publishedTime, noIndex } = options;
  const clean = path === "/" ? "" : path;
  const url = `${SITE.url}/${locale}${clean}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [l, `${SITE.url}/${l}${clean}`])),
        "x-default": `${SITE.url}/fr${clean}`,
      },
    },
    ...(keywords && keywords.length ? { keywords } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.brand,
      locale: locale === "fr" ? "fr_MA" : locale === "en" ? "en_US" : locale === "it" ? "it_IT" : locale === "es" ? "es_ES" : "ar",
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      images: image ? [{ url: image.startsWith("http") ? image : `${SITE.url}${image}`, width: 1200, height: 800, alt: title }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
