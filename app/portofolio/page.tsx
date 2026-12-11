import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import PortfolioGallery from "@/components/PortfolioGallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Portofolio & Hasil Kerja",
  "Dokumentasi contoh pekerjaan di dapur, kamar mandi, ruang keluarga, kantor, dan proyek pasca renovasi beserta tantangan dan hasilnya.",
  "/portofolio",
);

export default function PortfolioPage() {
  return (
    <>
      <PageHero eyebrow="Galeri" title="Hasil kerja, lengkap dengan tantangannya" text="Pilih kategori ruangan atau proyek untuk melihat kondisi awal dan hasil akhirnya." />
      <section className="section">
        <div className="container-page">
          <PortfolioGallery />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
