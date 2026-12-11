import { MapPin, MessageCircle, Navigation } from "lucide-react";
import { coverage, coverageRadius } from "@/data/services";
import { waLink } from "@/lib/site";

export default function CoverageArea() {
  return (
    <div>
      <p className="mx-auto mb-8 flex max-w-3xl gap-3 rounded-2xl bg-sky-50 p-5 text-sm leading-relaxed">
        <Navigation className="h-5 w-5 shrink-0 text-brand" aria-hidden /> {coverageRadius}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coverage.map((area) => (
          <div key={area.city} className="card">
            <p className="text-xs font-bold text-brand">{area.region}</p>
            <h3 className="mt-1 flex items-center gap-2 font-extrabold">
              <MapPin className="h-4 w-4 text-amber-brand" aria-hidden /> {area.city}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{area.districts.join(", ")}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row">
        <p className="font-semibold">Lokasi Anda belum tercantum? Kirim alamatnya, kami cek kemungkinan jadwal dan biaya transportasinya.</p>
        <a href={waLink("Halo BersihKlin, lokasi saya belum ada di daftar. Apakah bisa dilayani? Alamat saya: ")} target="_blank" rel="noopener noreferrer" className="btn-gold shrink-0">
          <MessageCircle className="h-4 w-4" aria-hidden /> Cek Lokasi Saya
        </a>
      </div>
    </div>
  );
}
