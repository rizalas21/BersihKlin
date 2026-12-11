import type { Metadata } from "next";
import EstimateCalculator from "@/components/EstimateCalculator";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Kalkulator Estimasi Biaya Kebersihan",
  "Simulasikan biaya pembersihan berdasarkan layanan, paket, ukuran properti, frekuensi, dan area tambahan, lalu kirim ringkasannya ke WhatsApp.",
  "/kalkulator-estimasi",
);

const tips = [
  { title: "Ukur luas yang dikerjakan", text: "Gunakan luas lantai area yang akan dibersihkan, bukan luas tanah." },
  { title: "Siapkan foto kondisi", text: "Foto dapur, kamar mandi, dan noda khusus membuat harga final lebih akurat." },
  { title: "Pilih frekuensi realistis", text: "Jadwal rutin lebih hemat per kunjungan dan kotoran tidak sempat menumpuk." },
];

export default function CalculatorPage() {
  return (
    <>
      <PageHero eyebrow="Simulasi lengkap" title="Hitung kebutuhan pembersihan Anda" text="Tanpa daftar akun dan tanpa pembayaran. Atur pilihan, baca ringkasannya, lalu konsultasikan." />
      <section className="section">
        <div className="container-page">
          <EstimateCalculator variant="lengkap" />
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Tips" title="Agar estimasi lebih mendekati harga final" />
          <div className="grid gap-6 md:grid-cols-3">
            {tips.map((tip) => (
              <div key={tip.title} className="card">
                <h3 className="font-extrabold">{tip.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
