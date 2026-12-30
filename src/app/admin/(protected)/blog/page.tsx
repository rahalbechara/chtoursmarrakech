import Link from "next/link";
import { getPrisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { LOCALES } from "@/content/types";
import { ConfirmSubmitButton } from "@/components/admin/ConfirmSubmitButton";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ error?: string; deleted?: string }> }) {
  const sp = await searchParams;
  const prisma = getPrisma();
  let rows: Array<{
    id: number;
    slug: string;
    published: boolean;
    publishedAt: Date;
    title: string;
    locales: string[];
    keywords: string | null;
  }> = [];
  let dbOk = false;

  if (prisma) {
    try {
      const db = await prisma.blogPost.findMany({
        include: { translations: { select: { locale: true, title: true } } },
        orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
      });
      dbOk = true;
      rows = db.map((p) => {
        const fr = p.translations.find((x) => x.locale === "fr") ?? p.translations[0];
        return {
          id: p.id,
          slug: p.slug,
          published: p.published,
          publishedAt: p.publishedAt,
          title: fr?.title ?? p.slug,
          locales: p.translations.map((x) => x.locale).filter((x) => LOCALES.includes(x as "fr")),
          keywords: p.keywords,
        };
      });
    } catch {
      dbOk = false;
    }
  }

  async function deleteAction(formData: FormData) {
    "use server";
    const session = await getSession();
    if (!session) redirect("/admin/login");
    const prisma = getPrisma();
    if (!prisma) redirect("/admin/blog?error=db");
    const id = Number(formData.get("id"));
    if (Number.isFinite(id)) {
      await prisma.blogPost.delete({ where: { id } });
      revalidatePath("/", "layout");
      revalidatePath("/admin/blog");
    }
    redirect("/admin/blog?deleted=1");
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Blog & SEO</h1>
          <p className="mt-2 text-sm text-muted">Rédigez des articles multilingues avec mots-clés SEO. Seuls les articles publiés apparaissent sur le site et dans le sitemap.</p>
        </div>
        <Link href="/admin/blog/new" className="btn-primary">+ Nouvel article</Link>
      </div>

      {sp.deleted && <p role="status" className="mt-4 rounded-lg bg-olive/10 p-4 text-sm text-olive">Article supprimé.</p>}
      {sp.error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-900">{sp.error === "db" ? "Base de données non connectée." : sp.error}</p>}
      {!dbOk && (
        <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          La base de données n’est pas connectée. Configurez <code>DATABASE_URL</code>, puis lancez <code>npm run db:migrate</code>.
        </p>
      )}

      {rows.length === 0 ? (
        <div className="card mt-6 p-8 text-center">
          <p className="text-muted">Aucun article pour le moment.</p>
          <Link href="/admin/blog/new" className="btn-primary mt-4">Créer le premier article</Link>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-sand-dark bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-sand text-indigo-deep">
              <tr>
                <th className="px-3 py-3">Article</th>
                <th className="px-3 py-3">Statut</th>
                <th className="px-3 py-3">Date</th>
                <th className="px-3 py-3">Langues</th>
                <th className="px-3 py-3">Mots-clés SEO</th>
                <th className="px-3 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-sand-dark">
                  <td className="px-3 py-3 font-medium">{r.title}<div className="text-xs text-muted">/fr/blog/{r.slug}</div></td>
                  <td className="px-3 py-3">
                    <span className={`rounded-sm px-2 py-0.5 text-xs font-bold ${r.published ? "bg-olive/10 text-olive" : "bg-sand text-muted"}`}>
                      {r.published ? "Publié" : "Brouillon"}
                    </span>
                  </td>
                  <td className="px-3 py-3">{r.publishedAt.toISOString().slice(0, 10)}</td>
                  <td className="px-3 py-3 uppercase text-xs">{r.locales.join(" · ") || "—"}</td>
                  <td className="max-w-60 truncate px-3 py-3 text-xs text-muted" title={r.keywords || ""}>{r.keywords || "—"}</td>
                  <td className="px-3 py-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link href={`/admin/blog/${r.id}`} className="font-semibold text-terracotta underline">Modifier</Link>
                      <Link href={`/fr/blog/${r.slug}`} target="_blank" className="underline hover:text-terracotta">Voir ↗</Link>
                      <form action={deleteAction}>
                        <input type="hidden" name="id" value={r.id} />
                        <ConfirmSubmitButton message={`Supprimer « ${r.title} » ?`} className="text-xs font-semibold text-red-800 underline">Supprimer</ConfirmSubmitButton>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
