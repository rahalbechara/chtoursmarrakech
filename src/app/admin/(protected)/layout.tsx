import Link from "next/link";

export const dynamic = "force-dynamic";
import { redirect } from "next/navigation";
import { clearSession, getSession } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settings";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const settings = await getSiteSettings();

  async function logoutAction() {
    "use server";
    await clearSession();
    redirect("/admin/login");
  }

  const nav = [
    ["Dashboard", "/admin"],
    ["Réservations", "/admin/bookings"],
    ["Offres / Prix", "/admin/tours"],
    ["Blog & SEO", "/admin/blog"],
    ["Identité & coordonnées", "/admin/settings"],
  ] as const;

  return (
    <div className="min-h-screen">
      <header className="border-b border-sand-dark bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">{settings.brand}</p>
            <p className="font-display text-xl font-bold text-indigo-deep">Administration</p>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-sm font-medium">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} className="text-indigo-deep hover:text-terracotta hover:underline">{label}</Link>
            ))}
            <form action={logoutAction}>
              <button type="submit" className="rounded-md border border-sand-dark px-3 py-2 hover:bg-sand">Se déconnecter</button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
