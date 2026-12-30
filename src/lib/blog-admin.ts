import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getPrisma } from "./db";
import { getSession } from "./auth";
import { LOCALES, type Locale } from "@/content/types";
import { parseKeywords } from "./blog";
import { safeUrl } from "./settings";
import { saveImageUpload } from "./uploads";

export type BlogEditorTranslation = {
  title: string;
  excerpt: string;
  body: string;
  seoTitle: string;
  seoDesc: string;
  seoKeywords: string;
};

export type BlogEditorPost = {
  id?: number;
  slug: string;
  published: boolean;
  publishedAt: string;
  author: string;
  coverImage: string;
  keywords: string;
  translations: Partial<Record<Locale, BlogEditorTranslation>>;
};

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

function text(form: FormData, key: string, max = 300): string {
  return String(form.get(key) || "").trim().slice(0, max);
}

export async function saveBlogPost(formData: FormData, editId?: number): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const prisma = getPrisma();
  if (!prisma) redirect("/admin/blog?error=db");
  let postId = editId ?? 0;

  try {
    const frTitle = text(formData, "title_fr", 191);
    if (frTitle.length < 3) throw new Error("Un titre en français est obligatoire (au moins 3 caractères).");
    const slug = slugify(text(formData, "slug", 120) || frTitle);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error("Le slug doit contenir uniquement des lettres minuscules, chiffres et tirets (ex. : guide-ourika).");

    const published = formData.get("published") === "1";
    const dateRaw = text(formData, "publishedAt", 10);
    const publishedAt = /^\d{4}-\d{2}-\d{2}$/.test(dateRaw) ? new Date(`${dateRaw}T00:00:00Z`) : new Date();
    if (Number.isNaN(publishedAt.getTime())) throw new Error("Date de publication invalide.");

    const uploaded = await saveImageUpload(formData.get("coverFile"), "blog", 3 * 1024 * 1024);
    const coverImage = uploaded || safeUrl(text(formData, "coverImage", 500)) || null;
    if (text(formData, "coverImage", 500) && !coverImage && !uploaded) {
      throw new Error("Image de couverture : utilisez une URL https:// ou un chemin /api/uploads/...");
    }

    const keywordList = parseKeywords(text(formData, "keywords", 1000)).join(", ");
    const data = {
      slug,
      published,
      publishedAt,
      author: text(formData, "author", 120) || null,
      coverImage,
      keywords: keywordList || null,
    };

    const post = editId
      ? await prisma.blogPost.update({ where: { id: editId }, data })
      : await prisma.blogPost.create({ data });
    postId = post.id;

    for (const locale of LOCALES) {
      const title = text(formData, `title_${locale}`, 191);
      const excerpt = text(formData, `excerpt_${locale}`, 1000);
      const body = String(formData.get(`body_${locale}`) || "").trim().slice(0, 30000);
      const seoTitle = text(formData, `seoTitle_${locale}`, 191);
      const seoDesc = text(formData, `seoDesc_${locale}`, 500);
      const seoKeywords = parseKeywords(text(formData, `seoKeywords_${locale}`, 1000)).join(", ");

      if (!title) {
        await prisma.blogPostTranslation.deleteMany({ where: { postId: post.id, locale } });
        continue;
      }
      if (!excerpt || !body) {
        throw new Error(`Pour « ${title} » (${locale}), le résumé et le contenu sont obligatoires.`);
      }
      const translation = { title, excerpt, body, seoTitle: seoTitle || null, seoDesc: seoDesc || null, seoKeywords: seoKeywords || null };
      await prisma.blogPostTranslation.upsert({
        where: { postId_locale: { postId: post.id, locale } },
        update: translation,
        create: { postId: post.id, locale, ...translation },
      });
    }

    revalidatePath("/", "layout");
    revalidatePath("/admin/blog");
  } catch (e) {
    const msg = encodeURIComponent(e instanceof Error ? e.message : "Erreur lors de l’enregistrement");
    redirect(`/admin/blog/${editId ?? "new"}?error=${msg}`);
  }
  redirect(`/admin/blog/${postId}?saved=1`);
}
