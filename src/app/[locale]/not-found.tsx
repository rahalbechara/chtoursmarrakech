import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <div className="container-page py-20 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-4 text-lg text-muted">
        Cette page n’existe pas ou a été déplacée. / This page does not exist or has been moved.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/fr" hrefLang="fr" className="btn-primary">Accueil (FR)</Link>
        <Link href="/en" hrefLang="en" className="btn-secondary">Home (EN)</Link>
      </div>
    </div>
  );
}
