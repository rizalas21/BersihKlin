// Seluruh data di file ini adalah CONTOH FIKTIF untuk keperluan demo.
// Ganti dengan data asli sebelum website dipakai untuk usaha sungguhan.

export type ServiceCategory = "hunian" | "kantor" | "spesialis";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  popular: boolean;
  summary: string;
  startingPrice: string;
  duration: string;
  frequencies: string[];
  highlights: string[];
}

export const serviceCategories: { id: "semua" | ServiceCategory; label: string }[] = [
  { id: "semua", label: "Semua Layanan" },
  { id: "hunian", label: "Hunian / Rumah" },
  { id: "kantor", label: "Kantor & Komersial" },
  { id: "spesialis", label: "Pasca Renovasi & Spesialis" },
];

export const services: Service[] = [
  {
    id: "rumah-rutin",
    name: "Bersih Rumah Rutin",
    category: "hunian",
    popular: true,
    summary:
      "Rumah tetap rapi tanpa menguras akhir pekan Anda. Tim yang sama diupayakan hadir setiap jadwal, sehingga mereka hafal kebiasaan dan sudut rumah Anda.",
    startingPrice: "Mulai Rp 175.000 / kunjungan",
    duration: "2 – 4 jam",
    frequencies: ["Sekali datang", "Mingguan", "Dua minggu sekali", "Bulanan"],
    highlights: [
      "Sapu, vakum, dan pel seluruh lantai",
      "Lap debu perabot, rak, dan ambang jendela",
      "Bersihkan kamar mandi dan wastafel",
      "Bersihkan meja dapur, kompor, dan bak cuci",
      "Rapikan tempat tidur dan ganti seprai yang disediakan",
      "Buang sampah dan ganti kantong baru",
    ],
  },
  {
    id: "deep-cleaning",
    name: "Deep Cleaning Rumah & Apartemen",
    category: "hunian",
    popular: true,
    summary:
      "Pembersihan menyeluruh untuk menyambut hari raya, pindahan, kelahiran si kecil, atau rumah yang lama tidak ditempati.",
    startingPrice: "Mulai Rp 450.000 / kunjungan",
    duration: "5 – 8 jam",
    frequencies: ["Sekali datang", "Tiga bulan sekali", "Enam bulan sekali"],
    highlights: [
      "Angkat kerak dan noda sabun di kamar mandi",
      "Degrease dapur, backsplash, dan bagian luar kitchen set",
      "Bersihkan kusen, kisi ventilasi, dan sakelar",
      "Vakum kolong tempat tidur, sofa, dan lemari yang bisa digeser",
      "Bersihkan kaca bagian dalam dan area yang aman dijangkau",
      "Disinfeksi gagang pintu dan permukaan yang sering disentuh",
    ],
  },
  {
    id: "kantor-rutin",
    name: "Kebersihan Kantor Rutin",
    category: "kantor",
    popular: true,
    summary:
      "Ruang kerja bersih sebelum tim Anda datang. Jadwal bisa di luar jam kantor, lengkap dengan daftar periksa yang ditandatangani penanggung jawab.",
    startingPrice: "Mulai Rp 300.000 / kunjungan",
    duration: "2 – 5 jam",
    frequencies: ["Harian (hari kerja)", "Tiga kali seminggu", "Mingguan"],
    highlights: [
      "Bersihkan meja kerja tanpa memindahkan dokumen",
      "Bersihkan ruang rapat, lobi, dan pantry",
      "Sanitasi toilet serta isi ulang perlengkapan",
      "Lap partisi kaca dan gagang pintu",
      "Kelola sampah terpilah",
      "Laporan daftar periksa setiap kunjungan",
    ],
  },
  {
    id: "ruko-komersial",
    name: "Ruko, Klinik & Area Komersial",
    category: "kantor",
    popular: false,
    summary:
      "Untuk toko, kafe, rumah makan, dan klinik yang perlu tampil bersih di mata pelanggan sejak pintu pertama dibuka.",
    startingPrice: "Mulai Rp 400.000 / kunjungan",
    duration: "3 – 6 jam",
    frequencies: ["Harian", "Mingguan", "Bulanan"],
    highlights: [
      "Bersihkan lantai area pelanggan dan kasir",
      "Poles kaca etalase dan pintu depan",
      "Degrease dapur usaha di luar mesin bertegangan",
      "Sanitasi ruang tunggu dan toilet",
      "Pembersihan debu rak pajang",
      "Penjadwalan sebelum buka atau setelah tutup",
    ],
  },
  {
    id: "pasca-renovasi",
    name: "Pembersihan Pasca Renovasi",
    category: "spesialis",
    popular: true,
    summary:
      "Debu semen, percikan cat, dan sisa nat ditangani dengan alat yang tepat, agar bangunan baru Anda siap ditempati tanpa merusak permukaan.",
    startingPrice: "Mulai Rp 750.000 / proyek",
    duration: "1 – 3 hari",
    frequencies: ["Sekali per proyek", "Dua tahap (kasar dan halus)"],
    highlights: [
      "Vakum debu halus dengan penyaring berlapis",
      "Angkat sisa semen dan nat di lantai serta dinding keramik",
      "Bersihkan percikan cat pada kaca dan kusen",
      "Lepas stiker dan plastik pelindung",
      "Bersihkan bagian dalam lemari tanam yang masih kosong",
      "Pel akhir dan inspeksi bersama pemilik",
    ],
  },
  {
    id: "sofa-kasur",
    name: "Cuci Sofa, Kasur & Karpet",
    category: "spesialis",
    popular: false,
    summary:
      "Ekstraksi basah di tempat untuk mengurangi debu, noda, dan bau pada perabot berbahan kain yang dipakai keluarga setiap hari.",
    startingPrice: "Mulai Rp 150.000 / unit",
    duration: "1 – 3 jam (belum termasuk waktu kering)",
    frequencies: ["Sekali datang", "Tiga bulan sekali", "Enam bulan sekali"],
    highlights: [
      "Pemeriksaan jenis kain dan uji warna",
      "Vakum tungau dan debu",
      "Perawatan awal pada noda",
      "Ekstraksi dengan sampo berbusa rendah",
      "Penghilang bau yang lembut",
      "Panduan pengeringan setelah pengerjaan",
    ],
  },
  {
    id: "dapur-kamar-mandi",
    name: "Spesialis Dapur & Kamar Mandi",
    category: "spesialis",
    popular: false,
    summary:
      "Fokus pada dua area yang paling cepat kotor: lemak membandel di dapur serta kerak air dan jamur permukaan di kamar mandi.",
    startingPrice: "Mulai Rp 250.000 / kunjungan",
    duration: "2 – 4 jam",
    frequencies: ["Sekali datang", "Bulanan", "Tiga bulan sekali"],
    highlights: [
      "Angkat lemak pada kompor, cooker hood, dan dinding",
      "Bersihkan bagian dalam kulkas yang sudah dikosongkan",
      "Angkat kerak pada keran, shower, dan kaca",
      "Sikat nat lantai dan dinding",
      "Perawatan jamur permukaan",
      "Disinfeksi kloset dan saluran pembuangan bagian atas",
    ],
  },
];

