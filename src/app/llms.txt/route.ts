import { getTours } from "@/lib/data";
import { SITE } from "@/lib/site";

export async function GET() {
  const lines = [
    `# ${SITE.brand}`,
    "",
    "Private airport transfers, day trips, activities and multi-day tours from Marrakech, Morocco.",
    `Phone: ${SITE.phone} | Email: ${SITE.email} | WhatsApp: ${SITE.whatsappBase}`,
    `Location: ${SITE.address} | ${SITE.hoursFr} / ${SITE.hoursEn}`,
    `Verified agency rating: ${SITE.verifiedRating.value}/5 from ${SITE.verifiedRating.count} reviews on TripAdvisor (${SITE.tripAdvisor})`,
    "",
    "## French pages",
    `- ${SITE.url}/fr: Accueil — transferts aéroport, excursions et circuits privés depuis Marrakech`,
  ];
  for (const tour of getTours()) {
    const cat = tour.type === "EXCURSION" ? "excursions" : tour.type === "CIRCUIT" ? "circuits" : tour.type === "ACTIVITY" ? "activities" : "transfers";
    lines.push(`- ${SITE.url}/fr/${cat}/${tour.slug}: ${tour.translations.fr.name} — ${tour.translations.fr.summary.slice(0, 160)}`);
  }
  lines.push("", "## English pages", `- ${SITE.url}/en: Home — private airport transfers, day trips and tours from Marrakech`);
  for (const tour of getTours()) {
    const cat = tour.type === "EXCURSION" ? "excursions" : tour.type === "CIRCUIT" ? "circuits" : tour.type === "ACTIVITY" ? "activities" : "transfers";
    lines.push(`- ${SITE.url}/en/${cat}/${tour.slug}: ${tour.translations.en.name} — ${tour.translations.en.summary.slice(0, 160)}`);
  }
  lines.push("", `Sitemap: ${SITE.url}/sitemap.xml`);
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
