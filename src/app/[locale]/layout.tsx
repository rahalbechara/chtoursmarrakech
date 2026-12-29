import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { jsonLd } from "@/lib/seo";
import { travelAgencyJsonLd } from "@/lib/jsonld";
import { SITE } from "@/lib/site";
import { isLocale, LOCALES, type Locale } from "@/content/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: { fr: "CH Tours Marrakech — Transferts, excursions & circuits privés", en: "CH Tours Marrakech — Private Transfers, Day Trips & Tours", it: "CH Tours Marrakech — Transfer, escursioni e tour privati", es: "CH Tours Marrakech — Traslados, excursiones y circuitos privados", ar: "CH Tours Marrakech — نقل خاص ورحلات يومية وجولات" }[locale],
      template: `%s`,
    },
    applicationName: SITE.brand,
    referrer: "strict-origin-when-cross-origin",
    icons: { icon: "/favicon.ico" },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isRtl = locale === "ar";
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  return (
    <html lang={l} dir={isRtl ? "rtl" : "ltr"}>
      <body className="flex min-h-screen flex-col">
        <noscript>
          <style>{`.reveal{opacity:1 !important; transform:none !important;}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(travelAgencyJsonLd()) }} />
        <Header locale={l} />
        <main id="main" className="flex-1">{children}</main>
        <Footer locale={l} />
        <ConsentAnalytics locale={l} />
        <AnalyticsEvents />
      </body>
    </html>
  );
}
