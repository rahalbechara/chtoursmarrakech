"use client";

import { useEffect, useRef, useState } from "react";
import { t, whatsappUrl } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/content/types";
import { WhatsAppIcon } from "@/components/BrandIcons";

export function BookingForm({ locale, tours, whatsappBase }: { locale: Locale; tours: Array<{ slug: string; name: string }>; whatsappBase?: string }) {
  const waBase = whatsappBase || whatsappUrl();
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
      setMessage({ fr: "Votre demande a bien été enregistrée. Nous vous répondrons rapidement ; vous pouvez aussi nous écrire sur WhatsApp.", en: "Your request has been received. We will reply shortly; you can also message us on WhatsApp.", it: "La tua richiesta è stata registrata. Ti risponderemo presto; puoi anche scriverci su WhatsApp.", es: "Tu solicitud se ha registrado. Te responderemos en breve; también puedes escribirnos por WhatsApp.", ar: "تم تسجيل طلبك بنجاح. سنرد عليك قريباً، ويمكنك أيضاً مراسلتنا عبر واتساب." }[locale]);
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
          <label htmlFor="bk-name" className={label}>{{ fr: "Nom complet *", en: "Full name *", it: "Nome completo *", es: "Nombre completo *", ar: "الاسم الكامل *" }[locale]}</label>
          <input id="bk-name" name="name" type="text" autoComplete="name" required maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor="bk-email" className={label}>Email *</label>
          <input id="bk-email" name="email" type="email" autoComplete="email" required maxLength={180} className={field} />
        </div>
        <div>
          <label htmlFor="bk-phone" className={label}>{{ fr: "Téléphone / WhatsApp", en: "Phone / WhatsApp", it: "Telefono / WhatsApp", es: "Teléfono / WhatsApp", ar: "الهاتف / واتساب" }[locale]}</label>
          <input id="bk-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={field} />
        </div>
        <div>
          <label htmlFor="bk-tour" className={label}>{{ fr: "Excursion ou circuit", en: "Tour or transfer", it: "Escursione o tour", es: "Excursión o circuito", ar: "رحلة أو جولة" }[locale]}</label>
          <select id="bk-tour" name="tourSlug" className={field}>
            <option value="">{{ fr: "À définir / sur devis", en: "To be defined / on request", it: "Da definire / su richiesta", es: "Por definir / a consultar", ar: "تُحدد لاحقاً / حسب الطلب" }[locale]}</option>
            {tours.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="bk-date" className={label}>{{ fr: "Date souhaitée", en: "Preferred date", it: "Data preferita", es: "Fecha preferida", ar: "التاريخ المفضل" }[locale]}</label>
          <input id="bk-date" name="travelDate" type="date" className={field} />
        </div>
        <div>
          <label htmlFor="bk-travellers" className={label}>{{ fr: "Nombre de voyageurs", en: "Number of travellers", it: "Numero di viaggiatori", es: "Número de viajeros", ar: "عدد المسافرين" }[locale]}</label>
          <input id="bk-travellers" name="travellers" type="number" min={1} max={60} defaultValue={2} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="bk-pickup" className={label}>{{ fr: "Lieu de prise en charge *", en: "Pick-up point *", it: "Punto di ritiro *", es: "Punto de recogida *", ar: "نقطة الاستلام *" }[locale]}</label>
          <input id="bk-pickup" name="pickupPoint" type="text" required maxLength={200} placeholder={{ fr: "Hôtel, riad ou aéroport Marrakech Menara", en: "Hotel, riad or Marrakech Menara Airport", it: "Hotel, riad o aeroporto Marrakech Menara", es: "Hotel, riad o aeropuerto Marrakech Menara", ar: "فندق أو رياض أو مطار مراكش المنارة" }[locale]} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="bk-message" className={label}>{{ fr: "Message complémentaire", en: "Additional message", it: "Messaggio aggiuntivo", es: "Mensaje adicional", ar: "رسالة إضافية" }[locale]}</label>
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
            {{ fr: "J’accepte que CH Tours Marrakech utilise mes coordonnées pour répondre à ma demande de réservation. *", en: "I agree that CH Tours Marrakech may use my contact details to respond to my booking request. *", it: "Acconsento che CH Tours Marrakech utilizzi i miei dati di contatto per rispondere alla mia richiesta di prenotazione. *", es: "Acepto que CH Tours Marrakech utilice mis datos de contacto para responder a mi solicitud de reserva. *", ar: "أوافق على أن تستخدم CH Tours Marrakech بيانات تواصلي للرد على طلب الحجز. *" }[locale]}
          </span>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
          {status === "sending" ? t0.loading : { fr: "Envoyer ma demande", en: "Send booking request", it: "Invia la richiesta", es: "Enviar solicitud", ar: "إرسال الطلب" }[locale]}
        </button>
        <a href={waBase} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
          <WhatsAppIcon className="h-4 w-4" />WhatsApp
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
