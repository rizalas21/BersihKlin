import { PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = pageMeta("Kebijakan Privasi", "Informasi pengelolaan data pengunjung dan kontak di website Ruang Asa.", "/kebijakan-privasi");

const parts = [
  { h: "Data yang Anda berikan", p: "Formulir meminta nama, email atau nomor telepon, dan pertanyaan. Website ini tidak menyimpannya di database." },
  { h: "Cara pengiriman", p: "Isian disusun menjadi tautan pesan WhatsApp. Saat tautan dibuka, data diteruskan ke WhatsApp dan baru sampai kepada kami setelah Anda menekan kirim." },
  { h: "Penggunaan data", p: "Data dari pesan atau email Anda dipakai untuk menjawab pertanyaan dan menindaklanjuti permintaan." },
  { h: "Layanan pihak ketiga", p: "WhatsApp dan Google Maps memiliki kebijakan privasi sendiri. Peta dapat membuat Google menerima data teknis dan memasang cookie. Penyedia hosting dapat mencatat data teknis seperti alamat IP." },
  { h: "Permintaan Anda", p: `Untuk meminta akses, koreksi, atau penghapusan data yang pernah Anda kirim, hubungi ${site.email}.` },
];

export default function KebijakanPrivasi() {
  return (
    <>
      <PageHeader title="Kebijakan privasi" text="Berlaku untuk website demo ini. Terakhir diperbarui 3 Desember 2026." />
      <div className="px-5 py-16">
        <div className="mx-auto max-w-3xl space-y-8">
          {parts.map((x) => (
            <section key={x.h}>
              <h2 className="text-xl font-extrabold">{x.h}</h2>
              <p className="mt-2 text-stone-700">{x.p}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
