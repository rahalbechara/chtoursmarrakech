import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_FAQS } from "@/lib/data";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { SITE, t } from "@/lib/site";
import type { Locale } from "@/content/types";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = (locale === "en" ? "en" : "fr") as Locale;
  return buildMetadata({
    locale: l, path: "/faq",
    title: l === "fr" ? "Questions fréquentes | CH Tours Marrakech" : "Frequently Asked Questions | CH Tours Marrakech",
    description: l === "fr"
      ? "Réservation, disponibilité 24h/24, tarifs et conditions avec CH Tours Marrakech à Marrakech."
      : "Booking, 24/7 availability, pricing and terms with CH Tours Marrakech.",
  });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") notFound();
  const l = locale as Locale;
  const t0 = t(l);
  const faqs = SITE_FAQS.map((f) => ({ q: l === "fr" ? f.qFr : f.qEn, a: l === "fr" ? f.aFr : f.aEn }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd([
        { name: t0.home, url: `${SITE.url}/${l}` },
        { name: t0.faq, url: `${SITE.url}/${l}/faq` },
      ])) }} />
      <div className="border-b border-sand-dark bg-white">
        <div className="container-page py-10">
          <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted"><Link href={`/${l}`} className="hover:underline">{t0.home}</Link> / {t0.faq}</nav>
          <h1 className="text-3xl font-bold sm:text-4xl">{t0.faq}</h1>
        </div>
      </div>
      <section className="container-page max-w-4xl py-10">
        <div className="divide-y divide-sand-dark rounded-xl border border-sand-dark bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="p-6">
              <summary className="cursor-pointer text-lg font-semibold text-indigo-deep">{f.q}</summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          {l === "fr" ? "Autre question ?" : "Another question?"}{" "}
          <Link href={`/${l}/contact`} className="font-semibold text-terracotta underline underline-offset-4">{t0.contact}</Link>
        </p>
      </section>
    </>
  );
}
