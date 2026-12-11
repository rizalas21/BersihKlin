export const site = {
  name: "BersihKlin Indonesia",
  shortName: "BersihKlin",
  tagline: "Jasa Kebersihan Rumah, Kantor & Pasca Renovasi",
  description:
    "BersihKlin Indonesia melayani kebersihan rumah, kantor, dan pasca renovasi di Bandung Raya serta Jabodetabek. Tim terlatih, cairan ramah lingkungan, dan garansi pengerjaan ulang.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://contoh-domain-anda.com",
  waNumber: process.env.NEXT_PUBLIC_WA_NUMBER || "6281321392526",
  phoneDisplay: "+62 813-2139-2526",
  email: "sudrajatdeveloper@gmail.com",
  address: "Kantor Pusat (alamat contoh), Kawasan Dago, Coblong, Kota Bandung, Jawa Barat",
  mapQuery: "Dago, Coblong, Kota Bandung",
  foundedYear: 2018,
  hours: [
    { day: "Senin – Jumat", time: "07.00 – 19.00 WIB" },
    { day: "Sabtu", time: "07.00 – 17.00 WIB" },
    { day: "Minggu & Hari Libur", time: "08.00 – 15.00 WIB (dengan perjanjian)" },
  ],
  isLive: process.env.NEXT_PUBLIC_SITE_IS_LIVE === "true",
} as const;

export const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/layanan", label: "Layanan" },
  { href: "/detail-layanan", label: "Alur Kerja" },
  { href: "/kalkulator-estimasi", label: "Estimasi" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/ulasan-wilayah", label: "Ulasan & Area" },
  { href: "/kontak", label: "Kontak" },
] as const;

export function waLink(message: string): string {
  return `https://wa.me/${site.waNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage =
  "Halo BersihKlin, saya ingin bertanya tentang layanan kebersihan dan estimasi biayanya.";