export const comparisonRows: { task: string; rutin: boolean; deep: boolean; renovasi: boolean; kantor: boolean }[] = [
  { task: "Sapu, vakum, dan pel lantai", rutin: true, deep: true, renovasi: true, kantor: true },
  { task: "Lap debu perabot dan permukaan", rutin: true, deep: true, renovasi: true, kantor: true },
  { task: "Pembersihan kamar mandi / toilet", rutin: true, deep: true, renovasi: true, kantor: true },
  { task: "Angkat kerak air dan sikat nat", rutin: false, deep: true, renovasi: true, kantor: false },
  { task: "Degrease dapur atau pantry", rutin: false, deep: true, renovasi: false, kantor: false },
  { task: "Kusen, ventilasi, dan sakelar", rutin: false, deep: true, renovasi: true, kantor: false },
  { task: "Angkat sisa semen dan cat", rutin: false, deep: false, renovasi: true, kantor: false },
  { task: "Vakum debu halus konstruksi", rutin: false, deep: false, renovasi: true, kantor: false },
  { task: "Daftar periksa tertulis per kunjungan", rutin: true, deep: true, renovasi: true, kantor: true },
  { task: "Pengerjaan di luar jam kerja", rutin: false, deep: false, renovasi: false, kantor: true },
];

export const calculatorServices = [
  { id: "rumah-rutin", name: "Bersih Rumah Rutin", pricePerMeter: 2500, minimumPrice: 175000, minutesPerMeter: 2 },
  { id: "deep-cleaning", name: "Deep Cleaning Rumah / Apartemen", pricePerMeter: 7000, minimumPrice: 450000, minutesPerMeter: 5 },
  { id: "kantor-rutin", name: "Kebersihan Kantor", pricePerMeter: 3000, minimumPrice: 300000, minutesPerMeter: 2 },
  { id: "ruko-komersial", name: "Ruko, Klinik & Komersial", pricePerMeter: 4000, minimumPrice: 400000, minutesPerMeter: 3 },
  { id: "pasca-renovasi", name: "Pasca Renovasi", pricePerMeter: 12000, minimumPrice: 750000, minutesPerMeter: 8 },
];

