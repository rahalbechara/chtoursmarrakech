"use client";

import { useEffect, useRef, useState } from "react";
import { t, whatsappUrl } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/content/types";

export function BookingForm({ locale, tours }: { locale: Locale; tours: Array<{ slug: string; name: string }> }) {
  const t0 = t(locale);
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [waLink, setWaLink] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      locale,
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      tourSlug: String(data.get("tourSlug") || ""),
      travelDate: String(data.get("travelDate") || ""),
      travellers: Number(data.get("travellers") || 1),
      pickupPoint: String(data.get("pickupPoint") || ""),
      message: String(data.get("message") || ""),
      website: String(data.get("website") || ""),
      elapsedMs: Date.now() - mountedAt.current,
    };
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || t0.error);
      setStatus("sent");
      trackEvent("booking_submit", { locale, status: "success", tourSlug: payload.tourSlug || undefined });
      setWaLink(body.whatsappUrl || "");
      setMessage(locale === "fr"
        ? "Votre demande a bien été enregistrée. Nous vous répondrons rapidement ; vous pouvez aussi nous écrire sur WhatsApp."
        : "Your request has been received. We will reply shortly; you can also message us on WhatsApp.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : t0.error);
    }
  }

  const field = "mt-1 block w-full rounded-lg border border-sand-dark bg-white px-3 py-2.5 text-ink min-h-11";
  const label = "block text-sm font-semibold text-indigo-deep";

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className={label}>{locale === "fr" ? "Nom complet *" : "Full name *"}</label>
          <input id="bk-name" name="name" type="text" autoComplete="name" required maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor="bk-email" className={label}>Email *</label>
          <input id="bk-email" name="email" type="email" autoComplete="email" required maxLength={180} className={field} />
        </div>
        <div>
          <label htmlFor="bk-phone" className={label}>{locale === "fr" ? "Téléphone / WhatsApp" : "Phone / WhatsApp"}</label>
          <input id="bk-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={field} />
        </div>
        <div>
          <label htmlFor="bk-tour" className={label}>{locale === "fr" ? "Excursion ou circuit" : "Tour or transfer"}</label>
          <select id="bk-tour" name="tourSlug" className={field}>
            <option value="">{locale === "fr" ? "À définir / sur devis" : "To be defined / on request"}</option>
            {tours.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="bk-date" className={label}>{locale === "fr" ? "Date souhaitée" : "Preferred date"}</label>
          <input id="bk-date" name="travelDate" type="date" className={field} />
        </div>
        <div>
          <label htmlFor="bk-travellers" className={label}>{locale === "fr" ? "Nombre de voyageurs" : "Number of travellers"}</label>
          <input id="bk-travellers" name="travellers" type="number" min={1} max={60} defaultValue={2} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="bk-pickup" className={label}>{locale === "fr" ? "Lieu de prise en charge *" : "Pick-up point *"}</label>
          <input id="bk-pickup" name="pickupPoint" type="text" required maxLength={200} placeholder={locale === "fr" ? "Hôtel, riad ou aéroport Marrakech Menara" : "Hotel, riad or Marrakech Menara Airport"} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="bk-message" className={label}>{locale === "fr" ? "Message complémentaire" : "Additional message"}</label>
          <textarea id="bk-message" name="message" rows={3} maxLength={1500} className={field} />
        </div>
      </div>

      {/* Honeypot: hidden from real users, used to reject bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="bk-website">Website</label>
        <input id="bk-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" required name="consent" className="mt-1 h-5 w-5 accent-[#9c4326]" />
          <span>
            {locale === "fr"
              ? "J’accepte que CH Tours Marrakech utilise mes coordonnées pour répondre à ma demande de réservation. *"
              : "I agree that CH Tours Marrakech may use my contact details to respond to my booking request. *"}
          </span>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
          {status === "sending" ? t0.loading : locale === "fr" ? "Envoyer ma demande" : "Send booking request"}
        </button>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
          WhatsApp
        </a>
      </div>

      {message && (
        <div role={status === "error" ? "alert" : "status"} className={`mt-4 rounded-lg p-4 text-sm ${status === "error" ? "bg-red-50 text-red-900" : "bg-olive/10 text-olive"}`}>
          <p>{message}</p>
          {waLink && <a href={waLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold underline underline-offset-4">{t0.bookWhatsapp} →</a>}
        </div>
      )}
    </form>
  );
}
