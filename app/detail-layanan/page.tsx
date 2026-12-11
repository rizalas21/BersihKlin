import type { Metadata } from "next";
import { Droplets, Leaf, ShieldCheck, Wrench } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { equipment, guarantees, solutions, sopSteps } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Spesifikasi, SOP & Alur Kerja",
  "Standar operasional BersihKlin: tahapan dari estimasi hingga inspeksi akhir, peralatan, cairan ramah lingkungan, dan garansi kepuasan.",
  "/detail-layanan",
);

export default function ServiceDetailPage() {
  return (
    <>
      <PageHero eyebrow="Spesifikasi & alur kerja" title="Bersih yang bisa diperiksa, bukan sekadar wangi" text="Inilah cara kami bekerja, alat yang kami bawa, dan apa yang terjadi bila hasilnya belum sesuai." />

      <section className="section">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="SOP" title="Tujuh tahap pengerjaan" />
          <ol className="space-y-4">
            {sopSteps.map((step, index) => (
              <li key={step.title} className="card flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-royal font-extrabold text-gold">{index + 1}</span>
                <div>
                  <h3 className="text-lg font-extrabold">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-slate-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Peralatan" title="Alat yang dibawa tim" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {equipment.map((item) => (
              <div key={item.title} className="card">
                <Wrench className="h-7 w-7 text-brand" aria-hidden />
                <h3 className="mt-3 font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Cairan pembersih" title="Dipilih sesuai permukaan dan ramah lingkungan" text="Beri tahu kami bila ada anggota keluarga dengan alergi, bayi, atau hewan peliharaan." />
          <ul className="grid gap-4 md:grid-cols-2">
            {solutions.map((item) => (
              <li key={item.title} className="card flex gap-4">
                <Droplets className="h-6 w-6 shrink-0 text-sky-brand" aria-hidden />
                <div>
                  <p className="font-extrabold">{item.title}</p>
                  <p className="text-sm text-slate-600">{item.use}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex justify-center gap-2 text-sm font-semibold text-emerald-700">
            <Leaf className="h-5 w-5" aria-hidden /> Takaran mengikuti label produk agar efektif tanpa pemakaian berlebihan.
          </p>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="container-page max-w-3xl">
          <h2 className="flex items-center gap-3 text-3xl font-extrabold">
            <ShieldCheck className="h-9 w-9 text-gold" aria-hidden /> Garansi Kepuasan
          </h2>
          <ul className="mt-6 space-y-3">
            {guarantees.map((item) => (
              <li key={item} className="rounded-xl bg-white/10 p-4 leading-relaxed">{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
