"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarDays, CircleCheck, Clock, Flame } from "lucide-react";
import { serviceCategories, services, type ServiceCategory } from "@/data/services";

export default function ServiceFilterGrid({ preview = false }: { preview?: boolean }) {
  const [active, setActive] = useState<"semua" | ServiceCategory>("semua");
  const matched = services.filter((service) => active === "semua" || service.category === active);
  const visible = preview && active === "semua" ? matched.filter((service) => service.popular) : matched;

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter kategori layanan">
        {serviceCategories.map((category) => (
          <button key={category.id} type="button" aria-pressed={active === category.id} onClick={() => setActive(category.id)} className={`chip ${active === category.id ? "chip-on" : "chip-off"}`}>
            {category.label}
          </button>
        ))}
      </div>

      <div className={`mt-8 grid gap-6 md:grid-cols-2 ${preview ? "" : "lg:grid-cols-3"}`}>
        {visible.map((service) => (
          <article key={service.id} id={service.id} className="card flex flex-col">
            {service.popular && (
              <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-full bg-gold px-3 py-1 text-xs font-extrabold">
                <Flame className="h-3.5 w-3.5" aria-hidden /> Paling Populer
              </span>
            )}
            <h3 className="text-xl font-extrabold">{service.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.summary}</p>
            <p className="mt-3 font-extrabold text-royal">{service.startingPrice}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {service.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden /> {item}
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <p className="flex gap-2"><Clock className="h-4 w-4 shrink-0" aria-hidden /> Estimasi durasi: {service.duration}</p>
              <p className="flex gap-2"><CalendarDays className="h-4 w-4 shrink-0" aria-hidden /> {service.frequencies.join(" · ")}</p>
            </div>
            <div className="mt-auto pt-5">
              <Link href={`/kontak?layanan=${service.id}`} className="btn-navy w-full">Minta Layanan Ini</Link>
            </div>
          </article>
        ))}
      </div>

      {preview && (
        <p className="mt-8 text-center">
          <Link href="/layanan" className="btn-outline">Lihat Semua Layanan & Perbandingan</Link>
        </p>
      )}
    </div>
  );
}
