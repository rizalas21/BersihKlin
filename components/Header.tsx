"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-10 border-b border-pasir bg-gading px-5"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between py-3">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-xl font-extrabold"
        >
          {site.name}
          <span className="text-bata">.</span>
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-arang px-4 py-2 text-sm font-bold lg:hidden"
        >
          {open ? "Tutup" : "Menu"}
        </button>
        <nav
          id="menu"
          aria-label="Navigasi utama"
          className={`${open ? "block" : "hidden"} w-full lg:block lg:w-auto`}
        >
          <ul className="flex flex-col py-2 lg:flex-row lg:gap-6 lg:py-0">
            {navLinks.map((item: any) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="block py-2 text-sm font-semibold hover:text-bata aria-[current=page]:text-bata aria-[current=page]:underline aria-[current=page]:underline-offset-8"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