export const packageOptions = [
  { id: "standar", name: "Standar", multiplier: 1, note: "Area utama dan kebersihan harian" },
  { id: "menyeluruh", name: "Menyeluruh", multiplier: 1.3, note: "Ditambah detail sudut, kusen, dan nat" },
  { id: "premium", name: "Premium", multiplier: 1.6, note: "Ditambah supervisor dan inspeksi dua tahap" },
];

export const frequencyOptions = [
  { id: "sekali", name: "Sekali datang", discount: 0, visitsPerMonth: 1 },
  { id: "bulanan", name: "Bulanan", discount: 0.05, visitsPerMonth: 1 },
  { id: "dua-mingguan", name: "Dua minggu sekali", discount: 0.08, visitsPerMonth: 2 },
  { id: "mingguan", name: "Mingguan", discount: 0.12, visitsPerMonth: 4 },
];

export const addOnOptions = [
  { id: "sofa", name: "Cuci sofa 3 dudukan", price: 225000 },
  { id: "kasur", name: "Cuci kasur ukuran queen", price: 200000 },
  { id: "karpet", name: "Cuci karpet sedang", price: 150000 },
  { id: "kulkas", name: "Bagian dalam kulkas", price: 75000 },
  { id: "kaca", name: "Kaca ekstra (mudah dijangkau)", price: 120000 },
  { id: "taman", name: "Teras dan halaman kecil", price: 100000 },
];

export const trustBadges = ["150+ Klien Rutin", "Tim Terverifikasi & Bergaransi", "Cairan Ramah Lingkungan", "Estimasi Gratis"];

export const stats = [
  { value: "8 Tahun", label: "Melayani sejak 2018" },
  { value: "150+", label: "Klien rutin aktif" },
  { value: "3.200+", label: "Pekerjaan diselesaikan" },
  { value: "34", label: "Anggota tim lapangan" },
];

export const founder = {
  name: "Ratna Wulandari",
  role: "Pendiri & Direktur Operasional",
  initials: "RW",
  quote:
    "Kami masuk ke rumah orang, ke tempat mereka menyimpan hal paling berharga. Karena itu yang kami jaga pertama kali bukan lantainya, tetapi kepercayaannya.",
};

export const storyParagraphs = [
  "BersihKlin lahir dari ruang tamu kontrakan kecil di Coblong, Bandung, pada 2018. Ratna Wulandari, saat itu seorang ibu dua anak, membantu tetangganya membersihkan rumah sebelum acara keluarga. Modalnya satu vakum pinjaman, dua ember, dan kebiasaan dari ibunya: pekerjaan belum selesai sebelum sudut yang tidak terlihat ikut bersih.",
  "Kabar dari mulut ke mulut membawa pesanan berikutnya. Ratna mengajak dua ibu di lingkungannya yang ingin punya penghasilan sendiri. Sejak awal aturannya sederhana: datang tepat waktu, bicara jujur soal apa yang bisa dan tidak bisa dibersihkan, serta tidak menyentuh barang pribadi tanpa izin.",
  "Masa pandemi 2020 sempat menghentikan hampir seluruh jadwal. Alih-alih membubarkan tim, kami memakai waktu itu untuk belajar prosedur sanitasi, menulis SOP pertama, dan melayani klinik serta kantor kecil yang tetap harus beroperasi.",
  "Hari ini BersihKlin melayani rumah, apartemen, kantor, dan proyek pasca renovasi di Bandung Raya serta Jabodetabek. Timnya bertambah, tetapi cara memanggilnya tidak berubah: kami masih saling menyapa dengan Teh, Kang, Mbak, dan Mas, seperti keluarga.",
];

