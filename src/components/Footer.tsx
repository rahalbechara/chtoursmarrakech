import Link from "next/link";
import { addressLabel, SITE, t, whatsappBookingText, whatsappUrl } from "@/lib/site";
import { StarMark, ZelligeBand } from "@/components/Motifs";
import { TripAdvisorLogo, WhatsAppIcon } from "@/components/BrandIcons";
import type { Locale } from "@/content/types";

export function Footer({ locale }: { locale: Locale }) {
  const t0 = t(locale);
  return (
    <footer className="mt-16 bg-indigo-deep text-sand" id="contact">
      <ZelligeBand tone="dark" />
      <div className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -start-20 h-80 w-80 rounded-t-full border border-white/10" />
        <div className="container-page relative grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-saffron">
            <StarMark className="h-3 w-3" />Marrakech · 24/7
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white">{SITE.brand}</h2>
          <p className="mt-3 max-w-md text-sm text-sand/85">
            {{ fr: "Transfert privé de l’aéroport, excursions, activités et circuits sur mesure au départ de Marrakech, à travers le Maroc.", en: "Private airport transfers, day trips, activities and tailor-made tours from Marrakech across Morocco.", it: "Transfer privato dall'aeroporto, escursioni, attività e tour su misura da Marrakech in tutto il Marocco.", es: "Traslados privados desde el aeropuerto, excursiones, actividades y circuitos a medida desde Marrakech por todo Marruecos.", ar: "نقل خاص من المطار، رحلات يومية، أنشطة وجولات مخصصة من مراكش إلى أنحاء المغرب." }[locale]}
          </p>
          <a href={SITE.tripAdvisor} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-sm text-sm font-semibold text-white hover:text-saffron">
            <TripAdvisorLogo light className="me-1" />
            <span>
              {{ fr: "Avis vérifiés", en: "Verified reviews", it: "Recensioni verificate", es: "Reseñas verificadas", ar: "تقييمات موثّقة" }[locale]}: {SITE.verifiedRating.value}/5 ({SITE.verifiedRating.count} {t0.reviews})
            </span>
          </a>
        </div>

        <div>
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-saffron">
            <StarMark className="h-2.5 w-2.5" />{{ fr: "Découvrir", en: "Explore", it: "Scopri", es: "Descubre", ar: "استكشف" }[locale]}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href={`/${locale}/excursions`} className="hover:text-white hover:underline">{t0.excursions}</Link></li>
            <li><Link href={`/${locale}/circuits`} className="hover:text-white hover:underline">{t0.circuits}</Link></li>
            <li><Link href={`/${locale}/activities`} className="hover:text-white hover:underline">{t0.activities}</Link></li>
            <li><Link href={`/${locale}/transfers`} className="hover:text-white hover:underline">{t0.transfers}</Link></li>
            <li><Link href={`/${locale}/faq`} className="hover:text-white hover:underline">{t0.faq}</Link></li>
            <li><Link href={`/${locale}/contact`} className="hover:text-white hover:underline">{t0.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-saffron">
            <StarMark className="h-2.5 w-2.5" />{t0.contact}
          </h3>
          <address className="mt-3 space-y-2 text-sm not-italic text-sand/90">
            <p>{SITE.brand}</p>
            <p>{addressLabel(locale)}</p>
            <p><a href={SITE.phoneHref} className="hover:text-white hover:underline">{SITE.phone}</a></p>
            <p><a href={`mailto:${SITE.email}`} className="hover:text-white hover:underline">{SITE.email}</a></p>
            <p>{{ fr: SITE.hoursFr, en: SITE.hoursEn, it: "Disponibile 24 ore su 24, 7 giorni su 7", es: "Disponible 24 horas al día, 7 días a la semana", ar: "متاح على مدار الساعة طوال أيام الأسبوع" }[locale]}</p>
          </address>
          <a href={whatsappUrl(whatsappBookingText(locale))} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 text-sm">
            <WhatsAppIcon className="h-4 w-4" />{t0.bookWhatsapp}
          </a>
        </div>
      </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-4 text-xs text-sand/70">
          <p>© {new Date().getFullYear()} {SITE.brand}. {{ fr: "Tous droits réservés.", en: "All rights reserved.", it: "Tutti i diritti riservati.", es: "Todos los derechos reservados.", ar: "جميع الحقوق محفوظة." }[locale]}</p>
          <p className="inline-flex items-center gap-2"><StarMark className="h-2.5 w-2.5 text-saffron" />{addressLabel(locale)}</p>
        </div>
      </div>
      <ZelligeBand tone="dark" size="sm" />
    </footer>
  );
}
