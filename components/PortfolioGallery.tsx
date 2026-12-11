"use client";

import { useState } from "react";
import { Bath, Building2, CookingPot, HardHat, MapPin, Sofa, type LucideIcon } from "lucide-react";
import { portfolioCategories, projects, type PortfolioCategory } from "@/data/services";

const icons: Record<PortfolioCategory, LucideIcon> = {
  dapur: CookingPot,
  "kamar-mandi": Bath,
  "ruang-keluarga": Sofa,
  kantor: Building2,
  renovasi: HardHat,
};

export default function PortfolioGallery({ limit }: { limit?: number }) {
  const [active, setActive] = useState<"semua" | PortfolioCategory>("semua");
  const [openId, setOpenId] = useState<string | null>(null);
  const matched = projects.filter((project) => active === "semua" || project.category === active);
  const visible = limit ? matched.slice(0, limit) : matched;

  return (
    <div>
      {!limit && (
        <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter kategori portofolio">
          {portfolioCategories.map((category) => (
            <button key={category.id} type="button" aria-pressed={active === category.id} onClick={() => setActive(category.id)} className={`chip ${active === category.id ? "chip-on" : "chip-off"}`}>
              {category.label}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => {
          const Icon = icons[project.category];
          const open = openId === project.id;
          return (
            <article key={project.id} className="card overflow-hidden !p-0">
              <div className="relative grid h-44 place-items-center bg-gradient-to-br from-sky-100 to-sky-300 text-royal">
                <Icon className="h-16 w-16" aria-hidden />
                <span className="absolute bottom-2 right-3 text-[11px] font-semibold">Ilustrasi — ganti dengan foto proyek</span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-extrabold">{project.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5" aria-hidden /> {project.location} · {project.duration}
                </p>
                <p className="mt-3 text-sm text-slate-700"><strong>Hasil:</strong> {project.result}</p>
                {open && <p className="mt-2 text-sm text-slate-700"><strong>Tantangan:</strong> {project.challenge}</p>}
                <button type="button" aria-expanded={open} onClick={() => setOpenId(open ? null : project.id)} className="mt-3 text-sm font-bold text-brand underline">
                  {open ? "Sembunyikan tantangan" : "Lihat tantangan awal"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
