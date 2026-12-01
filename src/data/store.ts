export type FishCondition = "Hidup" | "Sudah Disembelih & Dibersihkan";

export interface OrderDraft {
  condition: FishCondition;
  weightKg: number;
  customerName?: string;
  note?: string;
}

export const STORE_CONFIG = {
  brandName: "LELEQU",
  tagline: "Lele segar langsung dari kolam",
  heroSubtitle:
    "Pakan full pelet tanpa limbah, daging padat, dan tidak bau tanah. Bisa pesan kondisi hidup atau sudah dibersihkan siap masak.",
  priceRangeLabel: "Rp 20.000 – Rp 22.000",
  priceUnit: "/ kg",
  priceNote: "Harga menyesuaikan ukuran & jumlah pesanan lewat deal WhatsApp.",
  productName: "Lele Konsumsi Segar",
  productSpec: "Isi rata-rata 7–9 ekor/kg • Panen harian",
  heroImage: "/images/lele-scene.svg",
  // Ganti data dummy di bawah ini dengan kontak & lokasi asli kamu
  whatsappNumber: "6281234567890", // Format internasional tanpa tanda + atau 0 di depan
  whatsappDisplay: "+62 812-3456-7890",
  instagramHandle: "@lelequ.id",
  instagramUrl: "https://instagram.com/lelequ.id",
  locationName: "Kolam Budi Daya LELEQU",
  locationAddress: "Jl. Raya Desa Makmur No. 12, Kec. Kebonsari, Kab. Madiun",
  mapsUrl: "https://maps.google.com/?q=Madiun",
  operatingHours: "Setiap Hari • 06.00 – 20.00 WIB",
};

export const HIGHLIGHTS = [
  {
    title: "100% Pakan Pelet",
    description: "Tidak memakai pakan limbah sehingga daging lebih gurih, bersih, dan bebas bau lumpur.",
  },
  {
    title: "Hidup atau Bersih",
    description: "Bisa dibawa hidup untuk stok, atau langsung disembelih dan dibersihkan dari kolam.",
  },
  {
    title: "Timbangan Pas & Deal Jelas",
    description: "Ditimbang langsung saat panen. Pembelian eceran maupun partai warung tetap dilayani.",
  },
];

export const ORDER_STEPS = [
  {
    step: "01",
    title: "Pilih Kondisi & Estimasi Berat",
    description: "Tentukan mau lele hidup atau sudah bersih, lalu atur perkiraan kebutuhan per kilogram.",
  },
  {
    step: "02",
    title: "Cek Ringkasan Konfirmasi",
    description: "Pastikan detail pesanan sudah sesuai sebelum diteruskan ke ruang obrolan penjual.",
  },
  {
    step: "03",
    title: "Deal Harga & Antar di WhatsApp",
    description: "Konfirmasi ketersediaan stok harian, deal harga final, lalu pilih ambil di kolam atau antar.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Awalnya ragu beli online, ternyata sampai rumah ikannya masih pada hidup. Ditimbang juga di depan saya.",
    name: "Pak Slamet",
    role: "Warung Sate — Kebonsari",
  },
  {
    quote:
      "Langganan buat katering tiap pagi. Chat H-1, pagi sudah diantar sebelum jam masak. Belum pernah telat sekalipun.",
    name: "Bu Rina",
    role: "Katering Bu Rina — Dagangan",
  },
  {
    quote:
      "Pesanan 3 kg buat acara RT. Dipotong bersih, tidak bau tanah, dan harganya sesuai yang disepakati di chat.",
    name: "Mas Dimas",
    role: "Pelanggan Rumahan — Sawahan",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Bisa antar ke mana saja?",
    a: "Antar untuk Madiun kota dan sekitarnya (Kebonsari, Dagangan, Sawahan, dan sekitar). Luar kota bisa dikirim lewat ekspedisi hewan atau dijemput langsung di kolam — chat dulu untuk cek ketersediaan.",
  },
  {
    q: "Minimal pesanan berapa?",
    a: "Tidak ada minimal, eceran 1 kg pun dilayani. Untuk warung, katering, atau pembelian partai ada harga khusus — tinggal chat dengan jumlah kebutuhan kamu.",
  },
  {
    q: "Bisa langsung dipotong dan dibersihkan?",
    a: "Bisa. Pilih kondisi “Sudah Disembelih & Dibersihkan” saat mengatur pesanan, atau tulis catatan khusus di WhatsApp — misal filet atau potong ukuran tertentu.",
  },
  {
    q: "Harga Rp 20.000–22.000 itu sudah pasti?",
    a: "Itu kisaran yang menyesuaikan ukuran dan jumlah pesanan. Harga final disepakati langsung di chat WhatsApp sebelum pesanan diproses, jadi tidak ada biaya tersembunyi.",
  },
  {
    q: "Stoknya tersedia setiap hari?",
    a: "Panen dijadwalkan harian, tapi jumlahnya mengikuti hasil panen. Untuk pesanan besar sebaiknya chat H-1 supaya stoknya disiapkan lebih dulu.",
  },
];
