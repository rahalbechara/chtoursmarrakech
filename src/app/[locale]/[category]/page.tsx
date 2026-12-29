import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadTours, listingPath, SITE_FAQS } from "@/lib/data";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { t } from "@/lib/site";
import { TourCard } from "@/components/TourCard";
import { StarMark, ZelligeBand } from "@/components/Motifs";
import { isLocale, LOCALES, type Locale, type TourType } from "@/content/types";

type CatText = { type: TourType; fr: string; en: string; it: string; es: string; ar: string; descFr: string; descEn: string; descIt: string; descEs: string; descAr: string };
const CATEGORIES: Record<string, CatText> = {
  excursions: {
    type: "EXCURSION", fr: "Excursions privées", en: "Private day trips", it: "Escursioni private", es: "Excursiones privadas", ar: "رحلات يومية خاصة",
    descFr: "Excursions d’une journée au départ de Marrakech, en transport privé.",
    descEn: "Private day trips from Marrakech in comfortable transport.",
    descIt: "Escursioni di un giorno da Marrakech con trasporto privato.",
    descEs: "Excursiones de un día desde Marrakech en transporte privado.",
    descAr: "رحلات يومية خاصة من مراكش بوسيلة نقل مريحة.",
  },
  circuits: {
    type: "CIRCUIT", fr: "Circuits multi-jours", en: "Multi-day tours", it: "Tour di più giorni", es: "Circuitos de varios días", ar: "جولات متعددة الأيام",
    descFr: "Circuits de 2 à 8 jours entre Atlas, vallées et Sahara.",
    descEn: "2 to 8-day tours through the Atlas, valleys and Sahara.",
    descIt: "Tour da 2 a 8 giorni tra Atlante, vallate e Sahara.",
    descEs: "Circuitos de 2 a 8 días entre el Atlas, los valles y el Sáhara.",
    descAr: "جولات من 2 إلى 8 أيام بين الأطلس والوديان والصحراء.",
  },
  activities: {
    type: "ACTIVITY", fr: "Activités & expériences", en: "Activities & experiences", it: "Attività ed esperienze", es: "Actividades y experiencias", ar: "أنشطة وتجارب",
    descFr: "Désert d’Agafay, vol en montgolfière et expériences à Marrakech.",
    descEn: "Agafay Desert, hot air balloon flights and Marrakech experiences.",
    descIt: "Deserto di Agafay, voli in mongolfiera ed esperienze a Marrakech.",
    descEs: "Desierto de Agafay, vuelos en globo y experiencias en Marrakech.",
    descAr: "صحراء أكفاي، رحلات بالمنطاد وتجارب في مراكش.",
  },
  transfers: {
    type: "TRANSFER", fr: "Transferts privés", en: "Private transfers", it: "Transfer privati", es: "Traslados privados", ar: "خدمات نقل خاصة",
    descFr: "Transferts aéroport Menara, navettes hôtel et golf à Marrakech.",
    descEn: "Menara Airport transfers, hotel shuttles and golf transfers in Marrakech.",
    descIt: "Transfer dall’aeroporto Menara, navette per hotel e campi da golf a Marrakech.",
    descEs: "Traslados desde el aeropuerto Menara, lanzaderas a hoteles y campos de golf en Marrakech.",
    descAr: "نقل من مطار المنارة، رحلات مكوكية إلى الفنادق وملاعب الغولف في مراكش.",
  },
};
function catPick<T>(l: Locale, fr: T, en: T, it: T, es: T, ar: T): T {
  return l === "fr" ? fr : l === "en" ? en : l === "it" ? it : l === "es" ? es : ar;
}
function catTitle(l: Locale, c: CatText): string { return catPick(l, c.fr, c.en, c.it, c.es, c.ar); }
function catDesc(l: Locale, c: CatText): string { return catPick(l, c.descFr, c.descEn, c.descIt, c.descEs, c.descAr); }

