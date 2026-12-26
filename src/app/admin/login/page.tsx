import { redirect } from "next/navigation";
import { authenticateAdmin, createSession, getSession } from "@/lib/auth";

const attempts = new Map<string, { count: number; at: number }>();
function limited(key: string) {
  const now = Date.now();
  const row = attempts.get(key);
  if (!row || now - row.at > 15 * 60 * 1000) {
    attempts.set(key, { count: 1, at: now });
    return false;
  }
  row.count += 1;
  return row.count > 10;
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/admin");
  const sp = await searchParams;

  async function loginAction(formData: FormData) {
    "use server";
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");
    const next = String(formData.get("next") || "/admin");
    const key = email.trim().toLowerCase() || "unknown";
    if (limited(key)) redirect("/admin/login?error=rate");
    const ok = await authenticateAdmin(email, password);
    if (!ok) redirect("/admin/login?error=1");
    await createSession(email.trim().toLowerCase());
    redirect(next.startsWith("/admin") ? next : "/admin");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
      <div className="card w-full p-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">CH Tours Marrakech</p>
        <h1 className="mt-2 text-3xl font-bold">Administration</h1>
        <p className="mt-2 text-sm text-muted">Connectez-vous pour gérer les offres, prix, FAQ et réservations.</p>
        {sp.error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-900">
            {sp.error === "rate" ? "Trop de tentatives. Réessayez dans quelques minutes." : "Email ou mot de passe incorrect."}
          </p>
        )}
        <form action={loginAction} className="mt-6 space-y-4">
          <input type="hidden" name="next" value={sp.next || "/admin"} />
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-indigo-deep">Email</label>
            <input id="email" name="email" type="email" required autoComplete="username" className="mt-1 block min-h-11 w-full rounded-lg border border-sand-dark px-3" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-indigo-deep">Mot de passe</label>
            <input id="password" name="password" type="password" required autoComplete="current-password" className="mt-1 block min-h-11 w-full rounded-lg border border-sand-dark px-3" />
          </div>
          <button type="submit" className="btn-primary w-full">Se connecter</button>
        </form>
        <p className="mt-4 text-xs text-muted">Accès réservé au propriétaire. Configurez <code>ADMIN_EMAIL</code> et <code>ADMIN_PASSWORD_HASH</code> (ou un AdminUser en base).</p>
      </div>
    </main>
  );
}