export const milestones = [
  { year: "2018", title: "Langkah pertama", text: "Tiga orang tim melayani rumah di sekitar Coblong dan Dago." },
  { year: "2020", title: "SOP pertama", text: "Standar sanitasi tertulis dan layanan untuk klinik serta kantor kecil." },
  { year: "2022", title: "Masuk Jabodetabek", text: "Titik kumpul tim kedua dibuka untuk wilayah Depok dan Jakarta Selatan." },
  { year: "2024", title: "Akademi internal", text: "Setiap anggota baru menjalani pelatihan dan masa pendampingan sebelum bertugas mandiri." },
  { year: "2026", title: "34 anggota tim", text: "Lebih dari 150 klien rutin mempercayakan jadwal kebersihannya kepada kami." },
];

export const coreTeam = [
  { name: "Ratna Wulandari", initials: "RW", role: "Pendiri & Direktur Operasional", bio: "Penjaga standar dan nilai kekeluargaan. Masih turun ke lapangan untuk inspeksi proyek besar." },
  { name: "Dedi Kurniawan", initials: "DK", role: "Koordinator Lapangan Bandung", bio: "Mengatur jadwal tim, peralatan, dan memastikan setiap daftar periksa terisi lengkap." },
  { name: "Siska Amelia", initials: "SA", role: "Layanan Pelanggan", bio: "Orang pertama yang membalas pesan Anda, mencatat kebutuhan, dan menindaklanjuti keluhan." },
  { name: "Bayu Pratama", initials: "BP", role: "Supervisor Pasca Renovasi", bio: "Memahami jenis material bangunan agar noda terangkat tanpa menggores permukaan." },
];

export const qualityPillars = [
  { title: "Orang yang Bisa Dipercaya", text: "Verifikasi identitas, wawancara, referensi, pelatihan, dan masa pendampingan sebelum bertugas." },
  { title: "Proses yang Terukur", text: "Daftar periksa per ruangan, foto kondisi awal atas izin pemilik, dan inspeksi akhir bersama." },
  { title: "Aman bagi Keluarga", text: "Cairan dipilih sesuai permukaan, diencerkan sesuai takaran, dan lap dipisahkan berdasarkan area." },
  { title: "Tanggung Jawab Penuh", text: "Garansi pengerjaan ulang dan jalur pengaduan yang ditanggapi pada hari kerja yang sama." },
];

export const recognitions = [
  { year: "2022", title: "Mitra UMKM Inspiratif", giver: "Forum Warga Coblong (contoh)" },
  { year: "2023", title: "Pemberdaya Perempuan Lokal", giver: "Komunitas Ibu Mandiri Bandung (contoh)" },
  { year: "2025", title: "Rekanan Kebersihan Pilihan", giver: "Paguyuban Pengelola Ruko (contoh)" },
];

export const sopSteps = [
  { title: "Konsultasi & Estimasi", text: "Anda mengirim jenis layanan, luas, lokasi, dan foto kondisi. Kami membalas dengan kisaran biaya dan pertanyaan lanjutan." },
  { title: "Survei Bila Diperlukan", text: "Untuk pasca renovasi, area di atas 200 m², atau kontrak kantor, kami melakukan survei lokasi atau panggilan video." },
  { title: "Penawaran & Jadwal", text: "Ruang lingkup, harga, jumlah tim, dan durasi disepakati tertulis lewat WhatsApp sebelum hari pengerjaan." },
  { title: "Persiapan di Lokasi", text: "Tim memperkenalkan diri, memeriksa permukaan sensitif, dan mencatat kerusakan yang sudah ada sebelumnya." },
  { title: "Pengerjaan Terstruktur", text: "Urutan dari atas ke bawah dan dari area bersih ke area kotor, dengan lap berkode warna." },
  { title: "Inspeksi Akhir Bersama", text: "Anda memeriksa hasil bersama ketua tim. Bagian yang kurang langsung diperbaiki saat itu juga." },
  { title: "Tindak Lanjut", text: "Kami menanyakan hasil pada hari berikutnya dan mencatat preferensi untuk kunjungan selanjutnya." },
];