export async function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    Object.keys(CATEGORIES).map((category) => ({ locale, category })),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; category: string }> }): Promise<Metadata> {
  const { locale, category } = await params;
  const c = CATEGORIES[category];
  if (!c || !isLocale(locale)) return {};
  const l = locale as Locale;
  return buildMetadata({
    locale: l,
    path: `/${category}`,
    title: `${catTitle(l, c)} | CH Tours Marrakech`,
    description: catDesc(l, c),
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<{ duration?: string; maxPrice?: string }>;
}) {
  const { locale, category } = await params;
  if (!isLocale(locale) || !CATEGORIES[category]) notFound();
  const l = locale as Locale;
  const c = CATEGORIES[category];
  const query = await searchParams;
  const t0 = t(l);
  const all = (await loadTours()).filter((x) => x.type === c.type);
  const duration = query.duration ? Number(query.duration) : null;
  const maxPrice = query.maxPrice ? Number(query.maxPrice) : null;
  const filtered = all.filter((x) =>
    (!duration || x.durationDays <= duration) &&
    (!maxPrice || (x.minPrice !== null && x.minPrice <= maxPrice)),
  );
  const faqs = SITE_FAQS.slice(0, 3).map((f) => ({
    q: l === "fr" ? f.qFr : l === "en" ? f.qEn : l === "it" ? f.qIt : l === "es" ? f.qEs : f.qAr,
    a: l === "fr" ? f.aFr : l === "en" ? f.aEn : l === "it" ? f.aIt : l === "es" ? f.aEs : f.aAr,
  }));
  const base = listingPath(l, c.type);

  return (
    <>
      <ZelligeBand size="sm" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd([
        { name: t0.home, url: `${"https://chtoursmarrakech.com"}/${l}` },
        { name: catTitle(l, c), url: `https://chtoursmarrakech.com${base}` },
      ])) }} />
      {faqJsonLd(faqs) && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />}
      <div className="relative overflow-hidden border-b border-sand-dark">
        <div aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 h-64 w-64 rounded-full border border-terracotta/10" />
        <div className="container-page relative py-10">
          <nav aria-label="Breadcrumb" className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
            <Link href={`/${l}`} className="hover:text-terracotta">{t0.home}</Link>
            <StarMark className="h-2.5 w-2.5 text-saffron" />
            <span className="text-terracotta">{catTitle(l, c)}</span>
          </nav>
          <h1 className="section-title text-4xl sm:text-5xl">{catTitle(l, c)}</h1>
          <p className="mt-5 max-w-2xl text-muted">{catDesc(l, c)}</p>
        </div>
      </div>

      <section className="container-page py-10">
        <form method="get" action={base} className="card mb-8 flex flex-wrap items-end gap-4 p-5">
          <div>
            <label htmlFor="f-duration" className="block text-sm font-semibold text-indigo-deep">{t0.filterDuration}</label>
            <select id="f-duration" name="duration" defaultValue={query.duration || ""} className="mt-1 min-h-11 rounded-lg border border-sand-dark bg-white px-3">
              <option value="">{t0.all}</option>
              <option value="1">{{ fr: "1 jour", en: "1 day", it: "1 giorno", es: "1 día", ar: "يوم واحد" }[l]}</option>
              <option value="2">{{ fr: "2 jours ou moins", en: "2 days or less", it: "2 giorni o meno", es: "2 días o menos", ar: "يومان أو أقل" }[l]}</option>
              <option value="3">{{ fr: "3 jours ou moins", en: "3 days or less", it: "3 giorni o meno", es: "3 días o menos", ar: "3 أيام أو أقل" }[l]}</option>
              <option value="4">{{ fr: "4 jours ou moins", en: "4 days or less", it: "4 giorni o meno", es: "4 días o menos", ar: "4 أيام أو أقل" }[l]}</option>
            </select>
          </div>
          <div>
            <label htmlFor="f-price" className="block text-sm font-semibold text-indigo-deep">{t0.filterPrice} (€)</label>
            <select id="f-price" name="maxPrice" defaultValue={query.maxPrice || ""} className="mt-1 min-h-11 rounded-lg border border-sand-dark bg-white px-3">
              <option value="">{t0.all}</option>
              <option value="50">≤ 50 €</option>
              <option value="100">≤ 100 €</option>
              <option value="200">≤ 200 €</option>
              <option value="400">≤ 400 €</option>
            </select>
          </div>
          <button type="submit" className="btn-primary min-h-11 px-5 py-2 text-sm"><StarMark className="h-3 w-3 text-saffron" />{{ fr: "Filtrer", en: "Filter", it: "Filtra", es: "Filtrar", ar: "تصفية" }[l]}</button>
          <Link href={base} className="text-sm font-semibold text-terracotta underline underline-offset-4">{t0.resetFilters}</Link>
        </form>

        {filtered.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tour, i) => <TourCard key={tour.slug} tour={tour} locale={l} priority={i === 0} />)}
          </div>
        ) : (
          <div role="status" className="card p-10 text-center">
            <p className="text-lg font-semibold">{t0.noResults}</p>
            <Link href={base} className="btn-primary mt-4">{t0.resetFilters}</Link>
          </div>
        )}
      </section>
    </>
  );
}
