import type { Metadata } from "next";
import { Award, HeartHandshake } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { coreTeam, founder, milestones, qualityPillars, recognitions, stats, storyParagraphs } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Tentang Kami & Kisah Pendiri",
  "Perjalanan BersihKlin Indonesia sejak 2018: kisah pendiri, tim inti, empat pilar standar kualitas, dan pengakuan komunitas.",
  "/tentang-kami",
);

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Kisah di balik kami" title="Usaha kecil yang tumbuh karena dipercaya" text="Kami percaya kebersihan bukan sekadar lantai mengilap, tetapi rasa tenang saat orang lain bekerja di rumah Anda." />

      <section className="section">
        <div className="container-page max-w-3xl space-y-5 text-lg leading-relaxed text-slate-700">
          {storyParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="container-page mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="card flex flex-col-reverse text-center">
              <dt className="mt-1 text-sm text-slate-600">{stat.label}</dt>
              <dd className="text-3xl font-extrabold text-royal">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section bg-white">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="Perjalanan" title="Dari satu gang ke dua wilayah" />
          <ol className="space-y-6 border-l-4 border-sky-200 pl-6">
            {milestones.map((milestone) => (
              <li key={milestone.year}>
                <p className="font-extrabold text-brand">{milestone.year}</p>
                <h3 className="text-lg font-extrabold">{milestone.title}</h3>
                <p className="text-slate-600">{milestone.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Pendiri & tim inti" title="Orang-orang yang menjawab dan bertanggung jawab" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreTeam.map((member) => (
              <article key={member.name} className="card text-center">
                <p aria-hidden className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-royal text-2xl font-extrabold text-gold">{member.initials}</p>
                <h3 className="mt-4 text-lg font-extrabold">{member.name}</h3>
                <p className="text-xs font-bold text-brand">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Standar kualitas" title="Empat pilar kebersihan BersihKlin" />
          <div className="grid gap-6 md:grid-cols-2">
            {qualityPillars.map((pillar, index) => (
              <div key={pillar.title} className="card">
                <p className="text-3xl font-extrabold text-sky-brand">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-extrabold">{pillar.title}</h3>
                <p className="mt-2 text-slate-600">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Pengakuan komunitas" title="Penghargaan dari lingkungan sekitar" text="Daftar berikut adalah contoh untuk demo, bukan penghargaan dari lembaga sungguhan." />
          <ul className="grid gap-6 md:grid-cols-3">
            {recognitions.map((item) => (
              <li key={item.title} className="card text-center">
                <Award className="mx-auto h-10 w-10 text-amber-brand" aria-hidden />
                <p className="mt-3 font-extrabold">{item.title}</p>
                <p className="text-sm text-slate-600">{item.giver} · {item.year}</p>
              </li>
            ))}
          </ul>
          <blockquote className="mx-auto mt-12 max-w-3xl rounded-3xl bg-navy p-8 text-center text-white">
            <HeartHandshake className="mx-auto h-10 w-10 text-gold" aria-hidden />
            <p className="mt-4 text-xl font-semibold leading-relaxed">“{founder.quote}”</p>
            <footer className="mt-4 text-sm font-bold text-gold">{founder.name} — {founder.role}</footer>
          </blockquote>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
