/**
 * Tahun 2010 dan 2014 mengikuti teks di section Welcome.
 * Isi lainnya contoh, ganti dengan perjalanan usahamu yang sebenarnya.
 */
const milestones = [
  {
    year: "2010",
    title: "Warung Pertama Dibuka",
    description:
      "Berawal dari satu gerobak kecil di Bandung dengan resep keluarga dan satu tujuan: semangkuk mie ayam yang jujur rasanya.",
  },
  {
    year: "2014",
    title: "Cabang Kedua Hadir",
    description:
      "Pelanggan terus bertambah, dan cabang kedua kami buka agar lebih banyak orang bisa menikmati rasa yang sama.",
  },
  {
    year: "2019",
    title: "Layanan Catering",
    description:
      "Kami mulai melayani pesanan untuk acara keluarga, kantor, ulang tahun, dan pernikahan.",
  },
  {
    year: "2024",
    title: "Hadir di 12 Lokasi",
    description:
      "Kini Lentera Rasa melayani pelanggan di banyak daerah, tetap dengan resep dan standar rasa yang sama.",
  },
];

export default function Timeline() {
  return (
    <section
      aria-labelledby="timeline-title"
      className="overflow-hidden bg-[#FFF7EC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1000px]">
        <h2
          id="timeline-title"
          className="text-balance text-center text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          Perjalanan <span className="text-brand-orange">Kami</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-center text-base leading-relaxed text-neutral-600 sm:text-lg">
          Dari satu gerobak kecil sampai jadi langganan banyak keluarga.
        </p>

        <ol className="relative mt-12 space-y-10 before:absolute before:bottom-2 before:left-[27px] before:top-2 before:w-0.5 before:bg-brand-orange/30 md:mt-16 md:before:left-1/2 md:before:-translate-x-1/2">
          {milestones.map((item, index) => (
            <li
              key={item.year}
              className="relative pl-[76px] md:grid md:grid-cols-2 md:gap-20 md:pl-0"
            >
              <span className="absolute left-0 top-0 z-10 flex size-14 items-center justify-center rounded-full bg-brand-orange text-sm font-bold text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] md:left-1/2 md:-translate-x-1/2">
                {item.year}
              </span>

              <div
                className={`rounded-2xl bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.07)] sm:p-7 ${
                  index % 2 === 0 ? "md:col-start-1 md:text-right" : "md:col-start-2"
                }`}
              >
                <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
