import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

export const metadata: Metadata = {
  title: "TriAthlete Pro | Triatlón - Pasión, Disciplina y Superación",
  description:
    "Sigue el viaje de un triatleta hacia sus metas. Estadísticas en vivo desde Strava, calendario de carreras, galería multimedia y más.",
  keywords: ["triatlón", "triathlon", "strava", "deportista", "ironman", "running", "ciclismo", "natación"],
  openGraph: {
    title: "TriAthlete Pro | Triatlón - Pasión, Disciplina y Superación",
    description: "Sigue el viaje de un triatleta hacia sus metas deportivas.",
    type: "website",
    locale: "es_CL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
