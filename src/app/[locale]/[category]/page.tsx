import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadTours, listingPath, SITE_FAQS } from "@/lib/data";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { t } from "@/lib/site";
import { TourCard } from "@/components/TourCard";
import type { Locale, TourType } from "@/content/types";

const CATEGORIES: Record<string, { type: TourType; fr: string; en: string; descFr: string; descEn: string }> = {
  excursions: { type: "EXCURSION", fr: "Excursions privées", en: "Private day trips", descFr: "Excursions d’une journée au départ de Marrakech, en transport privé.", descEn: "Private day trips from Marrakech in comfortable transport." },
  circuits: { type: "CIRCUIT", fr: "Circuits multi-jours", en: "Multi-day tours", descFr: "Circuits de 2 à 8 jours entre Atlas, vallées et Sahara.", descEn: "2 to 8-day tours through the Atlas, valleys and Sahara." },
  activities: { type: "ACTIVITY", fr: "Activités & expériences", en: "Activities & experiences", descFr: "Désert d’Agafay, vol en montgolfière et expériences à Marrakech.", descEn: "Agafay Desert, hot air balloon flights and Marrakech experiences." },
  transfers: { type: "TRANSFER", fr: "Transferts privés", en: "Private transfers", descFr: "Transferts aéroport Menara, navettes hôtel et golf à Marrakech.", descEn: "Menara Airport transfers, hotel shuttles and golf transfers in Marrakech." },
};

export async function generateStaticParams() {
  return (["fr", "en"] as Locale[]).flatMap((locale) =>
    Object.keys(CATEGORIES).map((category) => ({ locale, category })),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; category: string }> }): Promise<Metadata> {
  const { locale, category } = await params;
  const c = CATEGORIES[category];
  if (!c || (locale !== "fr" && locale !== "en")) return {};
  const l = locale as Locale;
  return buildMetadata({
    locale: l,
    path: `/${category}`,
    title: l === "fr" ? `${c.fr} au départ de Marrakech | CH Tours Marrakech` : `${c.en} from Marrakech | CH Tours Marrakech`,
    description: l === "fr" ? c.descFr : c.descEn,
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
  if ((locale !== "fr" && locale !== "en") || !CATEGORIES[category]) notFound();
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
  const faqs = SITE_FAQS.slice(0, 3).map((f) => ({ q: l === "fr" ? f.qFr : f.qEn, a: l === "fr" ? f.aFr : f.aEn }));
  const base = listingPath(l, c.type);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd([
        { name: t0.home, url: `${"https://chtoursmarrakech.com"}/${l}` },
        { name: l === "fr" ? c.fr : c.en, url: `https://chtoursmarrakech.com${base}` },
      ])) }} />
      {faqJsonLd(faqs) && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />}
      <div className="border-b border-sand-dark bg-white">
        <div className="container-page py-10">
          <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted">
            <Link href={`/${l}`} className="hover:underline">{t0.home}</Link> / <span>{l === "fr" ? c.fr : c.en}</span>
          </nav>
          <h1 className="text-3xl font-bold sm:text-4xl">{l === "fr" ? c.fr : c.en}</h1>
          <p className="mt-3 max-w-2xl text-muted">{l === "fr" ? c.descFr : c.descEn}</p>
        </div>
      </div>

      <section className="container-page py-10">
        <form method="get" action={base} className="card mb-8 flex flex-wrap items-end gap-4 p-5">
          <div>
            <label htmlFor="f-duration" className="block text-sm font-semibold text-indigo-deep">{t0.filterDuration}</label>
            <select id="f-duration" name="duration" defaultValue={query.duration || ""} className="mt-1 min-h-11 rounded-lg border border-sand-dark bg-white px-3">
              <option value="">{t0.all}</option>
              <option value="1">{l === "fr" ? "1 jour" : "1 day"}</option>
              <option value="2">{l === "fr" ? "2 jours ou moins" : "2 days or less"}</option>
              <option value="3">{l === "fr" ? "3 jours ou moins" : "3 days or less"}</option>
              <option value="4">{l === "fr" ? "4 jours ou moins" : "4 days or less"}</option>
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
          <button type="submit" className="btn-primary min-h-11 px-5 py-2 text-sm">{l === "fr" ? "Filtrer" : "Filter"}</button>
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
