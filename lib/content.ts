export const services = [
  {
    id: "arsitektur",
    name: "Desain Arsitektur",
    summary: "Perancangan rumah tinggal dan ruang usaha baru atau renovasi.",
    scope: ["Konsep dan tata ruang", "Visual 3D", "Gambar kerja"],
    specs: ["Cocok untuk rumah, ruko, dan kantor kecil", "Hasil: denah, tampak, potongan, visual 3D", "Pengurusan izin tidak termasuk"],
    duration: "Sekitar 6–10 minggu",
  },
  {
    id: "interior",
    name: "Desain Interior",
    summary: "Penataan interior yang fungsional sesuai kebiasaan penghuni.",
    scope: ["Moodboard dan material", "Visual 3D", "Gambar detail furnitur"],
    specs: ["Cocok untuk hunian, kafe, dan kantor", "Hasil: layout, visual 3D, daftar material", "Pembelian furnitur tidak termasuk"],
    duration: "Sekitar 4–8 minggu",
  },
  {
    id: "pengawasan",
    name: "Pendampingan Pelaksanaan",
    summary: "Pengawasan berkala agar pekerjaan lapangan sesuai desain.",
    scope: ["Kunjungan lapangan", "Pengecekan material", "Laporan kemajuan"],
    specs: ["Untuk proyek dengan desain dari Ruang Asa", "Hasil: catatan kunjungan dan daftar perbaikan", "Pekerjaan konstruksi oleh kontraktor terpisah"],
    duration: "Mengikuti jadwal konstruksi",
  },
];

export const process = [
  { title: "Konsultasi awal", text: "Membahas kebutuhan, lokasi, kisaran anggaran, dan target waktu." },
  { title: "Survei dan penawaran", text: "Mengukur lokasi, lalu menyusun lingkup kerja dan biaya tertulis." },
  { title: "Konsep", text: "Menyajikan tata ruang dan arah gaya untuk didiskusikan." },
  { title: "Pengembangan desain", text: "Mematangkan visual 3D dan material, dengan revisi sesuai kesepakatan." },
  { title: "Dokumen akhir", text: "Menyerahkan gambar kerja sebagai acuan pelaksanaan." },
];

export const advantages = [
  { title: "Berangkat dari kebutuhan", text: "Desain mengikuti cara Anda memakai ruang." },
  { title: "Lingkup tertulis", text: "Cakupan, jumlah revisi, dan biaya disepakati di awal." },
  { title: "Peka iklim tropis", text: "Cahaya alami dan sirkulasi udara dipertimbangkan sejak konsep." },
];

export const projects = [
  { name: "Rumah Teras Hijau", type: "Arsitektur · Rumah tinggal", challenge: "Lahan sempit dan ruang tengah gelap.", solution: "Taman dalam dan bukaan atas untuk cahaya serta udara.", color: "#dce5d6" },
  { name: "Kedai Sudut Pagi", type: "Interior · Kafe", challenge: "Antrean kasir mengganggu area duduk.", solution: "Alur pesan dipindah ke sisi samping dengan bangku menempel dinding.", color: "#f1ddcd" },
  { name: "Kantor Lantai Dua", type: "Interior · Kantor kecil", challenge: "Tim bertambah dengan luas tetap.", solution: "Meja bersama dan partisi penyimpanan dua sisi.", color: "#dbe3e8" },
];

export const testimonials = [
  { name: "Klien Contoh A", text: "Kebutuhan keluarga kami didengar, bukan sekadar mengikuti tren." },
  { name: "Klien Contoh B", text: "Gambar dan penjelasannya memudahkan kami berdiskusi dengan kontraktor." },
];

export const faqs = [
  { q: "Bagaimana memulai konsultasi?", a: "Hubungi kami lewat WhatsApp atau formulir di halaman Kontak dengan lokasi, jenis ruang, dan kebutuhan singkat." },
  { q: "Berapa biaya jasa desain?", a: "Biaya mengikuti luas, lingkup, dan tingkat kerumitan. Penawaran tertulis diberikan setelah kebutuhan jelas." },
  { q: "Apakah bisa untuk renovasi?", a: "Bisa. Kondisi bangunan yang ada disurvei lebih dulu." },
  { q: "Apakah melayani luar Bandung?", a: "Bisa didiskusikan. Biaya perjalanan survei dicantumkan terpisah." },
  { q: "Apakah Ruang Asa juga membangun?", a: "Tidak. Kami merancang dan mendampingi, sedangkan konstruksi dikerjakan kontraktor." },
  { q: "Berapa kali revisi?", a: "Jumlah revisi per tahap ditulis dalam penawaran sebelum pekerjaan dimulai." },
];
