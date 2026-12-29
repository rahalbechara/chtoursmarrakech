import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadTours } from "@/lib/data";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { addressLabel, SITE, t, whatsappBookingText, whatsappUrl } from "@/lib/site";
import { BookingForm } from "@/components/BookingForm";
import { isLocale, LOCALES, type Locale } from "@/content/types";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const meta = {
    fr: { title: "Contact & réservation | CH Tours Marrakech", description: "Réservez votre transfert, excursion ou circuit avec CH Tours Marrakech. WhatsApp +212 641295041, email contact@chtoursmarrakech.com." },
    en: { title: "Contact & Booking | CH Tours Marrakech", description: "Book your transfer, day trip or tour with CH Tours Marrakech. WhatsApp +212 641295041, email contact@chtoursmarrakech.com." },
    it: { title: "Contatto e prenotazione | CH Tours Marrakech", description: "Prenota il tuo transfer, escursione o tour con CH Tours Marrakech. WhatsApp +212 641295041, email contact@chtoursmarrakech.com." },
    es: { title: "Contacto y reserva | CH Tours Marrakech", description: "Reserva tu traslado, excursión o circuito con CH Tours Marrakech. WhatsApp +212 641295041, email contact@chtoursmarrakech.com." },
    ar: { title: "التواصل والحجز | CH Tours Marrakech", description: "احجز خدمة النقل أو الرحلة أو الجولة مع CH Tours Marrakech. واتساب +212 641295041، البريد الإلكتروني contact@chtoursmarrakech.com." },
  }[l];
  return buildMetadata({ locale: l, path: "/contact", title: meta.title, description: meta.description });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const t0 = t(l);
  const tours = (await loadTours()).map((x) => ({ slug: x.slug, name: x.translations[l].name }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd([
        { name: t0.home, url: `${SITE.url}/${l}` },
        { name: t0.contact, url: `${SITE.url}/${l}/contact` },
      ])) }} />
      <div className="border-b border-sand-dark bg-white">
        <div className="container-page py-10">
          <h1 className="text-3xl font-bold sm:text-4xl">{t0.contact}</h1>
          <p className="mt-3 max-w-2xl text-muted">
            {{ fr: "Envoyez-nous votre demande : nous confirmons les disponibilités et le devis avant votre voyage. Vous pouvez aussi nous contacter directement sur WhatsApp.", en: "Send us your request: we confirm availability and your quote before your trip. You can also reach us directly on WhatsApp.", it: "Inviaci la tua richiesta: confermiamo disponibilità e preventivo prima del viaggio. Puoi anche contattarci direttamente su WhatsApp.", es: "Envíanos tu solicitud: confirmamos disponibilidad y presupuesto antes del viaje. También puedes contactarnos directamente por WhatsApp.", ar: "أرسل لنا طلبك: نؤكد التوفر وعرض السعر قبل رحلتك. يمكنك أيضاً التواصل معنا مباشرة عبر واتساب." }[l]}
          </p>
        </div>
      </div>
      <section className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_300px]">
        <BookingForm locale={l} tours={tours} />
        <aside className="card h-fit p-6">
          <h2 className="text-lg font-bold">{{ fr: "Coordonnées", en: "Contact details", it: "Contatti", es: "Datos de contacto", ar: "بيانات التواصل" }[l]}</h2>
          <address className="mt-4 space-y-3 text-sm not-italic text-muted">
            <p><strong className="text-indigo-deep">{SITE.brand}</strong><br />{addressLabel(l)}</p>
            <p><a href={SITE.phoneHref} className="font-semibold text-terracotta hover:underline">{SITE.phone}</a></p>
            <p><a href={`mailto:${SITE.email}`} className="font-semibold text-terracotta hover:underline">{SITE.email}</a></p>
            <p>{{ fr: SITE.hoursFr, en: SITE.hoursEn, it: "Disponibile 24 ore su 24, 7 giorni su 7", es: "Disponible 24 horas al día, 7 días a la semana", ar: "متاح على مدار الساعة طوال أيام الأسبوع" }[l]}</p>
            <p>⭐ {SITE.verifiedRating.value}/5 · {SITE.verifiedRating.count} {t0.reviews} — <a href={SITE.tripAdvisor} target="_blank" rel="noopener noreferrer" className="underline">TripAdvisor</a></p>
          </address>
          <a href={whatsappUrl(whatsappBookingText(l))} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full">
            {t0.bookWhatsapp}
          </a>
        </aside>
      </section>
    </>
  );
}