export const equipment = [
  { title: "Vakum basah & kering", text: "Mengangkat debu, pasir, dan genangan dengan penyaring yang dibersihkan setelah tiap pekerjaan." },
  { title: "Mesin ekstraksi kain", text: "Menyemprot dan menyedot kembali larutan pembersih pada sofa, kasur, dan karpet." },
  { title: "Lap mikrofiber berkode warna", text: "Warna berbeda untuk toilet, dapur, dan area umum agar tidak terjadi kontaminasi silang." },
  { title: "Pel dan sikat detail", text: "Pel pipih untuk lantai licin serta sikat kecil untuk nat, rel jendela, dan sela keran." },
];

export const solutions = [
  { title: "Pembersih serbaguna terurai hayati", use: "Perabot, meja, dan lantai harian." },
  { title: "Degreaser berbasis air", use: "Lemak dapur pada permukaan yang tahan air." },
  { title: "Pengangkat kerak ber-pH disesuaikan", use: "Kerak air pada keramik. Tidak dipakai pada marmer dan batu alam." },
  { title: "Disinfektan sesuai takaran label", use: "Toilet, gagang pintu, dan titik sentuh." },
];

export const guarantees = [
  "Pengerjaan ulang gratis untuk bagian dalam ruang lingkup yang belum bersih, bila dilaporkan maksimal 1×24 jam.",
  "Laporan kerusakan akibat kelalaian tim ditinjau bersama dan diselesaikan sesuai kesepakatan tertulis.",
  "Harga sesuai penawaran. Pekerjaan tambahan hanya dilakukan setelah Anda menyetujuinya.",
  "Anda boleh meminta pergantian anggota tim untuk jadwal rutin berikutnya.",
];

export interface Review {
  name: string;
  area: string;
  region: "Bandung Raya" | "Jabodetabek";
  service: string;
  story: string;
}

export const reviews: Review[] = [
  { name: "Ibu Maya S.", area: "Antapani, Bandung", region: "Bandung Raya", service: "Bersih Rumah Rutin", story: "Sudah jalan mingguan. Teh yang datang hafal kalau mainan anak harus dikembalikan ke keranjang biru. Pulang kerja rasanya lega sekali." },
  { name: "Bapak Andri P.", area: "Margonda, Depok", region: "Jabodetabek", service: "Pasca Renovasi", story: "Debu semen sampai ke dalam lemari. Dikerjakan dua hari, kaca bekas cat bersih, dan mereka jujur menunjukkan goresan lama sebelum mulai." },
  { name: "drg. Nisa R.", area: "Buahbatu, Bandung", region: "Bandung Raya", service: "Ruko & Klinik", story: "Jadwalnya setelah praktik tutup. Daftar periksanya rapi, ruang tunggu dan toilet selalu siap untuk pasien pagi." },
  { name: "Ibu Fransiska L.", area: "Tebet, Jakarta Selatan", region: "Jabodetabek", service: "Deep Cleaning", story: "Dipesan sebelum orang tua datang menginap. Nat kamar mandi yang saya kira harus diganti ternyata bisa jauh lebih terang." },
  { name: "Kang Rizky H.", area: "Lembang, Bandung Barat", region: "Bandung Raya", service: "Cuci Sofa & Kasur", story: "Noda susu di sofa memudar banyak. Mereka bilang dari awal tidak bisa janji hilang total, saya hargai kejujurannya." },
  { name: "Ibu Dewi K.", area: "Bintaro, Tangerang Selatan", region: "Jabodetabek", service: "Bersih Rumah Rutin", story: "Admin responsif. Waktu jadwal harus digeser karena hujan besar, dikabari dari pagi dan langsung ditawari waktu pengganti." },
  { name: "Bapak Hendra W.", area: "Summarecon, Bekasi", region: "Jabodetabek", service: "Kebersihan Kantor", story: "Kantor kami kecil, 18 orang. Datang sebelum jam delapan, pantry selalu bersih, dan tidak pernah ada dokumen yang bergeser." },
  { name: "Ibu Lilis N.", area: "Cimahi Utara, Cimahi", region: "Bandung Raya", service: "Dapur & Kamar Mandi", story: "Ada bagian cooker hood yang terlewat. Saya kabari sore itu, besoknya dikerjakan lagi tanpa biaya." },
  { name: "Bapak Yoga A.", area: "Bogor Utara, Bogor", region: "Jabodetabek", service: "Deep Cleaning", story: "Rumah kosong setahun sebelum ditempati lagi. Timnya sopan, kerjanya sistematis, dan sampah dikumpulkan rapi." },
];

