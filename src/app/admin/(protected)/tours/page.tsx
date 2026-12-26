import Link from "next/link";
import { getPrisma } from "@/lib/db";
import { TOURS } from "@/content/tours.data";

export default async function AdminToursPage() {
  const prisma = getPrisma();
  let rows = TOURS.map((t) => ({
    id: null as number | null,
    slug: t.slug,
    name: t.translations.fr.name,
    type: t.type as string,
    minPrice: t.minPrice,
    priceBasis: t.priceBasis as string | null,
    source: "statique",
  }));

  if (prisma) {
    try {
      const db = await prisma.tour.findMany({ include: { translations: { where: { locale: "fr" } } }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
      if (db.length) {
        rows = db.map((t) => ({
          id: t.id,
          slug: t.slug,
          name: t.translations[0]?.name ?? t.slug,
          type: t.type,
          minPrice: t.minPrice ? Number(t.minPrice) : null,
          priceBasis: t.priceBasis,
          source: "base de données",
        }));
      }
    } catch {
      // keep static fallback
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Offres / Prix</h1>
          <p className="mt-2 text-sm text-muted">Modifiez les prix, la base tarifaire et les informations visibles. Les changements en base s’affichent sur le site public après enregistrement.</p>
        </div>
      </div>
      <div className="mt-6 overflow-x-auto rounded-xl border border-sand-dark bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-sand text-indigo-deep">
            <tr>
              <th className="px-3 py-3">Offre</th>
              <th className="px-3 py-3">Type</th>
              <th className="px-3 py-3">Prix</th>
              <th className="px-3 py-3">Base</th>
              <th className="px-3 py-3">Source</th>
              <th className="px-3 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.slug} className="border-t border-sand-dark">
                <td className="px-3 py-3 font-medium">{r.name}<div className="text-xs text-muted">{r.slug}</div></td>
                <td className="px-3 py-3">{r.type}</td>
                <td className="px-3 py-3">{r.minPrice === null ? <span className="text-amber-800">Sur devis / TODO</span> : `€${r.minPrice}`}</td>
                <td className="px-3 py-3">{r.priceBasis ?? "—"}</td>
                <td className="px-3 py-3">{r.source}</td>
                <td className="px-3 py-3">
                  {r.id ? <Link href={`/admin/tours/${r.id}`} className="font-semibold text-terracotta underline">Modifier</Link> : <span className="text-muted">Seeder la DB</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
