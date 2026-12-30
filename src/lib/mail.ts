import nodemailer from "nodemailer";
import { getSiteSettings } from "./settings";

export async function sendBookingNotification(details: {
  name: string;
  email: string;
  phone: string;
  tourName: string;
  travelDate: string;
  travellers: number;
  pickupPoint: string;
  message: string;
  locale: string;
}): Promise<void> {
  const settings = await getSiteSettings();
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, BOOKING_NOTIFY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.info("SMTP not configured; booking saved without email notification.");
    return;
  }
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 465),
    secure: Number(SMTP_PORT || 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  const lines = [
    `Nouvelle demande de réservation (${details.locale})`,
    `Nom: ${details.name}`,
    `Email: ${details.email}`,
    `Téléphone: ${details.phone || "—"}`,
    `Offre: ${details.tourName || "À définir"}`,
    `Date: ${details.travelDate || "À confirmer"}`,
    `Voyageurs: ${details.travellers}`,
    `Prise en charge: ${details.pickupPoint}`,
    `Message: ${details.message || "—"}`,
  ];
  await transport.sendMail({
    from: MAIL_FROM || `${settings.brand} <${settings.email}>`,
    to: BOOKING_NOTIFY_TO || settings.email,
    replyTo: details.email,
    subject: `Réservation ${settings.brand} — ${details.name}`,
    text: lines.join("\n"),
  });
}
