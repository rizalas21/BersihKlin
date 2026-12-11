import { Cta, PageHeader } from "@/components/ui";
import { faqs } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("FAQ", "Jawaban tentang konsultasi, biaya, renovasi, area layanan, dan revisi desain.", "/faq");

export default function Faq() {
  return (
    <>
      <PageHeader title="Pertanyaan umum" text="Hal yang sering ditanyakan sebelum memulai proyek." />
      <div className="px-5 py-16">
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-pasir bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                <h2 className="font-bold">{f.q}</h2>
                <span aria-hidden="true" className="text-2xl text-bata group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 text-stone-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <Cta />
    </>
  );
}
