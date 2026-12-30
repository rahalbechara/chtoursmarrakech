import Link from "next/link";
import { getPrisma } from "@/lib/db";
import { TOURS } from "@/content/tours.data";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const prisma = getPrisma();
  let bookingCount = 0;
  let tourCount = TOURS.length;
  let blogCount = 0;
  let dbOk = false;
  if (prisma) {
    try {
      bookingCount = await prisma.bookingRequest.count();
      tourCount = await prisma.tour.count();
      blogCount = await prisma.blogPost.count();
      dbOk = true;
    } catch {
      dbOk = false;
    }
  }

  const cards = [
    { label: "Offres dans le catalogue", value: String(tourCount), href: "/admin/tours" },
    { label: "Demandes de réservation", value: dbOk ? String(bookingCount) : "DB non configurée", href: "/admin/bookings" },
    { label: "Articles de blog", value: dbOk ? String(blogCount) : "DB non configurée", href: "/admin/blog" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Tableau de bord</h1>
      <p className="mt-2 text-muted">Gérez le contenu visible sans modifier le code. Les avis ne doivent être publiés que s’ils sont vérifiés.</p>
      {!dbOk && (
        <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          La base de données n’est pas connectée. Configurez <code>DATABASE_URL</code>, puis lancez <code>npm run db:migrate</code> et <code>npm run db:seed</code>.
          Le site public utilise actuellement le catalogue statique intégré.
        </p>
      )}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="card p-6 hover:border-terracotta">
            <p className="text-sm font-semibold text-muted">{c.label}</p>
            <p className="mt-2 text-3xl font-bold text-indigo-deep">{c.value}</p>
          </Link>
        ))}
      </div>
      <div className="card mt-8 p-6">
        <h2 className="text-xl font-bold">À compléter par le propriétaire</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
          <li>Prix manquants / base tarifaire / conditions d’annulation (dans « Offres / Prix »).</li>
          <li>Adresse complète, horaires confirmés, coordonnées GBP/TripAdvisor.</li>
          <li>Vérifier les avis avant publication (aucun avis inventé, aucun nombre non vérifié).</li>
          <li>Pages Trois Vallées et Agadir & Taghazout : contenu, prix et durée à confirmer.</li>
        </ul>
      </div>
    </div>
  );
}
