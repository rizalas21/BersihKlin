import Link from "next/link";

export function PageHeader({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-pasir px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-700">{text}</p>
      </div>
    </div>
  );
}

export function Section({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`px-5 py-16 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Cards({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="rounded-2xl border border-pasir bg-white p-6">
          <h3 className="text-lg font-bold">{item.title}</h3>
          <p className="mt-2 text-stone-600">{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export const button = "inline-block rounded-full bg-bata px-6 py-3 text-center font-bold text-white hover:bg-arang";

export function Cta() {
  return (
    <section className="bg-pasir px-5 py-16 text-center">
      <h2 className="text-2xl font-extrabold sm:text-3xl">Punya ruang yang ingin ditata?</h2>
      <p className="mx-auto mt-3 mb-7 max-w-xl text-stone-700">Ceritakan lokasi dan kebutuhan Anda.</p>
      <Link href="/kontak" className={button}>Mulai konsultasi</Link>
    </section>
  );
}

// Ilustrasi sementara, ganti dengan foto proyek asli (next/image).
export function Art({ color = "#eee6da" }: { color?: string }) {
  return (
    <svg viewBox="0 0 400 280" className="h-auto w-full" style={{ background: color }} aria-hidden="true">
      <path d="M60 230V120l90-60 90 60v110Z" fill="#fbf9f5" stroke="#24211d" strokeWidth="4" />
      <path d="M240 230V90h110v140Z" fill="#9a4524" />
      <path d="M90 140h50v50H90ZM262 112h66v42h-66Z" fill="#b9cbd1" stroke="#24211d" strokeWidth="3" />
      <path d="M170 230v-72h40v72Z" fill="#24211d" />
      <path d="M20 230h360" stroke="#24211d" strokeWidth="4" />
      <circle cx="42" cy="185" r="24" fill="#657d55" />
      <path d="M42 205v25" stroke="#24211d" strokeWidth="4" />
    </svg>
  );
}
