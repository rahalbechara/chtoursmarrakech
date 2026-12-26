import Link from "next/link";
import { SITE, t, whatsappBookingText, whatsappUrl } from "@/lib/site";
import type { Locale } from "@/content/types";

export function Footer({ locale }: { locale: Locale }) {
  const t0 = t(locale);
  return (
    <footer className="mt-16 border-t border-sand-dark bg-indigo-deep text-sand" id="contact">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <h2 className="font-display text-2xl font-bold text-white">{SITE.brand}</h2>
          <p className="mt-3 max-w-md text-sm text-sand/85">
            {locale === "fr"
              ? "Transfert privé de l’aéroport, excursions, activités et circuits sur mesure au départ de Marrakech, à travers le Maroc."
              : "Private airport transfers, day trips, activities and tailor-made tours from Marrakech across Morocco."}
          </p>
          <p className="mt-4 text-sm font-semibold text-white">
            {locale === "fr" ? "Avis vérifiés sur TripAdvisor" : "Verified reviews on TripAdvisor"}: {SITE.verifiedRating.value}/5 ({SITE.verifiedRating.count} {t0.reviews})
          </p>
          <a href={SITE.tripAdvisor} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-sand underline underline-offset-4 hover:text-white">
            TripAdvisor
          </a>
        </div>

        <div>
          <h3 className="text-base font-semibold text-white">{locale === "fr" ? "Découvrir" : "Explore"}</h3>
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
          <h3 className="text-base font-semibold text-white">{t0.contact}</h3>
          <address className="mt-3 space-y-2 text-sm not-italic text-sand/90">
            <p>{SITE.brand}</p>
            <p>{SITE.address}</p>
            <p><a href={SITE.phoneHref} className="hover:text-white hover:underline">{SITE.phone}</a></p>
            <p><a href={`mailto:${SITE.email}`} className="hover:text-white hover:underline">{SITE.email}</a></p>
            <p>{locale === "fr" ? SITE.hoursFr : SITE.hoursEn}</p>
          </address>
          <a href={whatsappUrl(whatsappBookingText(locale))} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 text-sm">
            {t0.bookWhatsapp}
          </a>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-4 text-xs text-sand/70">
          <p>© {new Date().getFullYear()} {SITE.brand}. {locale === "fr" ? "Tous droits réservés." : "All rights reserved."}</p>
          <p>{SITE.address}</p>
        </div>
      </div>
    </footer>
  );
}
