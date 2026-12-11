"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CircleCheck, Send } from "lucide-react";
import { coverage, services } from "@/data/services";
import { waLink } from "@/lib/site";

type Field = "name" | "phone" | "city" | "service" | "size" | "notes";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const labels: Record<Field, string> = {
  name: "Nama lengkap",
  phone: "Nomor WhatsApp",
  city: "Kota / area",
  service: "Jenis layanan",
  size: "Ukuran properti (m²)",
  notes: "Catatan tambahan",
};

const otherArea = "Di luar daftar (tulis di catatan)";

function validate(values: Values): Errors {
  const errors: Errors = {};
  const phone = values.phone.replace(/[\s-]/g, "");
  const size = Number(values.size);
  if (values.name.trim().length < 3) errors.name = "Isi nama minimal 3 huruf.";
  if (!/^(\+?62|0)8\d{7,12}$/.test(phone)) errors.phone = "Gunakan format 08xxxxxxxxxx atau +628xxxxxxxxx.";
  if (!values.city) errors.city = "Pilih kota atau area Anda.";
  if (!values.service) errors.service = "Pilih jenis layanan.";
  if (!Number.isFinite(size) || size < 10 || size > 10000) errors.size = "Isi luas antara 10 dan 10.000 m².";
  if (values.notes.length > 600) errors.notes = "Catatan maksimal 600 karakter.";
  if (values.city === otherArea && values.notes.trim().length < 5) errors.notes = "Tulis alamat atau area Anda di sini.";
  return errors;
}

export default function ContactForm() {
  const params = useSearchParams();
  const requested = params.get("layanan") ?? "";
  const [values, setValues] = useState<Values>({
    name: "",
    phone: "",
    city: "",
    service: services.some((s) => s.id === requested) ? requested : "",
    size: params.get("luas") ?? "",
    notes: (params.get("catatan") ?? "").slice(0, 600),
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const serviceName = services.find((s) => s.id === values.service)?.name ?? "";
  const summary: [string, string][] = [
    [labels.name, values.name.trim()],
    [labels.phone, values.phone.trim()],
    [labels.city, values.city],
    [labels.service, serviceName],
    [labels.size, `${values.size} m²`],
    [labels.notes, values.notes.trim() || "Tidak ada"],
  ];
  const message = ["Halo BersihKlin, saya minta estimasi gratis.", ...summary.map(([k, v]) => `• ${k}: ${v}`)].join("\n");

  if (submitted) {
    return (
      <div className="card" role="status">
        <p className="flex items-center gap-2 text-xl font-extrabold">
          <CircleCheck className="h-6 w-6 text-emerald-600" aria-hidden /> Ringkasan Anda sudah siap
        </p>
        <p className="mt-2 text-sm font-semibold text-slate-600">Data BELUM terkirim. Tekan tombol WhatsApp di bawah, lalu kirim pesannya.</p>
        <dl className="mt-4 divide-y divide-slate-100 text-sm">
          {summary.map(([label, value]) => (
            <div key={label} className="grid grid-cols-2 gap-4 py-3">
              <dt className="text-slate-500">{label}</dt>
              <dd className="break-words font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn-gold">
            <Send className="h-4 w-4" aria-hidden /> Kirim ke WhatsApp
          </a>
          <button type="button" className="btn-outline" onClick={() => setSubmitted(false)}>Ubah Data</button>
        </div>
      </div>
    );
  }

  const props = (field: Field) => ({
    id: `f-${field}`,
    name: field,
    className: "field",
    value: values[field],
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `e-${field}` : undefined,
  });

  const error = (field: Field) =>
    errors[field] ? <p id={`e-${field}`} className="mt-1 text-xs font-semibold text-red-600">{errors[field]}</p> : null;

  return (
    <form noValidate onSubmit={handleSubmit} className="card space-y-4">
      <h2 className="text-xl font-extrabold">Formulir Estimasi Gratis</h2>
      <div>
        <label htmlFor="f-name" className="text-sm font-bold">{labels.name}</label>
        <input {...props("name")} autoComplete="name" onChange={(e) => update("name", e.target.value)} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="f-phone" className="text-sm font-bold">{labels.phone}</label>
        <input {...props("phone")} type="tel" inputMode="tel" autoComplete="tel" onChange={(e) => update("phone", e.target.value)} />
        {error("phone")}
      </div>
      <div>
        <label htmlFor="f-city" className="text-sm font-bold">{labels.city}</label>
        <select {...props("city")} onChange={(e) => update("city", e.target.value)}>
          <option value="">Pilih area</option>
          {coverage.map((area) => (
            <option key={area.city} value={area.city}>{area.city}</option>
          ))}
          <option value={otherArea}>{otherArea}</option>
        </select>
        {error("city")}
      </div>
      <div>
        <label htmlFor="f-service" className="text-sm font-bold">{labels.service}</label>
        <select {...props("service")} onChange={(e) => update("service", e.target.value)}>
          <option value="">Pilih layanan</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>{service.name}</option>
          ))}
        </select>
        {error("service")}
      </div>
      <div>
        <label htmlFor="f-size" className="text-sm font-bold">{labels.size}</label>
        <input {...props("size")} type="number" min={10} max={10000} inputMode="numeric" onChange={(e) => update("size", e.target.value)} />
        {error("size")}
      </div>
      <div>
        <label htmlFor="f-notes" className="text-sm font-bold">{labels.notes}</label>
        <textarea {...props("notes")} rows={4} maxLength={600} onChange={(e) => update("notes", e.target.value)} />
        {error("notes")}
      </div>
      <button type="submit" className="btn-navy w-full">Tinjau Permintaan Saya</button>
      <p className="text-xs text-slate-500">Website ini tidak menyimpan data Anda di server. Informasi hanya diteruskan lewat WhatsApp saat Anda mengirimnya.</p>
    </form>
  );
}
