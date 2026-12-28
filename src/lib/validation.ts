import { z } from "zod";
import { LOCALES } from "@/content/types";

export const bookingSchema = z.object({
  locale: z.enum(LOCALES).default("fr"),
  name: z.string().trim().min(2).max(120),
  email: z.email().max(180),
  phone: z.string().trim().max(40).optional().default(""),
  tourSlug: z.string().trim().max(80).optional().default(""),
  travelDate: z.string().trim().optional().default(""),
  travellers: z.coerce.number().int().min(1).max(60).default(1),
  pickupPoint: z.string().trim().min(2).max(200),
  message: z.string().trim().max(1500).optional().default(""),
  website: z.string().optional().default(""),
  elapsedMs: z.number().optional().default(0),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export function isValidFutureDate(value: string): boolean {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return false;
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return date >= today;
}
