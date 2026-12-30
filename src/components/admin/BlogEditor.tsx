import Image from "next/image";
import Link from "next/link";
import { LOCALES, type Locale } from "@/content/types";
import type { BlogEditorPost, BlogEditorTranslation } from "@/lib/blog-admin";

const label = "block text-sm font-semibold text-indigo-deep";
const input = "mt-1 block w-full min-h-11 rounded-md border border-sand-dark bg-white px-3 text-sm";
const area = "mt-1 block w-full rounded-md border border-sand-dark bg-white px-3 py-2 text-sm";

const LOCALE_NAMES: Record<string, string> = {
  fr: "Français",
  en: "English",
  it: "Italiano",
  es: "Español",
  ar: "العربية",
};

export function BlogEditor({
  action,
  post,
  error,
  saved,
}: {
  action: (formData: FormData) => Promise<void>;
  post?: BlogEditorPost;
  error?: string;
  saved?: boolean;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const v = (key: keyof BlogEditorPost) => String(post?.[key] ?? "");
  const tr = (locale: Locale, field: keyof BlogEditorTranslation) => String(post?.translations?.[locale]?.[field] ?? "");

  return (
    <div>
      <div className="mb-4 flex items-center gap-3 text-sm text-muted">
        <Link href="/admin/blog" className="underline hover:text-terracotta">← Articles</Link>
        {post?.id && <Link href={`/fr/blog/${post.slug}`} target="_blank" className="underline hover:text-terracotta">Voir sur le site ↗</Link>}
      </div>
      <h1 className="text-3xl font-bold">{post?.id ? "Modifier l’article" : "Nouvel article"}</h1>
      <p className="mt-2 text-sm text-muted">
        Rédigez dans une ou plusieurs langues. Le français est obligatoire pour publier ; les autres langues sont facultatives (repli sur le français si vide).
      </p>

      {saved && (
        <p role="status" className="mt-4 rounded-lg bg-olive/10 p-4 text-sm text-olive">Article enregistré. Le site public est mis à jour.</p>
      )}
      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-900">{error}</p>
      )}

      <form action={action} className="mt-6 space-y-8">
        <section className="card p-6">
          <h2 className="text-xl font-bold">Publication & SEO global</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="slug" className={label}>Slug (URL)</label>
              <input id="slug" name="slug" defaultValue={v("slug")} placeholder="guide-ourika-marrakech" className={input} />
              <p className="mt-1 text-xs text-muted">Généré depuis le titre français si laissé vide.</p>
            </div>
            <div className="flex items-end">
              <label className="flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo-deep">
                <input type="checkbox" name="published" value="1" defaultChecked={post?.published ?? false} className="h-5 w-5 accent-[#9c4326]" />
                Publier sur le site
              </label>
            </div>
            <div>
              <label htmlFor="publishedAt" className={label}>Date de publication</label>
              <input id="publishedAt" name="publishedAt" type="date" defaultValue={v("publishedAt") || today} className={input} />
            </div>
            <div>
              <label htmlFor="author" className={label}>Auteur (optionnel)</label>
              <input id="author" name="author" defaultValue={v("author")} placeholder={post?.author ? "" : "CH Tours Marrakech"} className={input} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="keywords" className={label}>Mots-clés SEO (séparés par des virgules)</label>
              <input id="keywords" name="keywords" defaultValue={v("keywords")} placeholder="Marrakech, désert d’Agafay, excursion privée" className={input} />
              <p className="mt-1 text-xs text-muted">Ajoutés aux balises meta keywords et aux données structurées BlogPosting.</p>
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold">Image de couverture</h2>
          <div className="mt-4 flex flex-wrap items-center gap-5">
            {v("coverImage") ? (
              <div className="h-24 w-36 overflow-hidden rounded border border-sand-dark bg-sand">
                <Image src={v("coverImage")} alt="Couverture actuelle" width={144} height={96} unoptimized className="h-full w-full object-cover" />
              </div>
            ) : (
              <div className="flex h-24 w-36 items-center justify-center rounded border border-dashed border-sand-dark bg-sand text-xs text-muted">Aucune image</div>
            )}
            <div className="min-w-60 flex-1 space-y-3">
              <div>
                <label htmlFor="coverImage" className={label}>URL de l’image (optionnel)</label>
                <input id="coverImage" name="coverImage" defaultValue={v("coverImage")} placeholder="/api/uploads/blog-... ou https://..." className={input} />
              </div>
              <div>
                <label htmlFor="coverFile" className={label}>Importer une image (PNG, JPG, WebP, GIF — max 3 Mo)</label>
                <input id="coverFile" name="coverFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="mt-1 block w-full text-sm" />
              </div>
            </div>
          </div>
        </section>

        {LOCALES.map((locale) => (
          <section key={locale} className="card p-6">
            <h2 className="text-xl font-bold">{LOCALE_NAMES[locale]} {locale === "fr" ? "(obligatoire)" : "(optionnel)"}</h2>
            <div className="mt-4 grid gap-4">
              <div>
                <label htmlFor={`title_${locale}`} className={label}>Titre</label>
                <input id={`title_${locale}`} name={`title_${locale}`} defaultValue={tr(locale, "title")} className={input} />
              </div>
              <div>
                <label htmlFor={`excerpt_${locale}`} className={label}>Résumé</label>
                <textarea id={`excerpt_${locale}`} name={`excerpt_${locale}`} rows={2} defaultValue={tr(locale, "excerpt")} className={area} />
              </div>
              <div>
                <label htmlFor={`body_${locale}`} className={label}>Contenu (paragraphes séparés par une ligne vide ; « ## » pour un titre, « - » pour une liste, « **texte** » pour du gras)</label>
                <textarea id={`body_${locale}`} name={`body_${locale}`} rows={10} defaultValue={tr(locale, "body")} className={area} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`seoTitle_${locale}`} className={label}>SEO title</label>
                  <input id={`seoTitle_${locale}`} name={`seoTitle_${locale}`} defaultValue={tr(locale, "seoTitle")} className={input} />
                </div>
                <div>
                  <label htmlFor={`seoDesc_${locale}`} className={label}>Meta description</label>
                  <input id={`seoDesc_${locale}`} name={`seoDesc_${locale}`} defaultValue={tr(locale, "seoDesc")} className={input} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor={`seoKeywords_${locale}`} className={label}>Mots-clés SEO spécifiques à cette langue</label>
                  <input id={`seoKeywords_${locale}`} name={`seoKeywords_${locale}`} defaultValue={tr(locale, "seoKeywords")} placeholder="séparés par des virgules" className={input} />
                </div>
              </div>
            </div>
          </section>
        ))}

        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-primary">Enregistrer l’article</button>
          <Link href="/admin/blog" className="btn-secondary">Annuler</Link>
        </div>
      </form>
    </div>
  );
}
