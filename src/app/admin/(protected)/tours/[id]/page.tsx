import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export default async function AdminTourEditPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const { id } = await params;
  const tourId = Number(id);
  const prisma = getPrisma();
  if (!prisma || !Number.isFinite(tourId)) notFound();

  const tour = await prisma.tour.findUnique({
    where: { id: tourId },
    include: { translations: true },
  });
  if (!tour) notFound();
  const fr = tour.translations.find((x) => x.locale === "fr");
  const en = tour.translations.find((x) => x.locale === "en");

  async function saveAction(formData: FormData) {
    "use server";
    const prisma = getPrisma();
    if (!prisma) return;
    const id = Number(formData.get("id"));
    const minPriceRaw = String(formData.get("minPrice") || "").trim();
    const minPrice = minPriceRaw === "" ? null : Number(minPriceRaw);
    const priceBasis = (String(formData.get("priceBasis") || "") || null) as "PER_PERSON" | "PER_GROUP" | "ON_REQUEST" | null;
    const durationDays = Number(formData.get("durationDays") || 1);
    await prisma.tour.update({
      where: { id },
      data: {
        minPrice: Number.isFinite(minPrice as number) ? minPrice : null,
        priceBasis,
        durationDays: Number.isFinite(durationDays) ? durationDays : 1,
        departurePoint: String(formData.get("departurePointFr") || "") || null,
        cancellationTerms: String(formData.get("cancellationTermsFr") || "") || null,
      },
    });
    for (const locale of ["fr", "en"] as const) {
      const name = String(formData.get(`name_${locale}`) || "").trim();
      const summary = String(formData.get(`summary_${locale}`) || "").trim();
      const description = String(formData.get(`description_${locale}`) || "").trim();
      const seoTitle = String(formData.get(`seoTitle_${locale}`) || "").trim();
      const seoDesc = String(formData.get(`seoDesc_${locale}`) || "").trim();
      const inclusions = String(formData.get(`inclusions_${locale}`) || "").split("\n").map((s) => s.trim()).filter(Boolean);
      const exclusions = String(formData.get(`exclusions_${locale}`) || "").split("\n").map((s) => s.trim()).filter(Boolean);
      await prisma.tourTranslation.upsert({
        where: { tourId_locale: { tourId: id, locale } },
        update: { name, summary, description, seoTitle, seoDesc, inclusions, exclusions },
        create: { tourId: id, locale, name, summary, description, seoTitle, seoDesc, inclusions, exclusions },
      });
    }
    revalidatePath("/fr");
    revalidatePath("/en");
    revalidatePath("/admin/tours");
    redirect(`/admin/tours/${id}?saved=1`);
  }

  const input = "mt-1 block w-full rounded-lg border border-sand-dark bg-white px-3 py-2 text-sm min-h-11";
  const label = "block text-sm font-semibold text-indigo-deep";
  const area = "mt-1 block w-full rounded-lg border border-sand-dark bg-white px-3 py-2 text-sm";

  return (
    <div>
      <div className="mb-6 flex items-center gap-3 text-sm text-muted">
        <Link href="/admin/tours" className="underline hover:text-terracotta">← Offres</Link>
        <span>/</span>
        <span>{tour.slug}</span>
      </div>
      <h1 className="text-3xl font-bold">Modifier l’offre</h1>
      <p className="mt-2 text-sm text-muted">Les champs FR/EN sont affichés sur le site public. Un champ vide = à compléter (TODO).</p>

      <form action={saveAction} className="mt-6 space-y-8">
        <input type="hidden" name="id" value={tour.id} />
        <section className="card p-6">
          <h2 className="text-xl font-bold">Prix & logistique</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="minPrice" className={label}>Prix minimum (EUR)</label>
              <input id="minPrice" name="minPrice" type="number" step="0.01" min="0" defaultValue={tour.minPrice?.toString() ?? ""} className={input} />
            </div>
            <div>
              <label htmlFor="priceBasis" className={label}>Base tarifaire</label>
              <select id="priceBasis" name="priceBasis" defaultValue={tour.priceBasis ?? ""} className={input}>
                <option value="">(non défini)</option>
                <option value="PER_PERSON">Par personne</option>
                <option value="PER_GROUP">Par groupe / véhicule</option>
                <option value="ON_REQUEST">Sur devis</option>
              </select>
            </div>
            <div>
              <label htmlFor="durationDays" className={label}>Durée (jours)</label>
              <input id="durationDays" name="durationDays" type="number" min="1" defaultValue={tour.durationDays ?? 1} className={input} />
            </div>
            <div>
              <label htmlFor="departurePointFr" className={label}>Point de départ (FR)</label>
              <input id="departurePointFr" name="departurePointFr" defaultValue={tour.departurePoint ?? ""} className={input} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="cancellationTermsFr" className={label}>Paiement / conditions (FR)</label>
              <textarea id="cancellationTermsFr" name="cancellationTermsFr" rows={2} defaultValue={tour.cancellationTerms ?? ""} className={area} />
            </div>
          </div>
        </section>

        {(["fr", "en"] as const).map((locale) => {
          const tr = locale === "fr" ? fr : en;
          return (
            <section key={locale} className="card p-6">
              <h2 className="text-xl font-bold">{locale === "fr" ? "Contenu français" : "English content"}</h2>
              <div className="mt-4 grid gap-4">
                <div>
                  <label htmlFor={`name_${locale}`} className={label}>Nom</label>
                  <input id={`name_${locale}`} name={`name_${locale}`} defaultValue={tr?.name ?? ""} className={input} />
                </div>
                <div>
                  <label htmlFor={`summary_${locale}`} className={label}>Résumé</label>
                  <textarea id={`summary_${locale}`} name={`summary_${locale}`} rows={2} defaultValue={tr?.summary ?? ""} className={area} />
                </div>
                <div>
                  <label htmlFor={`description_${locale}`} className={label}>Description (paragraphes séparés par une ligne vide)</label>
                  <textarea id={`description_${locale}`} name={`description_${locale}`} rows={8} defaultValue={tr?.description ?? ""} className={area} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`inclusions_${locale}`} className={label}>Inclus (une ligne par élément)</label>
                    <textarea id={`inclusions_${locale}`} name={`inclusions_${locale}`} rows={5} defaultValue={Array.isArray(tr?.inclusions) ? (tr?.inclusions as string[]).join("\n") : ""} className={area} />
                  </div>
                  <div>
                    <label htmlFor={`exclusions_${locale}`} className={label}>Non inclus (une ligne par élément)</label>
                    <textarea id={`exclusions_${locale}`} name={`exclusions_${locale}`} rows={5} defaultValue={Array.isArray(tr?.exclusions) ? (tr?.exclusions as string[]).join("\n") : ""} className={area} />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`seoTitle_${locale}`} className={label}>SEO title</label>
                    <input id={`seoTitle_${locale}`} name={`seoTitle_${locale}`} defaultValue={tr?.seoTitle ?? ""} className={input} />
                  </div>
                  <div>
                    <label htmlFor={`seoDesc_${locale}`} className={label}>Meta description</label>
                    <input id={`seoDesc_${locale}`} name={`seoDesc_${locale}`} defaultValue={tr?.seoDesc ?? ""} className={input} />
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        <div className="flex gap-3">
          <button type="submit" className="btn-primary">Enregistrer</button>
          <Link href="/admin/tours" className="btn-secondary">Annuler</Link>
        </div>
      </form>
    </div>
  );
}
