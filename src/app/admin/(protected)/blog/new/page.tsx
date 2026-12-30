import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { saveBlogPost } from "@/lib/blog-admin";
import { BlogEditor } from "@/components/admin/BlogEditor";

export const dynamic = "force-dynamic";

export default async function AdminNewBlogPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!(await getSession())) redirect("/admin/login");
  const sp = await searchParams;

  async function createAction(formData: FormData) {
    "use server";
    await saveBlogPost(formData);
  }

  return <BlogEditor action={createAction} error={sp.error} />;
}
