import type { Metadata } from "next";
import Image from "next/image";
import Gallery from "./components/Gallery";
import {
  DEFAULT_WA_MESSAGE,
  PROPERTY,
  SALE_PRICE_LABEL,
  SITE_URL,
  WHATSAPP_DISPLAY,
  whatsappUrl,
} from "./lib/property";

export const metadata: Metadata = {
  description: PROPERTY.description,
};

const waLink = whatsappUrl(DEFAULT_WA_MESSAGE);
const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(PROPERTY.fullAddress)}&output=embed`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  name: PROPERTY.title,
  description: PROPERTY.description,
  url: SITE_URL,
  image: PROPERTY.images.map((i) => `${SITE_URL}${i.src}`),
  about: {
    "@type": "SingleFamilyResidence",
    name: "Rumah 2 Kamar Andalusia Cluster No. A2",
    numberOfBedrooms: 2,
    numberOfBathroomsTotal: 1,
    address: {
      "@type": "PostalAddress",
      streetAddress: PROPERTY.address.street,
      addressLocality: PROPERTY.address.locality,
      addressRegion: PROPERTY.address.region,
      postalCode: PROPERTY.address.postalCode,
      addressCountry: PROPERTY.address.country,
    },
  },
  offers: {
    "@type": "Offer",
    price: PROPERTY.priceSale,
    priceCurrency: "IDR",
    availability: "https://schema.org/InStock",
    url: SITE_URL,
    seller: {
      "@type": "Person",
      name: "Pemilik Rumah",
      telephone: "+62 857 4245 1546",
    },
  },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PROPERTY.faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <header className="relative isolate flex min-h-[600px] items-center overflow-hidden">
        <Image
          src="/images/areadalam.jpg"
          alt="Rumah dijual di Andalusia Cluster, Citayam Bojonggede"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/75 via-black/65 to-black/85" />
        <div className="relative mx-auto w-full max-w-5xl px-4 py-16 text-white">
          <span className="inline-block rounded-full bg-green-500/90 px-4 py-1 text-sm font-semibold tracking-wide">
            Rumah Dijual
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
            Rumah Murah di Citayam, Bojonggede
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-100">
            Andalusia Cluster No. A2 — lokasi strategis, bisa masuk mobil, sertifikat SHM siap
            transaksi. Harga di bawah pasaran dan masih bisa nego.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="rounded-xl bg-white/10 px-5 py-3 backdrop-blur">
              <p className="text-sm text-green-200">Harga Jual</p>
              <p className="text-2xl font-bold">{SALE_PRICE_LABEL}</p>
            </div>
            <div className="rounded-xl border border-green-400/60 px-5 py-3">
              <p className="text-sm text-green-200">Nego sampai jadi</p>
              <p className="text-2xl font-bold">Bisa Nego</p>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              id="whatsapp-contact-button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-500 px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-green-600"
            >
              💬 Chat Pemilik via WhatsApp
            </a>
            <a
              href={PROPERTY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 px-8 py-4 text-lg font-semibold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20"
            >
              🗺️ Lihat Lokasi
            </a>
          </div>
        </div>
      </header>

      {/* Quick facts */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-4 py-5 text-center sm:grid-cols-4">
          {[
            ["Luas Tanah", "89 m²"],
            ["Kamar Tidur", "2"],
            ["Kamar Mandi", "1"],
            ["Sertifikat", "SHM"],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
              <p className="text-lg font-bold text-gray-800">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-12">
        {/* Highlights */}
        <section aria-labelledby="keunggulan">
          <h2 id="keunggulan" className="text-2xl font-bold text-gray-900 sm:text-3xl">
            ✨ Kenapa Rumah Ini Layak Dibeli
          </h2>
          <p className="mt-2 text-gray-600">
            Lokasi sudah ramai dan dekat ke semua fasilitas penting di Citayam–Cibinong.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROPERTY.highlights.map((h) => (
              <li
                key={h.text}
                className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
              >
                <span className="text-2xl" aria-hidden="true">
                  {h.icon}
                </span>
                <span className="font-medium text-gray-700">{h.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery */}
        <section aria-labelledby="galeri" className="mt-16">
          <h2 id="galeri" className="text-2xl font-bold text-gray-900 sm:text-3xl">
            📸 Galeri Foto
          </h2>
          <p className="mt-2 text-gray-600">Klik foto untuk memperbesar.</p>
          <div className="mt-6">
            <Gallery photos={PROPERTY.images} />
          </div>
        </section>

        {/* Specs + features */}
        <section aria-labelledby="spesifikasi" className="mt-16">
          <h2 id="spesifikasi" className="text-2xl font-bold text-gray-900 sm:text-3xl">
            🏠 Spesifikasi Properti
          </h2>
          <dl className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {PROPERTY.specs.map((s) => (
              <div key={s.label} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <dt className="text-sm text-gray-500">{s.label}</dt>
                <dd className="text-lg font-bold text-gray-800">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-gray-800">Fitur &amp; Fasilitas</h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {PROPERTY.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-gray-700">
                  <span className="font-bold text-green-600" aria-hidden="true">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Price */}
        <section aria-labelledby="harga" className="mt-16">
          <h2 id="harga" className="text-2xl font-bold text-gray-900 sm:text-3xl">
            💰 Harga
          </h2>
          <div className="mt-6">
            <div className="max-w-md rounded-xl border-2 border-green-500 bg-green-50 p-6">
              <p className="text-sm font-semibold text-green-700">Dijual</p>
              <p className="mt-1 text-4xl font-bold text-green-700">{SALE_PRICE_LABEL}</p>
              <p className="mt-2 text-gray-600">💬 Bisa nego — hubungi pemilik langsung</p>
            </div>
          </div>
        </section>

        {/* Location */}
        <section aria-labelledby="lokasi" className="mt-16">
          <h2 id="lokasi" className="text-2xl font-bold text-gray-900 sm:text-3xl">
            📍 Lokasi
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <p className="text-lg font-semibold text-gray-800">Andalusia Cluster (No. A2)</p>
              <address className="mt-2 not-italic text-gray-600">
                Jl. H. Thoyib, Rw. Panjang, Kecamatan Bojonggede,
                <br />
                Kabupaten Bogor, Jawa Barat 16920
              </address>
              <a
                href={PROPERTY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block rounded-lg bg-blue-500 px-5 py-2 font-medium text-white transition hover:bg-blue-600"
              >
                🗺️ Buka di Google Maps
              </a>
            </div>
            <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm">
              <iframe
                title="Peta lokasi rumah Andalusia Cluster Citayam"
                src={mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 md:h-full"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq" className="mt-16">
          <h2 id="faq" className="text-2xl font-bold text-gray-900 sm:text-3xl">
            ❓ Pertanyaan yang Sering Ditanyakan
          </h2>
          <div className="mt-6 space-y-3">
            {PROPERTY.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <summary className="cursor-pointer list-none font-semibold text-gray-800 marker:hidden">
                  <span className="mr-2 text-green-600 group-open:hidden">+</span>
                  <span className="mr-2 hidden text-green-600 group-open:inline">−</span>
                  {f.q}
                </summary>
                <p className="mt-3 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-16 rounded-2xl bg-linear-to-r from-green-600 to-emerald-700 p-8 text-center text-white shadow-lg sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Tertarik? Hubungi Pemilik Sekarang!
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-green-100">
            Chat langsung dengan pemilik untuk informasi detail, jadwal survey, atau negosiasi
            harga. Rumah siap dilihat kapan saja.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-lg bg-white px-8 py-4 text-lg font-bold text-green-700 shadow transition hover:bg-green-50"
          >
            💬 WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <p className="mt-4 text-sm text-green-100">
            ⚠️ Chat only — hubungi langsung pemilik rumah
          </p>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-gray-200 pt-6 text-sm text-gray-500">
          <p>
            {PROPERTY.fullAddress} · Dijual {SALE_PRICE_LABEL} (nego)
          </p>
        </footer>
      </main>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-green-700 bg-green-600 p-3 sm:hidden">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-lg bg-white py-3 text-center font-bold text-green-700"
        >
          💬 Chat WhatsApp — {SALE_PRICE_LABEL} (Nego)
        </a>
      </div>
    </div>
  );
}
