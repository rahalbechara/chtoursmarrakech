import { notFound, redirect } from "next/navigation";
import { getPrisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { saveBlogPost, type BlogEditorPost } from "@/lib/blog-admin";
import { BlogEditor } from "@/components/admin/BlogEditor";

export const dynamic = "force-dynamic";

export default async function AdminEditBlogPage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  if (!(await getSession())) redirect("/admin/login");
  const { id } = await params;
  const sp = await searchParams;
  const postId = Number(id);
  const prisma = getPrisma();
  if (!prisma || !Number.isFinite(postId)) notFound();

  const row = await prisma.blogPost.findUnique({ where: { id: postId }, include: { translations: true } });
  if (!row) notFound();

  const post: BlogEditorPost = {
    id: row.id,
    slug: row.slug,
    published: row.published,
    publishedAt: row.publishedAt.toISOString().slice(0, 10),
    author: row.author || "",
    coverImage: row.coverImage || "",
    keywords: row.keywords || "",
    translations: Object.fromEntries(row.translations.map((tr) => [tr.locale, {
      title: tr.title,
      excerpt: tr.excerpt,
      body: tr.body,
      seoTitle: tr.seoTitle || "",
      seoDesc: tr.seoDesc || "",
      seoKeywords: tr.seoKeywords || "",
    }])) as BlogEditorPost["translations"],
  };

  async function updateAction(formData: FormData) {
    "use server";
    await saveBlogPost(formData, postId);
  }

  return <BlogEditor action={updateAction} post={post} error={sp.error} saved={Boolean(sp.saved)} />;
}
