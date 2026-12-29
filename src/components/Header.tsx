"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE, t, whatsappBookingText, whatsappUrl } from "@/lib/site";
import type { Locale } from "@/content/types";
import { LOCALES } from "@/content/types";

export function Header({ locale }: { locale: Locale }) {
  const t0 = t(locale);
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const otherIndex = (LOCALES.indexOf(locale) + 1) % LOCALES.length;
  const other: Locale = LOCALES[otherIndex];
  const switchPath = pathname.replace(new RegExp(`^/${locale}`), `/${other}`) || `/${other}`;
  const nav = [
    { href: `/${locale}`, label: t0.home },
    { href: `/${locale}/excursions`, label: t0.excursions },
    { href: `/${locale}/circuits`, label: t0.circuits },
    { href: `/${locale}/activities`, label: t0.activities },
    { href: `/${locale}/transfers`, label: t0.transfers },
    { href: `/${locale}/faq`, label: t0.faq },
    { href: `/${locale}/contact`, label: t0.contact },
  ];

  return (
    <header className="border-b border-sand-dark bg-white">
      <a className="skip-link" href="#main">{t0.skipToContent}</a>
      <div className="container-page flex min-h-18 items-center justify-between gap-4 py-3">
        <Link href={`/${locale}`} className="flex items-center gap-3" aria-label={SITE.brand}>
          <Image src="/images/logo.webp" alt={SITE.brand} width={96} height={64} priority className="h-12 w-auto object-contain" />
          <span className="font-display text-lg font-bold leading-tight text-indigo-deep sm:text-xl">
            CH Tours<br className="sm:hidden" /> Marrakech
          </span>
        </Link>

        <nav aria-label={{ fr: "Navigation principale", en: "Main navigation", it: "Navigazione principale", es: "Navegación principal", ar: "التنقل الرئيسي" }[locale]} className="hidden items-center gap-5 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition hover:text-terracotta ${pathname === item.href ? "text-terracotta underline underline-offset-4" : "text-indigo-deep"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href={switchPath} hrefLang={other} className="rounded-md border border-sand-dark px-2.5 py-2 text-xs font-semibold uppercase text-indigo-deep hover:bg-sand" aria-label="Switch language">
            {other}
          </Link>
          <a href={whatsappUrl(whatsappBookingText(locale))} target="_blank" rel="noopener noreferrer" className="btn-primary hidden px-3 py-2 text-sm sm:inline-flex">
            {t0.bookWhatsapp}
          </a>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-nav" aria-label={{ fr: "Ouvrir le menu", en: "Open menu", it: "Apri il menu", es: "Abrir menú", ar: "فتح القائمة" }[locale]} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-sand-dark text-indigo-deep lg:hidden">
            <span aria-hidden="true" className="text-xl">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={{ fr: "Navigation mobile", en: "Mobile navigation", it: "Navigazione mobile", es: "Navegación móvil", ar: "تنقل الجوال" }[locale]} className="border-t border-sand-dark bg-white lg:hidden">
          <div className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="min-h-11 flex items-center font-medium text-indigo-deep hover:text-terracotta">
                {item.label}
              </Link>
            ))}
            <a href={whatsappUrl(whatsappBookingText(locale))} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3">
              {t0.bookWhatsapp}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
