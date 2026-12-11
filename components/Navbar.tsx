"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Calculator, Clock, Menu, Phone, Sparkles, X } from "lucide-react";
import { defaultWaMessage, navLinks, site, waLink } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="bg-navy text-xs text-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2">
          <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold">
            <Phone className="h-3.5 w-3.5" aria-hidden /> {site.phoneDisplay}
          </a>
          <span className="hidden items-center gap-2 sm:flex">
            <Clock className="h-3.5 w-3.5" aria-hidden /> Senin – Jumat, 07.00 – 19.00 WIB · Bandung Raya & Jabodetabek
          </span>
        </div>
      </div>

      <div className="container-page flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal text-gold">
            <Sparkles className="h-5 w-5" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold">{site.shortName}</span>
            <span className="block text-[11px] font-semibold text-brand">INDONESIA</span>
          </span>
        </Link>

        <Link href="/kalkulator-estimasi" className="btn-gold ml-auto hidden sm:inline-flex">
          <Calculator className="h-4 w-4" aria-hidden /> Hitung Estimasi
        </Link>
        <button
          type="button"
          className="rounded-lg border border-slate-300 p-2 lg:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="menu-utama"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      <nav id="menu-utama" aria-label="Menu utama" className={`${open ? "block" : "hidden"} border-t border-slate-100 lg:block`}>
        <ul className="container-page flex flex-col gap-1 py-2 lg:flex-row lg:justify-between">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-sm font-semibold ${active ? "bg-sky-50 text-brand" : "text-slate-700 hover:text-brand"}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
