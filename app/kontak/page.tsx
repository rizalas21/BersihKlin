import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { defaultWaMessage, site, waLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Hubungi Kami & Form Konsultasi",
  "Minta estimasi gratis, hubungi BersihKlin lewat WhatsApp atau email, serta lihat jam operasional dan lokasi kantor pusat.",
  "/kontak",
);

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Kontak" title="Ceritakan kebutuhan Anda" text="Isi formulir, periksa ringkasannya, lalu kirim lewat WhatsApp. Konsultasi dan estimasi tidak dipungut biaya." />
      <section className="section">
        <div className="container-page grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Suspense fallback={<p className="card">Memuat formulir…</p>}>
              <ContactForm />
            </Suspense>
          </div>
          <div className="space-y-6 lg:col-span-2">
            <div className="card space-y-4">
              <h2 className="text-xl font-extrabold">Kontak langsung</h2>
              <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-brand">
                <MessageCircle className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden /> {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-brand">
                <Mail className="h-5 w-5 shrink-0 text-brand" aria-hidden /> {site.email}
              </a>
              <p className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-amber-brand" aria-hidden /> {site.address}
              </p>
            </div>
            <div className="card">
              <h2 className="flex items-center gap-2 text-xl font-extrabold">
                <Clock className="h-5 w-5 text-brand" aria-hidden /> Jam operasional
              </h2>
              <dl className="mt-3 space-y-3 text-sm">
                {site.hours.map((item) => (
                  <div key={item.day}>
                    <dt className="font-bold">{item.day}</dt>
                    <dd className="text-slate-600">{item.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <iframe
                title="Peta area kantor pusat di kawasan Dago, Bandung"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=14&output=embed`}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <p className="p-3 text-xs text-slate-500">Peta menunjukkan area contoh, bukan alamat kantor sungguhan.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
