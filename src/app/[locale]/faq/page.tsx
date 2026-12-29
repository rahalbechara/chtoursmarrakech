import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_FAQS } from "@/lib/data";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { SITE, t } from "@/lib/site";
import { isLocale, LOCALES, type Locale } from "@/content/types";
import { StarMark, ZelligeBand } from "@/components/Motifs";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const meta = {
    fr: { title: "Questions fréquentes | CH Tours Marrakech", description: "Réservation, disponibilité 24h/24, tarifs et conditions avec CH Tours Marrakech à Marrakech." },
    en: { title: "Frequently Asked Questions | CH Tours Marrakech", description: "Booking, 24/7 availability, pricing and terms with CH Tours Marrakech." },
    it: { title: "Domande frequenti | CH Tours Marrakech", description: "Prenotazione, disponibilità 24/7, prezzi e condizioni con CH Tours Marrakech." },
    es: { title: "Preguntas frecuentes | CH Tours Marrakech", description: "Reserva, disponibilidad 24/7, precios y condiciones con CH Tours Marrakech." },
    ar: { title: "الأسئلة الشائعة | CH Tours Marrakech", description: "الحجز، التوفر على مدار الساعة، الأسعار والشروط مع CH Tours Marrakech في مراكش." },
  }[l];
  return buildMetadata({ locale: l, path: "/faq", title: meta.title, description: meta.description });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const t0 = t(l);
  const faqs = SITE_FAQS.map((f) => ({
    q: l === "fr" ? f.qFr : l === "en" ? f.qEn : l === "it" ? f.qIt : l === "es" ? f.qEs : f.qAr,
    a: l === "fr" ? f.aFr : l === "en" ? f.aEn : l === "it" ? f.aIt : l === "es" ? f.aEs : f.aAr,
  }));
  return (
    <>
      <ZelligeBand size="sm" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd([
        { name: t0.home, url: `${SITE.url}/${l}` },
        { name: t0.faq, url: `${SITE.url}/${l}/faq` },
      ])) }} />
      <div className="border-b border-sand-dark">
        <div className="container-page py-10">
          <nav aria-label="Breadcrumb" className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
            <Link href={`/${l}`} className="hover:text-terracotta">{t0.home}</Link>
            <StarMark className="h-2.5 w-2.5 text-saffron" />
            <span className="text-terracotta">{t0.faq}</span>
          </nav>
          <h1 className="section-title text-4xl sm:text-5xl">{t0.faq}</h1>
        </div>
      </div>
      <section className="container-page max-w-4xl py-10">
        <div className="divide-y divide-sand-dark border-y border-sand-dark">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-indigo-deep marker:hidden">
                {f.q}
                <span aria-hidden="true" className="shrink-0 font-body text-xl font-normal text-terracotta transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-3xl text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          {{ fr: "Autre question ?", en: "Another question?", it: "Un'altra domanda?", es: "¿Otra pregunta?", ar: "سؤال آخر؟" }[l]}{" "}
          <Link href={`/${l}/contact`} className="font-semibold text-terracotta underline underline-offset-4">{t0.contact}</Link>
        </p>
      </section>
    </>
  );
}
