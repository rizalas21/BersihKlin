import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ServiceFilterGrid from "@/components/ServiceFilterGrid";
import { comparisonRows } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Semua Layanan Kebersihan",
  "Katalog layanan BersihKlin: rumah rutin, deep cleaning, kantor, ruko, pasca renovasi, cuci sofa dan kasur, serta spesialis dapur dan kamar mandi.",
  "/layanan",
);

const columns = [
  { key: "rutin", label: "Rumah Rutin" },
  { key: "deep", label: "Deep Cleaning" },
  { key: "renovasi", label: "Pasca Renovasi" },
  { key: "kantor", label: "Kantor" },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Katalog layanan" title="Tujuh layanan, satu standar kerja" text="Setiap layanan punya rincian pekerjaan yang jelas, sehingga Anda tahu apa yang didapat sebelum tim berangkat." />
      <section className="section">
        <div className="container-page">
          <ServiceFilterGrid />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Perbandingan" title="Cakupan antar paket layanan" text="Geser tabel ke samping bila dibuka di ponsel." />
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="p-4 text-left">Pekerjaan</th>
                  {columns.map((column) => (
                    <th key={column.key} scope="col" className="p-4">{column.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.task} className="border-t border-slate-100 odd:bg-slate-50">
                    <th scope="row" className="p-4 text-left font-semibold">{row.task}</th>
                    {columns.map((column) => (
                      <td key={column.key} className="p-4 text-center">
                        {row[column.key] ? (
                          <Check className="mx-auto h-5 w-5 text-emerald-600" aria-label="Termasuk" />
                        ) : (
                          <Minus className="mx-auto h-5 w-5 text-slate-300" aria-label="Tidak termasuk" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
