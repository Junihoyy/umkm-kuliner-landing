import Image from "next/image";
import Link from "next/link";
import { layanan } from "@/lib/data";

/**
 * Detail per layanan. Kuncinya harus sama dengan `title` di lib/data.
 * Isi di sini contoh, sesuaikan dengan layananmu.
 */
const details: Record<
  string,
  { porsi: string; cocok: string; termasuk: string[] }
> = {
  Catering: {
    porsi: "20 – 300 porsi",
    cocok: "Rapat, seminar, makan siang tim, dan acara kantor.",
    termasuk: [
      "Mie, topping, kuah, dan sambal dikemas terpisah",
      "Sendok, garpu, dan tisu",
      "Pengantaran tepat waktu sesuai jam makan",
    ],
  },
  "Ulang Tahun": {
    porsi: "20 – 100 porsi",
    cocok: "Syukuran, arisan, dan ulang tahun di rumah atau kantor.",
    termasuk: [
      "Mangkuk kecil untuk anak atau porsi reguler",
      "Pilihan topping tambahan: bakso, pangsit, ceker",
      "Bisa dipadukan dengan paket minuman",
    ],
  },
  "Acara Pernikahan": {
    porsi: "100 – 500 porsi",
    cocok: "Resepsi dan syukuran pernikahan dengan stan prasmanan.",
    termasuk: [
      "Stan mie diracik langsung di lokasi",
      "Staf racik, kompor portabel, dan panci kuah",
      "Mangkuk dan peralatan makan untuk tamu",
    ],
  },
  Event: {
    porsi: "30 – 500 porsi",
    cocok: "Bazar, gathering komunitas, dan acara kampus atau sekolah.",
    termasuk: [
      "Pilih format box atau stan sesuai tempat",
      "Menu disesuaikan dengan anggaran per porsi",
      "Koordinasi jadwal dan titik antar dengan panitia",
    ],
  },
};

export default function ServiceList() {
  return (
    <section
      aria-labelledby="layanan-title"
      className="overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]"
    >
      <div className="mx-auto max-w-[1278px]">
        <h2
          id="layanan-title"
          className="max-w-[640px] text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          Pilih layanan sesuai{" "}
          <span className="text-brand-orange">acaramu</span>
        </h2>

        <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-20">
          {layanan.map((item, index) => {
            const info = details[item.title];
            const reversed = index % 2 === 1;
            return (
              <article
                key={item.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} oleh Lentera Rasa`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 560px"
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-600 sm:text-lg">
                    {item.description}
                  </p>

                  {info ? (
                    <dl className="mt-6 space-y-4 text-base">
                      <div className="flex gap-4">
                        <dt className="w-28 shrink-0 font-semibold text-chocolate">
                          Jumlah
                        </dt>
                        <dd className="text-neutral-700">{info.porsi}</dd>
                      </div>
                      <div className="flex gap-4">
                        <dt className="w-28 shrink-0 font-semibold text-chocolate">
                          Cocok untuk
                        </dt>
                        <dd className="text-neutral-700">{info.cocok}</dd>
                      </div>
                      <div className="flex gap-4">
                        <dt className="w-28 shrink-0 font-semibold text-chocolate">
                          Termasuk
                        </dt>
                        <dd>
                          <ul className="list-disc space-y-1 pl-5 text-neutral-700 marker:text-brand-orange">
                            {info.termasuk.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    </dl>
                  ) : null}

                  <Link
                    href={`/layanan?acara=${encodeURIComponent(item.title)}#pesan`}
                    className="mt-8 inline-flex min-h-12 items-center rounded-full bg-brand-orange px-7 text-base font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                  >
                    Minta penawaran {item.title}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
