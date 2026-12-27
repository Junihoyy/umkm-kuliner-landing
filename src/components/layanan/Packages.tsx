import Image from "next/image";
import { formatRupiah, MIN_PORSI } from "@/lib/catering";

/**
 * Harga per porsi, selaras dengan harga di daftar menu.
 * Isi paket adalah contoh, sesuaikan dengan menu dan harga aslimu.
 */
const packages = [
  {
    name: "Paket Hemat",
    image: "/images/layanan/paket-hemat.png",
    alt: "Semangkuk mie ayam original dengan es teh manis, sambal, dan kerupuk",
    price: 15000,
    cocok: "Rapat, arisan, dan makan siang tim",
    isi: [
      "1 Mie Ayam Original",
      "1 es teh manis",
      "Sambal, saus, dan kerupuk",
    ],
    featured: false,
  },
  {
    name: "Paket Komplit",
    image: "/images/layanan/paket-komplit.png",
    alt: "Mie ayam bakso komplit dengan dua pangsit goreng dan es teh manis",
    price: 22000,
    cocok: "Acara kantor dan syukuran keluarga",
    isi: [
      "1 Mie Ayam Bakso Komplit",
      "2 pangsit goreng",
      "1 es teh manis",
      "Sambal, saus, dan kerupuk",
    ],
    featured: true,
  },
  {
    name: "Paket Spesial",
    image: "/images/layanan/paket-spesial.png",
    alt: "Mie ayam dengan pangsit goreng, ceker, dan es jeruk",
    price: 28000,
    cocok: "Ulang tahun, pernikahan, dan event",
    isi: [
      "1 mie ayam pilihan dari semua varian",
      "1 pangsit goreng dan 1 ceker",
      "1 minuman pilihan: es teh atau es jeruk",
      "Sambal, saus, dan kerupuk",
    ],
    featured: false,
  },
];

export default function Packages() {
  return (
    <section
      aria-labelledby="paket-title"
      className="overflow-hidden bg-[#FFF7EC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]"
    >
      <div className="mx-auto max-w-[1278px]">
        <div className="max-w-[640px]">
          <h2
            id="paket-title"
            className="text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Paket per <span className="text-brand-orange">porsi</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
            Harga tertera per porsi, minimal {MIN_PORSI} porsi, belum termasuk
            ongkir. Mau tukar menu atau tambah topping? Tulis di catatan saat
            meminta penawaran.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {packages.map((pkg) => (
            <li
              key={pkg.name}
              className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.07)] ${
                pkg.featured ? "border-4 border-brand-orange/40" : "border-4 border-transparent"
              }`}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={pkg.image}
                  alt={pkg.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                  {pkg.name}
                </h3>
                <p className="mt-1 text-sm text-neutral-500">{pkg.cocok}</p>

                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold text-chocolate">
                    {formatRupiah(pkg.price)}
                  </span>
                  <span className="text-base text-neutral-500">/ porsi</span>
                </p>

                <ul className="mt-5 flex-1 list-disc space-y-2 border-t border-neutral-200 pt-5 pl-5 text-base text-neutral-700 marker:text-brand-orange">
                  {pkg.isi.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
