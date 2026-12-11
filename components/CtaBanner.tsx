import Link from "next/link";
import { Calculator, MessageCircle } from "lucide-react";
import { defaultWaMessage, waLink } from "@/lib/site";

export default function CtaBanner() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="rounded-3xl bg-gradient-to-br from-royal to-brand p-8 text-center text-white sm:p-14">
          <h2 className="text-balance text-3xl font-extrabold sm:text-4xl">Akhir pekan Anda terlalu berharga untuk habis di lantai kamar mandi.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sky-100">Ceritakan kondisi rumah atau kantor Anda. Kami bantu hitung kebutuhannya dengan jujur, tanpa biaya dan tanpa paksaan.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/kalkulator-estimasi" className="btn-gold">
              <Calculator className="h-4 w-4" aria-hidden /> Hitung Estimasi Gratis
            </Link>
            <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="btn border border-white/50 text-white hover:bg-white/10">
              <MessageCircle className="h-4 w-4" aria-hidden /> Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
