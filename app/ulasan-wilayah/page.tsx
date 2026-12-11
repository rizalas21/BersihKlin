import type { Metadata } from "next";
import CoverageArea from "@/components/CoverageArea";
import CtaBanner from "@/components/CtaBanner";
import FaqAccordion from "@/components/FaqAccordion";
import PageHero from "@/components/PageHero";
import Reviews from "@/components/Reviews";
import SectionHeading from "@/components/SectionHeading";
import { reviews } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Ulasan Klien, Area Layanan & FAQ",
  "Ulasan klien, daftar kota dan kecamatan layanan di Bandung Raya serta Jabodetabek, dan jawaban atas pertanyaan umum.",
  "/ulasan-wilayah",
);

export default function ReviewsAreaPage() {
  return (
    <>
      <PageHero eyebrow="Ulasan & wilayah" title="Apa kata mereka, dan di mana kami bekerja" text="Baca pengalaman klien, cek apakah daerah Anda terlayani, lalu temukan jawaban pertanyaan umum." />
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Ulasan klien" title="Pengalaman dari berbagai kota" />
          <Reviews items={reviews} />
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Area layanan" title="Daftar kota dan kecamatan" />
          <CoverageArea />
        </div>
      </section>
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="FAQ" title="Pertanyaan yang sering diajukan" />
          <FaqAccordion />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
