import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Calculator, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import CoverageArea from "@/components/CoverageArea";
import CtaBanner from "@/components/CtaBanner";
import EstimateCalculator from "@/components/EstimateCalculator";
import PortfolioGallery from "@/components/PortfolioGallery";
import Reviews from "@/components/Reviews";
import SectionHeading from "@/components/SectionHeading";
import ServiceFilterGrid from "@/components/ServiceFilterGrid";
import { founder, qualityPillars, reviews, stats, storyParagraphs, trustBadges } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { defaultWaMessage, site, waLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata("Jasa Kebersihan Bandung & Jabodetabek", site.description, "/");

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy via-royal to-brand text-white">
        <div className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-gold">
              <Sparkles className="h-4 w-4" aria-hidden /> 8 tahun merawat rumah & ruang kerja · sejak {site.foundedYear}
            </p>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-tight sm:text-6xl">
              Pulang ke rumah yang <span className="text-gold">bersih</span>, tanpa harus mengorbankan akhir pekan.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-sky-100">
              Kami mengerti lelahnya bekerja seharian lalu masih disambut lantai berdebu dan dapur berminyak. Serahkan kepada tim yang datang tepat waktu, bekerja dengan daftar periksa, dan menghormati ruang pribadi Anda.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#estimasi" className="btn-gold">
                <Calculator className="h-4 w-4" aria-hidden /> Hitung Estimasi Gratis
              </Link>
              <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="btn border border-white/50 text-white hover:bg-white/10">
                <MessageCircle className="h-4 w-4" aria-hidden /> Hubungi via WhatsApp
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              {trustBadges.map((badge) => (
                <li key={badge} className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-gold" aria-hidden /> {badge}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 text-navy shadow-2xl lg:col-span-2">
            <p className="flex items-center gap-2 text-lg font-extrabold">
              <ShieldCheck className="h-6 w-6 text-brand" aria-hidden /> Janji kami kepada Anda
            </p>
            <ul className="mt-4 space-y-4">
              {qualityPillars.map((pillar) => (
                <li key={pillar.title} className="border-l-4 border-gold pl-3">
                  <p className="font-bold">{pillar.title}</p>
                  <p className="text-sm text-slate-600">{pillar.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="estimasi" className="section scroll-mt-40">
        <div className="container-page">
          <SectionHeading eyebrow="Kalkulator cepat" title="Cek kisaran biaya dalam satu menit" text="Pilih layanan, luas area, frekuensi, dan jumlah ruangan. Ringkasannya berubah langsung dan bisa dikirim ke WhatsApp." />
          <EstimateCalculator />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Layanan unggulan" title="Pilih bantuan yang Anda butuhkan" text="Dari jadwal rutin keluarga sampai membereskan debu sisa renovasi." />
          <ServiceFilterGrid preview />
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand">Kisah di balik kami</p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Dimulai dari satu vakum pinjaman dan dua ember</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{storyParagraphs[0]}</p>
            <p className="mt-3 leading-relaxed text-slate-600">{storyParagraphs[1]}</p>
            <blockquote className="mt-5 border-l-4 border-gold pl-4 text-lg font-semibold italic">
              “{founder.quote}”
              <footer className="mt-2 text-sm font-bold not-italic text-brand">{founder.name}, {founder.role}</footer>
            </blockquote>
            <Link href="/tentang-kami" className="btn-navy mt-6">Baca Kisah Lengkap Kami</Link>
          </div>
          <dl className="grid h-fit grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="card flex flex-col-reverse text-center">
                <dt className="mt-1 text-sm text-slate-600">{stat.label}</dt>
                <dd className="text-3xl font-extrabold text-royal">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Ulasan klien" title="Cerita dari rumah dan kantor yang kami rawat" />
          <Reviews items={reviews.slice(0, 6)} />
          <p className="mt-8 text-center"><Link href="/ulasan-wilayah" className="btn-outline">Baca Semua Ulasan</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Hasil kerja" title="Tantangan nyata di lapangan, ditangani bertahap" />
          <PortfolioGallery limit={3} />
          <p className="mt-8 text-center"><Link href="/portofolio" className="btn-outline">Buka Galeri Lengkap</Link></p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Cakupan wilayah" title="Melayani Bandung Raya & Jabodetabek" />
          <CoverageArea />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
