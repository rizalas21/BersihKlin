"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Calculator, ClipboardList, Minus, Plus, Send } from "lucide-react";
import { addOnOptions, calculatorServices, frequencyOptions, packageOptions } from "@/data/services";
import { AREA_MAX, AREA_MIN, calculateEstimate, formatRupiah } from "@/lib/estimate";
import { waLink } from "@/lib/site";

interface StepperProps {
  label: string;
  value: number;
  max: number;
  onChange: (value: number) => void;
}

function Stepper({ label, value, max, onChange }: StepperProps) {
  return (
    <div>
      <p className="text-sm font-bold">{label}</p>
      <div className="mt-1 flex items-center justify-between rounded-xl border border-slate-300 p-2">
        <button type="button" className="rounded-lg bg-slate-100 p-2 disabled:opacity-40" disabled={value <= 0} onClick={() => onChange(value - 1)} aria-label={`Kurangi ${label}`}>
          <Minus className="h-4 w-4" aria-hidden />
        </button>
        <output className="font-extrabold">{value}</output>
        <button type="button" className="rounded-lg bg-slate-100 p-2 disabled:opacity-40" disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`Tambah ${label}`}>
          <Plus className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}

export default function EstimateCalculator({ variant = "ringkas" }: { variant?: "ringkas" | "lengkap" }) {
  const full = variant === "lengkap";
  const [serviceId, setServiceId] = useState(calculatorServices[0].id);
  const [packageId, setPackageId] = useState(packageOptions[0].id);
  const [frequencyId, setFrequencyId] = useState(frequencyOptions[0].id);
  const [area, setArea] = useState(72);
  const [rooms, setRooms] = useState(2);
  const [bathrooms, setBathrooms] = useState(1);
  const [addOnIds, setAddOnIds] = useState<string[]>([]);

  const result = useMemo(
    () => calculateEstimate({ serviceId, packageId, frequencyId, area, rooms, bathrooms, addOnIds }),
    [serviceId, packageId, frequencyId, area, rooms, bathrooms, addOnIds],
  );

  const priceText = `${formatRupiah(result.perVisitLow)} – ${formatRupiah(result.perVisitHigh)}`;

  const summary: [string, string][] = [
    ["Layanan", result.serviceName],
    ["Luas area", `${area} m²`],
    ["Ruangan", `${rooms} kamar/ruang, ${bathrooms} kamar mandi`],
    ["Frekuensi", result.frequencyName],
    ...(full
      ? ([
          ["Paket", result.packageName],
          ["Tambahan", result.addOnNames.join(", ") || "Tidak ada"],
        ] as [string, string][])
      : []),
    ["Perkiraan tim", `${result.teamSize} orang, sekitar ${result.durationHours} jam`],
  ];

  const message = [
    "Halo BersihKlin, saya ingin konsultasi estimasi berikut:",
    ...summary.map(([label, value]) => `• ${label}: ${value}`),
    `• Kisaran per kunjungan: ${priceText}`,
    "Mohon konfirmasi harga dan jadwalnya. Terima kasih.",
  ].join("\n");

  const contactQuery = new URLSearchParams({
    layanan: serviceId,
    luas: String(area),
    catatan: summary.map(([label, value]) => `${label}: ${value}`).join("; "),
  }).toString();

  const toggleAddOn = (id: string) =>
    setAddOnIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <form className="card space-y-6 lg:col-span-3" onSubmit={(event) => event.preventDefault()}>
        <p className="flex items-center gap-2 text-lg font-extrabold">
          <Calculator className="h-5 w-5 text-brand" aria-hidden /> Atur kebutuhan Anda
        </p>

        <label className="block text-sm font-bold">
          Jenis layanan
          <select className="field" value={serviceId} onChange={(event) => setServiceId(event.target.value)}>
            {calculatorServices.map((service) => (
              <option key={service.id} value={service.id}>{service.name}</option>
            ))}
          </select>
        </label>

        <div>
          <label htmlFor={`luas-${variant}`} className="flex justify-between text-sm font-bold">
            <span>Luas bangunan / area</span>
            <span className="text-brand">{area} m²</span>
          </label>
          <input id={`luas-${variant}`} type="range" min={AREA_MIN} max={AREA_MAX} step={4} value={area} onChange={(event) => setArea(Number(event.target.value))} className="mt-2 w-full accent-sky-600" />
          <p className="flex justify-between text-xs text-slate-500">
            <span>{AREA_MIN} m²</span>
            <span>{AREA_MAX} m²</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Stepper label="Kamar / ruang" value={rooms} max={20} onChange={setRooms} />
          <Stepper label="Kamar mandi" value={bathrooms} max={10} onChange={setBathrooms} />
        </div>

        <fieldset>
          <legend className="text-sm font-bold">Frekuensi pembersihan</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {frequencyOptions.map((option) => (
              <button key={option.id} type="button" aria-pressed={frequencyId === option.id} onClick={() => setFrequencyId(option.id)} className={`chip ${frequencyId === option.id ? "chip-on" : "chip-off"}`}>
                {option.name}
                {option.discount > 0 ? ` · hemat ${Math.round(option.discount * 100)}%` : ""}
              </button>
            ))}
          </div>
        </fieldset>

        {full && (
          <>
            <fieldset>
              <legend className="text-sm font-bold">Pilihan paket</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {packageOptions.map((option) => (
                  <button key={option.id} type="button" aria-pressed={packageId === option.id} onClick={() => setPackageId(option.id)} className={`rounded-xl border-2 p-4 text-left ${packageId === option.id ? "border-brand bg-sky-50" : "border-slate-200 bg-white"}`}>
                    <span className="block font-extrabold">{option.name}</span>
                    <span className="mt-1 block text-xs text-slate-600">{option.note}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-bold">Tambahan area khusus</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {addOnOptions.map((option) => (
                  <label key={option.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm">
                    <input type="checkbox" checked={addOnIds.includes(option.id)} onChange={() => toggleAddOn(option.id)} className="h-4 w-4 accent-sky-600" />
                    <span className="flex-1">{option.name}</span>
                    <span className="text-xs font-bold text-brand">+{formatRupiah(option.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}
      </form>

      <aside className="h-fit rounded-2xl bg-royal p-6 text-white lg:col-span-2" aria-live="polite">
        <p className="flex items-center gap-2 text-lg font-extrabold">
          <ClipboardList className="h-5 w-5 text-gold" aria-hidden /> Ringkasan Anda
        </p>
        <dl className="mt-4 divide-y divide-white/20 text-sm">
          {summary.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-2.5">
              <dt className="text-sky-200">{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 rounded-xl bg-white p-4 text-navy">
          <p className="text-xs font-bold text-slate-500">KISARAN PER KUNJUNGAN</p>
          <p className="mt-1 text-2xl font-extrabold">{priceText}</p>
          {result.visitsPerMonth > 1 && (
            <p className="mt-1 text-sm text-slate-600">
              Sekitar {formatRupiah(result.monthlyLow)} – {formatRupiah(result.monthlyHigh)} per bulan ({result.visitsPerMonth} kunjungan)
            </p>
          )}
        </div>
        <p className="mt-3 text-xs text-sky-200">Angka ini simulasi awal, bukan penawaran final. Tidak ada pembayaran di website.</p>
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn-gold mt-4 w-full">
          <Send className="h-4 w-4" aria-hidden /> Kirim Estimasi ke WhatsApp
        </a>
        <Link href={`/kontak?${contactQuery}`} className="btn mt-3 w-full border border-white/40 text-white hover:bg-white/10">
          Lanjut ke Formulir Konsultasi
        </Link>
        {!full && (
          <Link href="/kalkulator-estimasi" className="mt-4 block text-center text-sm font-semibold text-gold underline">
            Buka kalkulator lengkap dengan paket & tambahan
          </Link>
        )}
      </aside>
    </div>
  );
}
