import type { Metadata } from "next";
import { SITE } from "./site";
import type { Locale } from "@/content/types";

export function buildMetadata(options: {
  locale: Locale;
  title: string;
  description: string;
  path: string; // path after /fr or /en, starting with /
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const { locale, title, description, path, image, noIndex } = options;
  const clean = path === "/" ? "" : path;
  const url = `${SITE.url}/${locale}${clean}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fr: `${SITE.url}/fr${clean}`,
        en: `${SITE.url}/en${clean}`,
        "x-default": `${SITE.url}/fr${clean}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.brand,
      locale: locale === "fr" ? "fr_MA" : "en_US",
      type: "website",
      images: image ? [{ url: `${SITE.url}${image}`, width: 1200, height: 800, alt: title }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
