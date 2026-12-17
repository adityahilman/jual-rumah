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

const quickFacts = [
  ["Luas Tanah", "89 m²"],
  ["Kamar Tidur", "2"],
  ["Kamar Mandi", "1"],
  ["Sertifikat", "SHM"],
];

const navLinks = [
  ["Keunggulan", "#keunggulan"],
  ["Galeri", "#galeri"],
  ["Spesifikasi", "#spesifikasi"],
  ["Lokasi", "#lokasi"],
  ["FAQ", "#faq"],
];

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

function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-700">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
        {title}
      </h2>
      {children ? <p className="mt-3 text-base leading-relaxed text-gray-600">{children}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />

      {/* Navbar */}
      <nav className="sticky top-0 z-40 border-b border-gray-200/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="#" className="flex items-center gap-2 font-bold tracking-tight text-gray-900">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-green-600 text-sm text-white">
              RC
            </span>
            <span className="hidden sm:inline">{PROPERTY.shortName}</span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-green-700">
                {label}
              </a>
            ))}
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 sm:inline-flex"
          >
            Chat Pemilik
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative isolate flex min-h-[620px] items-center overflow-hidden">
        <Image
          src="/images/areadalam.jpg"
          alt="Rumah dijual di Andalusia Cluster, Citayam Bojonggede"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/60 to-black/85" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-16 text-white sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full bg-green-500/95 px-4 py-1.5 text-xs font-bold uppercase tracking-wider shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            Rumah Dijual · SHM
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Rumah Murah di Citayam, Bojonggede
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-100">
            Andalusia Cluster No. A2 — lokasi strategis, bisa masuk mobil, sertifikat SHM siap
            transaksi. Harga di bawah pasaran dan masih bisa nego.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <div className="rounded-2xl bg-white/10 px-6 py-4 ring-1 ring-white/15 backdrop-blur-md">
              <p className="text-xs font-medium uppercase tracking-wide text-green-200">Harga Jual</p>
              <p className="mt-1 text-3xl font-bold tracking-tight">{SALE_PRICE_LABEL}</p>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-green-400/50 px-6 py-4">
              <p className="text-xs font-medium uppercase tracking-wide text-green-200">Nego sampai jadi</p>
              <p className="mt-1 text-2xl font-bold tracking-tight">Bisa Nego</p>
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              id="whatsapp-contact-button"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-green-950/30 transition hover:-translate-y-0.5 hover:bg-green-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              💬 Chat Pemilik via WhatsApp
            </a>
            <a
              href={PROPERTY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-8 py-4 text-base font-semibold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              🗺️ Lihat Lokasi
            </a>
          </div>
        </div>
      </header>

      {/* Quick facts */}
      <div className="relative z-10 mx-auto -mt-10 max-w-5xl px-4">
        <dl className="grid grid-cols-2 divide-gray-200 rounded-2xl border border-gray-100 bg-white shadow-lg shadow-gray-900/5 sm:grid-cols-4 sm:divide-x">
          {quickFacts.map(([label, value]) => (
            <div key={label} className="px-5 py-5 text-center">
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</dt>
              <dd className="mt-1 text-xl font-bold tracking-tight text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <main className="mx-auto max-w-6xl px-4 pb-8 pt-16 sm:pt-20">
        {/* Highlights */}
        <section aria-labelledby="keunggulan" className="scroll-mt-20">
          <SectionHeading id="keunggulan" eyebrow="Keunggulan" title="Kenapa Rumah Ini Layak Dibeli">
            Lokasi sudah ramai dan dekat ke semua fasilitas penting di Citayam–Cibinong.
          </SectionHeading>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROPERTY.highlights.map((h) => (
              <li
                key={h.text}
                className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-green-200 hover:shadow-md"
              >
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-green-50 text-2xl transition group-hover:bg-green-100"
                  aria-hidden="true"
                >
                  {h.icon}
                </span>
                <span className="font-medium leading-snug text-gray-700">{h.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery */}
        <section aria-labelledby="galeri" className="mt-20 scroll-mt-20">
          <SectionHeading id="galeri" eyebrow="Foto" title="Galeri Rumah">
            Klik foto untuk memperbesar. Geser atau gunakan tombol panah untuk melihat foto lainnya.
          </SectionHeading>
          <div className="mt-8">
            <Gallery photos={PROPERTY.images} />
          </div>
        </section>

        {/* Specs + features */}
        <section aria-labelledby="spesifikasi" className="mt-20 scroll-mt-20">
          <SectionHeading id="spesifikasi" eyebrow="Detail" title="Spesifikasi Properti" />
          <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {PROPERTY.specs.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">{s.label}</dt>
                <dd className="mt-1 text-lg font-bold tracking-tight text-gray-900">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-lg font-bold tracking-tight text-gray-900">Fitur &amp; Fasilitas</h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROPERTY.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-gray-700">
                  <span
                    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-green-100 text-xs font-bold text-green-700"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Price */}
        <section aria-labelledby="harga" className="mt-20 scroll-mt-20">
          <SectionHeading id="harga" eyebrow="Harga" title="Harga Penawaran" />
          <div className="mt-8 max-w-xl overflow-hidden rounded-2xl border border-green-200 bg-white shadow-sm ring-1 ring-green-600/5">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-green-50 px-6 py-5 sm:px-8">
              <div>
                <p className="text-sm font-semibold text-green-700">Dijual</p>
                <p className="mt-1 text-4xl font-bold tracking-tight text-green-700">
                  {SALE_PRICE_LABEL}
                </p>
              </div>
              <span className="rounded-full bg-green-600 px-4 py-1.5 text-sm font-semibold text-white">
                Bisa Nego
              </span>
            </div>
            <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="text-gray-600">Hubungi pemilik langsung untuk penawaran terbaik.</p>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                Tanya Harga
              </a>
            </div>
          </div>
        </section>

        {/* Location */}
        <section aria-labelledby="lokasi" className="mt-20 scroll-mt-20">
          <SectionHeading id="lokasi" eyebrow="Lokasi" title="Lokasi Rumah" />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-lg font-semibold text-gray-900">Andalusia Cluster (No. A2)</p>
              <address className="mt-3 not-italic leading-relaxed text-gray-600">
                Jl. H. Thoyib, Rw. Panjang, Kecamatan Bojonggede,
                <br />
                Kabupaten Bogor, Jawa Barat 16920
              </address>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={PROPERTY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  🗺️ Buka di Google Maps
                </a>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  💬 Jadwalkan Survey
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <iframe
                title="Peta lokasi rumah Andalusia Cluster Citayam"
                src={mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 md:h-full"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq" className="mt-20 scroll-mt-20">
          <SectionHeading id="faq" eyebrow="FAQ" title="Pertanyaan yang Sering Ditanyakan" />
          <div className="mt-8 space-y-3">
            {PROPERTY.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition open:border-green-200 open:shadow-md sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-gray-900 marker:hidden">
                  <span>{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-50 text-green-700 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-20 overflow-hidden rounded-3xl bg-linear-to-br from-green-600 via-emerald-700 to-teal-800 px-6 py-12 text-center text-white shadow-2xl shadow-green-900/20 sm:px-12 sm:py-16">
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            Tertarik? Hubungi Pemilik Sekarang!
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-green-100">
            Chat langsung dengan pemilik untuk informasi detail, jadwal survey, atau negosiasi
            harga. Rumah siap dilihat kapan saja.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-lg font-bold text-green-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-green-50"
          >
            💬 WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <p className="mt-5 text-sm text-green-100">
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
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-green-700/60 bg-green-600/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl bg-white py-3 text-center text-sm font-bold text-green-700 shadow"
        >
          💬 Chat WhatsApp — {SALE_PRICE_LABEL} (Nego)
        </a>
      </div>
    </div>
  );
}
