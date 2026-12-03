import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Réalisations covering moto, voiture et carbone | APEX LINER",
  alternates: { canonical: "https://apexliner.ch/realisations/" },
  description: "Albums photos covering moto et voiture, finition carbone, films solaires et marquage publicitaire à Échallens, Vaud.",
};

export default function RealisationsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070708] pt-20 text-white">
      <Header />
      <GallerySection standalone />
      <Footer />
    </main>
  );
}
