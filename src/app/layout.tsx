import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";   // ← CETTE LIGNE EST OBLIGATOIRE

export const metadata: Metadata = {
  title: "Élan au Carré - Cours de mathématiques à Strasbourg",
  description: "Des cours de maths en petits groupes pour tous les niveaux.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}