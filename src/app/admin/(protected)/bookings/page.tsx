import { getPrisma } from "@/lib/db";

export default async function AdminBookingsPage() {
  const prisma = getPrisma();
  if (!prisma) {
    return (
      <div>
        <h1 className="text-3xl font-bold">Réservations</h1>
        <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          Base de données non configurée. Les demandes ne peuvent pas être listées tant que <code>DATABASE_URL</code> n’est pas défini.
        </p>
      </div>
    );
  }

  let bookings: Array<{ id: number; createdAt: Date; name: string; email: string; phone: string | null; travelDate: Date | null; travellers: number; pickupPoint: string; status: string; tourId: number | null; message: string | null; locale: string }> = [];
  let error = "";
  try {
    bookings = await prisma.bookingRequest.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  } catch (e) {
    error = e instanceof Error ? e.message : "Erreur de lecture";
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Réservations</h1>
      <p className="mt-2 text-sm text-muted">Dernières demandes reçues via le formulaire. Contactez le client par email ou WhatsApp pour confirmer.</p>
      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-900">{error}</p>}
      <div className="mt-6 overflow-x-auto rounded-xl border border-sand-dark bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-sand text-indigo-deep">
            <tr>
              <th className="px-3 py-3">Date</th>
              <th className="px-3 py-3">Nom</th>
              <th className="px-3 py-3">Contact</th>
              <th className="px-3 py-3">Offre</th>
              <th className="px-3 py-3">Voyage</th>
              <th className="px-3 py-3">Prise en charge</th>
              <th className="px-3 py-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr><td colSpan={7} className="px-3 py-8 text-center text-muted">Aucune demande pour le moment.</td></tr>
            ) : bookings.map((b) => (
              <tr key={b.id} className="border-t border-sand-dark align-top">
                <td className="px-3 py-3 whitespace-nowrap">{b.createdAt.toLocaleString("fr-FR")}</td>
                <td className="px-3 py-3">
                  <div className="font-semibold">{b.name}</div>
                  <div className="text-xs text-muted">{b.locale.toUpperCase()}</div>
                </td>
                <td className="px-3 py-3">
                  <a className="text-terracotta underline" href={`mailto:${b.email}`}>{b.email}</a>
                  {b.phone && <div>{b.phone}</div>}
                </td>
                <td className="px-3 py-3">{b.tourId ? `#${b.tourId}` : "—"}{b.message ? <div className="mt-1 max-w-xs text-xs text-muted">{b.message}</div> : null}</td>
                <td className="px-3 py-3 whitespace-nowrap">{b.travelDate ? b.travelDate.toLocaleDateString("fr-FR") : "À confirmer"}<div className="text-xs text-muted">{b.travellers} voyageur(s)</div></td>
                <td className="px-3 py-3 max-w-xs">{b.pickupPoint}</td>
                <td className="px-3 py-3">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
