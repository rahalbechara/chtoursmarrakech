import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { bookingSchema, isValidFutureDate } from "@/lib/validation";
import { sendBookingNotification } from "@/lib/mail";
import { getSiteSettings, settingsWhatsappUrl } from "@/lib/settings";
import { getTourBySlug } from "@/lib/data";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((x) => now - x < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Trop de demandes. Veuillez réessayer plus tard / Too many requests." }, { status: 429 });
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: "Veuillez vérifier les champs du formulaire / Please check the form fields." }, { status: 400 });
  }
  const data = parsed.data;
  const settings = await getSiteSettings();

  // Anti-spam: honeypot + minimum human completion time
  if (data.website || (data.elapsedMs > 0 && data.elapsedMs < 1200)) {
    return NextResponse.json({ whatsappUrl: settingsWhatsappUrl(settings) }, { status: 200 });
  }
  if (!isValidFutureDate(data.travelDate)) {
    return NextResponse.json({ error: "Date invalide / Invalid date" }, { status: 400 });
  }

  const tour = data.tourSlug ? getTourBySlug(data.tourSlug) : undefined;
  const tourName = tour ? tour.translations[data.locale].name : "";

  let saved = false;
  if (process.env.DATABASE_URL) {
    try {
      const prisma = new PrismaClient();
      await prisma.bookingRequest.create({
        data: {
          tourId: tour ? (await prisma.tour.findUnique({ where: { slug: tour.slug } }))?.id ?? null : null,
          locale: data.locale,
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          travelDate: data.travelDate ? new Date(`${data.travelDate}T00:00:00Z`) : null,
          travellers: data.travellers,
          pickupPoint: data.pickupPoint,
          message: data.message || null,
          consentAt: new Date(),
        },
      });
      await prisma.$disconnect();
      saved = true;
    } catch (error) {
      console.error("Failed to persist booking request", error);
    }
  }

  try {
    await sendBookingNotification({
      name: data.name,
      email: data.email,
      phone: data.phone,
      tourName,
      travelDate: data.travelDate,
      travellers: data.travellers,
      pickupPoint: data.pickupPoint,
      message: data.message,
      locale: data.locale,
    });
  } catch (error) {
    console.error("Failed to send booking notification", error);
    if (!saved) {
      return NextResponse.json({ error: settings.email }, { status: 503 });
    }
  }

  const label = { fr: "un trajet / une excursion", en: "a tour or transfer", it: "un tour o un transfer", es: "un circuito o un traslado", ar: "رحلة أو خدمة نقل" }[data.locale];
  const dateLabel = { fr: "à confirmer", en: "to confirm", it: "da confermare", es: "por confirmar", ar: "يُؤكد لاحقاً" }[data.locale];
  const hello = { fr: "Bonjour", en: "Hello", it: "Buongiorno", es: "Hola", ar: "مرحباً" }[data.locale];
  const requestWord = {
    fr: "demande de réservation de", en: "booking request from", it: "richiesta di prenotazione di", es: "solicitud de reserva de", ar: "طلب حجز من",
  }[data.locale];
  const trav = { fr: "voyageur(s)", en: "traveller(s)", it: "viaggiatore/i", es: "viajero(s)", ar: "مسافر" }[data.locale];
  const dateWord = { fr: "date", en: "date", it: "data", es: "fecha", ar: "التاريخ" }[data.locale];
  const pickupWord = { fr: "prise en charge", en: "pick-up", it: "ritiro", es: "recogida", ar: "نقطة الاستلام" }[data.locale];
  const text = `${hello} ${settings.brand}, ${requestWord} ${data.name} pour ${tourName || label} (${data.travellers} ${trav}, ${dateWord}: ${data.travelDate || dateLabel}, ${pickupWord}: ${data.pickupPoint}).`;

  return NextResponse.json({ ok: true, whatsappUrl: settingsWhatsappUrl(settings, text) });
}