export type PortfolioCategory = "dapur" | "kamar-mandi" | "ruang-keluarga" | "kantor" | "renovasi";

export const portfolioCategories: { id: "semua" | PortfolioCategory; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "dapur", label: "Area Dapur" },
  { id: "kamar-mandi", label: "Kamar Mandi" },
  { id: "ruang-keluarga", label: "Ruang Keluarga" },
  { id: "kantor", label: "Kantor" },
  { id: "renovasi", label: "Pasca Renovasi" },
];

export interface Project {
  id: string;
  title: string;
  category: PortfolioCategory;
  location: string;
  duration: string;
  challenge: string;
  result: string;
}

export const projects: Project[] = [
  { id: "p1", title: "Dapur keluarga penuh lemak", category: "dapur", location: "Arcamanik, Bandung", duration: "5 jam, 2 orang", challenge: "Lemak menahun di backsplash, cooker hood, dan pintu kitchen set.", result: "Permukaan tidak lengket, warna asli keramik terlihat, dan filter hood bersih." },
  { id: "p2", title: "Kamar mandi berkerak air", category: "kamar-mandi", location: "Pancoran Mas, Depok", duration: "3 jam, 2 orang", challenge: "Kaca buram, keran berkerak, serta nat menghitam.", result: "Kaca kembali jernih, keran mengilap, dan nat jauh lebih terang." },
  { id: "p3", title: "Ruang keluarga setelah acara", category: "ruang-keluarga", location: "Sukajadi, Bandung", duration: "4 jam, 3 orang", challenge: "Karpet terkena tumpahan makanan dan lantai lengket.", result: "Karpet diekstraksi, bau berkurang, dan ruangan siap dipakai keesokan harinya." },
  { id: "p4", title: "Kantor konsultan 18 orang", category: "kantor", location: "Bekasi Selatan, Bekasi", duration: "3 jam, 3 orang", challenge: "Pantry dan toilet sering penuh pada akhir pekan kerja.", result: "Jadwal tiga kali seminggu dengan daftar periksa yang konsisten." },
  { id: "p5", title: "Rumah dua lantai baru direnovasi", category: "renovasi", location: "Parongpong, Bandung Barat", duration: "2 hari, 5 orang", challenge: "Debu semen di seluruh ruangan, sisa nat, dan percikan cat di kaca.", result: "Rumah siap huni, kusen dan kaca bersih, serta lantai bebas lapisan semen." },
  { id: "p6", title: "Dapur kafe sebelum buka cabang", category: "dapur", location: "Cilandak, Jakarta Selatan", duration: "6 jam, 4 orang", challenge: "Sisa pemasangan peralatan dan minyak pada meja kerja.", result: "Area persiapan makanan bersih dan siap untuk pemeriksaan internal pemilik." },
  { id: "p7", title: "Kamar mandi apartemen sewaan", category: "kamar-mandi", location: "Kemayoran, Jakarta Pusat", duration: "2 jam, 2 orang", challenge: "Jamur permukaan di sudut dan bau saluran.", result: "Sudut bersih dan bau berkurang. Penyewa disarankan memperbaiki ventilasi." },
  { id: "p8", title: "Unit ruko pasca renovasi", category: "renovasi", location: "Serpong, Tangerang Selatan", duration: "1 hari, 4 orang", challenge: "Stiker kaca, serbuk gipsum, dan noda cat di lantai.", result: "Etalase jernih dan ruang siap diisi perabot." },
];

