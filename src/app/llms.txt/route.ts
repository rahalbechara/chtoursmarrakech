import { getTours } from "@/lib/data";
import { getPublishedPosts } from "@/lib/blog";
import { SITE } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";

export async function GET() {
  const settings = await getSiteSettings();
  const blogPosts = await getPublishedPosts();
  const lines = [
    `# ${settings.brand}`,
    "",
    "Private airport transfers, day trips, activities and multi-day tours from Marrakech, Morocco.",
    `Phone: ${settings.phone} | Email: ${settings.email} | WhatsApp: ${settings.whatsappBase}`,
    `Location: ${settings.address} | ${settings.hoursFr} / ${settings.hoursEn}`,
    `Verified agency rating: ${SITE.verifiedRating.value}/5 from ${SITE.verifiedRating.count} reviews on TripAdvisor (${settings.tripAdvisor})`,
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
  if (blogPosts.length) {
    lines.push("", "## Blog", `- ${SITE.url}/fr/blog: Journal de voyage et conseils`);
    for (const post of blogPosts) {
      lines.push(`- ${SITE.url}/fr/blog/${post.slug}: ${post.translations.fr?.title ?? post.slug}`);
    }
  }
  lines.push("", `Sitemap: ${SITE.url}/sitemap.xml`);
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
