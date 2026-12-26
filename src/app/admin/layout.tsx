import "@/app/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | CH Tours Marrakech",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-sand text-ink">{children}</body>
    </html>
  );
}
