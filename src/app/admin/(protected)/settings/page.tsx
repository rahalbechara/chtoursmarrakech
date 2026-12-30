import Image from "next/image";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { cleanTrackingId, getSiteSettings, normalizeWhatsapp, safeUrl, TRACKING_PATTERNS, type SiteSettingsData, type TrackingKey } from "@/lib/settings";
import { saveImageUpload } from "@/lib/uploads";

export const dynamic = "force-dynamic";

const label = "block text-sm font-semibold text-indigo-deep";
const input = "mt-1 block w-full min-h-11 rounded-md border border-sand-dark bg-white px-3 text-sm";

function text(form: FormData, key: string, max = 300): string {
  return String(form.get(key) || "").trim().slice(0, max);
}

function optionalUrl(form: FormData, key: string): string | null {
  const raw = text(form, key, 500);
  if (!raw) return null;
  const clean = safeUrl(raw);
  if (!clean) throw new Error(`URL invalide pour ${key} (utilisez https:// ou un chemin /api/uploads/...)`);
  return clean;
}

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ error?: string; saved?: string }> }) {
  const settings = await getSiteSettings();
  const sp = await searchParams;

  async function saveSettings(formData: FormData) {
    "use server";
    const session = await getSession();
    if (!session) redirect("/admin/login");
    const prisma = getPrisma();
    if (!prisma) redirect("/admin/settings?error=db");

    try {
      const uploaded = await saveImageUpload(formData.get("logoFile"), "logo");
      const logoUrl = uploaded ?? optionalUrl(formData, "logoUrl");
      const whatsapp = text(formData, "whatsapp", 100);
      const data = {
        brand: text(formData, "brand", 120) || "CH Tours Marrakech",
        logoUrl,
        phone: text(formData, "phone", 60),
        whatsapp,
        email: text(formData, "email", 160),
        address: text(formData, "address", 200),
        hoursFr: text(formData, "hoursFr", 200),
        hoursEn: text(formData, "hoursEn", 200),
        hoursIt: text(formData, "hoursIt", 200) || null,
        hoursEs: text(formData, "hoursEs", 200) || null,
        hoursAr: text(formData, "hoursAr", 200) || null,
        tripAdvisor: optionalUrl(formData, "tripAdvisor"),
        instagram: optionalUrl(formData, "instagram"),
        facebook: optionalUrl(formData, "facebook"),
        tiktok: optionalUrl(formData, "tiktok"),
        youtube: optionalUrl(formData, "youtube"),
        latitude: text(formData, "latitude", 40) || null,
        longitude: text(formData, "longitude", 40) || null,
      };
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) throw new Error("Email invalide.");
      if (normalizeWhatsapp(whatsapp) === "https://wa.me/" ) throw new Error("Numéro WhatsApp invalide.");

      const tracking = {} as Record<TrackingKey, string>;
      for (const key of Object.keys(TRACKING_PATTERNS) as TrackingKey[]) {
        const raw = text(formData, key, 100);
        if (raw && !TRACKING_PATTERNS[key].test(raw)) throw new Error(`Identifiant ${key} invalide.`);
        tracking[key] = cleanTrackingId(key, raw);
      }

      await prisma.siteSettings.upsert({
        where: { id: 1 },
        update: { ...data, ...tracking },
        create: { id: 1, ...data, ...tracking },
      });
      revalidatePath("/", "layout");
    } catch (e) {
      const msg = encodeURIComponent(e instanceof Error ? e.message : "Erreur lors de l’enregistrement");
      redirect(`/admin/settings?error=${msg}`);
    }
    redirect("/admin/settings?saved=1");
  }

  const v = (key: keyof SiteSettingsData) => String(settings[key] ?? "");

  return (
    <div>
      <h1 className="text-3xl font-bold">Identité & coordonnées</h1>
      <p className="mt-2 text-muted">
        Personnalisez le logo, les réseaux sociaux et les informations de la société affichés sur le site public.
      </p>

      {sp.saved && (
        <p role="status" className="mt-4 rounded-lg bg-olive/10 p-4 text-sm text-olive">
          Enregistré. Les pages publiques sont mises à jour.
        </p>
      )}
      {sp.error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-900">
          {sp.error === "db" ? "Base de données non connectée." : sp.error}
        </p>
      )}

      <form action={saveSettings} className="mt-8 space-y-8">
        <section className="card p-6">
          <h2 className="text-xl font-bold">Logo & marque</h2>
          <div className="mt-4 flex items-center gap-5">
            <div className="flex h-20 w-32 items-center justify-center rounded border border-sand-dark bg-sand p-2">
              <Image src={settings.logoUrl} alt="Logo actuel" width={120} height={80} unoptimized className="max-h-16 w-auto object-contain" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <label htmlFor="brand" className={label}>Nom de la société</label>
                <input id="brand" name="brand" defaultValue={v("brand")} required className={input} />
              </div>
              <div>
                <label htmlFor="logoUrl" className={label}>URL du logo (optionnel)</label>
                <input id="logoUrl" name="logoUrl" defaultValue={v("logoUrl")} placeholder="/api/uploads/logo-... ou https://..." className={input} />
              </div>
              <div>
                <label htmlFor="logoFile" className={label}>Importer un logo (PNG, JPG, WebP, GIF — max 2 Mo)</label>
                <input id="logoFile" name="logoFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="mt-1 block w-full text-sm" />
              </div>
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold">Coordonnées</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className={label}>Téléphone</label>
              <input id="phone" name="phone" defaultValue={v("phone")} className={input} />
            </div>
            <div>
              <label htmlFor="whatsapp" className={label}>WhatsApp (numéro ou lien wa.me)</label>
              <input id="whatsapp" name="whatsapp" defaultValue={v("whatsapp")} className={input} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="email" className={label}>Email</label>
              <input id="email" name="email" type="email" defaultValue={v("email")} required className={input} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="address" className={label}>Adresse</label>
              <input id="address" name="address" defaultValue={v("address")} className={input} />
            </div>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {(["hoursFr", "hoursEn", "hoursIt", "hoursEs", "hoursAr"] as const).map((key) => (
              <div key={key}>
                <label htmlFor={key} className={label}>Horaires — {key.slice(5)}</label>
                <input id={key} name={key} defaultValue={v(key)} className={input} />
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="latitude" className={label}>Latitude</label>
              <input id="latitude" name="latitude" defaultValue={v("latitude")} className={input} />
            </div>
            <div>
              <label htmlFor="longitude" className={label}>Longitude</label>
              <input id="longitude" name="longitude" defaultValue={v("longitude")} className={input} />
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold">Réseaux sociaux & liens</h2>
          <p className="mt-1 text-sm text-muted">Laissez vide pour masquer un lien. Seules les URL https:// sont acceptées.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {(["tripAdvisor", "instagram", "facebook", "tiktok", "youtube"] as const).map((key) => (
              <div key={key}>
                <label htmlFor={key} className={label}>{key === "tripAdvisor" ? "Tripadvisor" : key.charAt(0).toUpperCase() + key.slice(1)}</label>
                <input id={key} name={key} type="url" defaultValue={v(key)} placeholder="https://..." className={input} />
              </div>
            ))}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold">Mesure d’audience & pixels sociaux</h2>
          <p className="mt-1 text-sm text-muted">
            Laissez vide pour désactiver. Les scripts ne se chargent qu’après acceptation du bandeau de consentement (conformité RGPD).
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {([
              ["ga4Id", "Google Analytics 4 (ex. G-XXXXXXXXXX)"],
              ["gtmId", "Google Tag Manager (ex. GTM-XXXXXXX)"],
              ["fbPixelId", "Meta / Facebook Pixel (ID numérique)"],
              ["tiktokPixelId", "TikTok Pixel (ID)"],
              ["linkedinPartnerId", "LinkedIn Insight Tag (ID partenaire)"],
              ["pinterestTagId", "Pinterest Tag (ID numérique)"],
            ] as const).map(([key, hint]) => (
              <div key={key}>
                <label htmlFor={key} className={label}>{hint}</label>
                <input id={key} name={key} defaultValue={v(key)} placeholder="" className={input} />
              </div>
            ))}
          </div>
        </section>

        <button type="submit" className="btn-primary">Enregistrer les paramètres</button>
      </form>
    </div>
  );
}
