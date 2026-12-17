// Single source of truth for the listing. Edit here; page, metadata, sitemap and JSON-LD all read from it.

const rawUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NEXT_PUBLIC_SITE_URL || "https://rumahmurahcitayam.com";

export const SITE_URL = rawUrl.replace(/\/$/, "");

export const WHATSAPP_DISPLAY = "0857 4245 1546";
export const WHATSAPP_INTL = "6285742451546";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  "Salam, saya [nama], mau tanya soal rumah di Andalusia Cluster No. A2 (dijual Rp399 juta). Apakah masih tersedia?";

export const PROPERTY = {
  shortName: "Rumah Citayam",
  title: "Rumah Dijual Murah di Citayam, Bojonggede – Andalusia Cluster (SHM)",
  description:
    "Rumah 2 kamar di Andalusia Cluster Citayam, Bojonggede. Tanah 89 m², SHM siap transaksi, bisa masuk mobil, dekat Stasiun Citayam, tol dan Cibinong City Mall. Dijual Rp399 juta, bisa nego.",
  address: {
    street: "Andalusia Cluster No. A2, Jl. H. Thoyib",
    locality: "Rw. Panjang, Kecamatan Bojonggede",
    region: "Kabupaten Bogor, Jawa Barat",
    postalCode: "16920",
    country: "ID",
  },
  fullAddress:
    "Andalusia Cluster No. A2, Jl. H. Thoyib, Rw. Panjang, Kecamatan Bojonggede, Kabupaten Bogor, Jawa Barat 16920",
  priceSale: 399_000_000,
  mapsUrl: "https://maps.app.goo.gl/RfMVJfGzoDc3Cssk6",
  images: [
    { src: "/images/areadalam.jpg", alt: "Area dalam rumah dijual di Andalusia Cluster Citayam", label: "Area Dalam" },
    { src: "/images/dapur.jpg", alt: "Dapur luas dengan kitchen set atas", label: "Dapur Luas" },
    { src: "/images/kamar.jpg", alt: "Salah satu kamar tidur rumah Citayam", label: "Kamar Tidur" },
    { src: "/images/kamarmandi.jpg", alt: "Kamar mandi rumah di Bojonggede", label: "Kamar Mandi" },
    { src: "/images/carport.jpg", alt: "Carport dengan kanopi, bisa masuk mobil", label: "Carport + Kanopi" },
    { src: "/images/teras.jpg", alt: "Teras rumah di Andalusia Cluster", label: "Teras Rumah" },
  ],
  specs: [
    { label: "Luas Tanah", value: "89 m²" },
    { label: "Luas Bangunan", value: "±60 m²" },
    { label: "Kamar Tidur", value: "2" },
    { label: "Kamar Mandi", value: "1" },
    { label: "Daya Listrik", value: "2200 W" },
    { label: "Sumber Air", value: "PAM" },
    { label: "Lebar Bangunan", value: "7 meter" },
    { label: "Sertifikat", value: "SHM (on hand)" },
  ],
  features: [
    "Dapur luas dengan kitchen set atas",
    "Pintu samping untuk parkir motor",
    "Carport dengan kanopi",
    "Bisa masuk mobil, akses jalan mudah",
    "Sertifikat SHM sudah on hand, siap transaksi",
  ],
  highlights: [
    { icon: "🚉", text: "±4 km dari Stasiun Citayam" },
    { icon: "🏛️", text: "10 menit ke Pemda Cibinong" },
    { icon: "🛣️", text: "Dekat Tol Citereup/Sentul" },
    { icon: "🛍️", text: "Dekat Cibinong City Mall" },
    { icon: "🏥", text: "Dekat Rumah Sakit CITAMA" },
    { icon: "🏫", text: "Dekat SDIT, SD Negeri & Indomaret" },
  ],
  faqs: [
    {
      q: "Berapa harga rumahnya?",
      a: "Dijual Rp399 juta dan masih bisa nego. Hubungi pemilik langsung via WhatsApp untuk penawaran terbaik.",
    },
    {
      q: "Bagaimana status sertifikatnya?",
      a: "Sertifikat SHM sudah on hand (dipegang pemilik), jadi siap transaksi tanpa menunggu proses pemecahan.",
    },
    {
      q: "Apakah bisa survey lokasi?",
      a: "Bisa. Jadwalkan survey langsung dengan pemilik melalui WhatsApp pada bagian bawah halaman ini.",
    },
    {
      q: "Apakah mobil bisa masuk ke rumah?",
      a: "Ya. Ada carport dengan kanopi dan lebar bangunan 7 meter sehingga mobil bisa masuk dengan mudah.",
    },
    {
      q: "Di mana lokasi persisnya?",
      a: "Andalusia Cluster No. A2, Jl. H. Thoyib, Rw. Panjang, Kecamatan Bojonggede, Kabupaten Bogor, Jawa Barat 16920. Dekat Stasiun Citayam dan Cibinong City Mall.",
    },
  ],
} as const;

export const SALE_PRICE_LABEL = `Rp ${(PROPERTY.priceSale / 1_000_000).toLocaleString("id-ID")} Juta`;