export const coverage = [
  { city: "Kota Bandung", region: "Bandung Raya", districts: ["Coblong", "Sukajadi", "Cidadap", "Antapani", "Arcamanik", "Buahbatu", "Lengkong", "Sumur Bandung"] },
  { city: "Kota Cimahi", region: "Bandung Raya", districts: ["Cimahi Utara", "Cimahi Tengah", "Cimahi Selatan"] },
  { city: "Kab. Bandung & Bandung Barat", region: "Bandung Raya", districts: ["Lembang", "Parongpong", "Ngamprah", "Padalarang", "Dayeuhkolot", "Bojongsoang"] },
  { city: "Jakarta Selatan", region: "Jabodetabek", districts: ["Tebet", "Cilandak", "Pancoran", "Kebayoran Baru", "Pasar Minggu", "Jagakarsa"] },
  { city: "Jakarta Pusat & Timur", region: "Jabodetabek", districts: ["Menteng", "Kemayoran", "Cempaka Putih", "Matraman", "Duren Sawit"] },
  { city: "Depok", region: "Jabodetabek", districts: ["Beji", "Pancoran Mas", "Sukmajaya", "Cimanggis", "Limo"] },
  { city: "Bekasi", region: "Jabodetabek", districts: ["Bekasi Selatan", "Bekasi Barat", "Bekasi Utara", "Pondok Gede", "Jatiasih"] },
  { city: "Tangerang & Tangerang Selatan", region: "Jabodetabek", districts: ["Serpong", "Pondok Aren", "Ciputat", "Pamulang", "Karawaci"] },
  { city: "Bogor", region: "Jabodetabek", districts: ["Bogor Utara", "Bogor Tengah", "Tanah Sareal", "Cibinong"] },
];

export const coverageRadius = "Radius layanan utama sekitar 25 km dari titik kumpul tim di Bandung dan Depok. Di luar radius tersebut berlaku biaya transportasi yang disampaikan sebelum jadwal disepakati.";

export const faqs = [
  { question: "Apakah angka di kalkulator sudah harga final?", answer: "Belum. Kalkulator memberi kisaran awal. Harga final disepakati setelah kami melihat foto, melakukan survei, atau memastikan kondisi lokasi." },
  { question: "Bagaimana keamanan barang di rumah saya?", answer: "Anggota tim melalui verifikasi identitas dan pelatihan. Kami menyarankan barang berharga disimpan di tempat terkunci, dan tim tidak membuka lemari pribadi tanpa izin." },
  { question: "Apakah saya harus berada di lokasi?", answer: "Untuk kunjungan pertama kami menyarankan ada pemilik atau perwakilan. Untuk jadwal rutin, cara akses dapat disepakati bersama secara tertulis." },
  { question: "Berapa lama sebelumnya saya perlu memesan?", answer: "Idealnya 2–3 hari sebelumnya. Untuk akhir pekan, menjelang hari raya, dan pasca renovasi sebaiknya 1–2 minggu sebelumnya." },
  { question: "Apakah peralatan dan cairan sudah disediakan?", answer: "Ya, peralatan dan cairan standar dibawa oleh tim. Anda cukup menyediakan air, listrik, dan akses ke area yang dikerjakan." },
  { question: "Bagaimana jika hasilnya kurang memuaskan?", answer: "Laporkan maksimal 1×24 jam beserta foto. Bagian yang termasuk ruang lingkup akan dikerjakan ulang tanpa biaya tambahan." },
  { question: "Bisakah jadwal diubah atau dibatalkan?", answer: "Bisa. Mohon kabari paling lambat 24 jam sebelumnya agar tim dapat diatur ulang tanpa biaya pembatalan." },
  { question: "Bagaimana cara pembayarannya?", answer: "Website ini tidak menerima pembayaran online. Cara dan waktu pembayaran dikonfirmasi langsung oleh admin saat penawaran disepakati." },
];
