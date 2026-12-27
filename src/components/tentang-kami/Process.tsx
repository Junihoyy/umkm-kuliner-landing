import Image from "next/image";

const steps = [
  {
    title: "Bahan Segar Pilihan",
    description: "Ayam, sayur, dan bumbu dipilih segar setiap pagi.",
    image: "/images/about/proses-bahan.png",
    alt: "Bahan segar untuk mie ayam: ayam, sawi, bawang, dan telur",
  },
  {
    title: "Mie Dibuat Setiap Hari",
    description: "Mie direbus pas matang agar kenyal dan tidak lembek.",
    image: "/images/about/proses-mie.png",
    alt: "Mie kuning segar yang baru diangkat dari rebusan",
  },
  {
    title: "Kuah Direbus Perlahan",
    description: "Kaldu ayam dimasak pelan hingga gurihnya meresap.",
    image: "/images/about/proses-kuah.png",
    alt: "Panci besar berisi kaldu ayam yang mengepul",
  },
  {
    title: "Disajikan Hangat",
    description: "Setiap mangkuk dirakit saat dipesan, langsung ke mejamu.",
    image: "/images/about/proses-sajian.png",
    alt: "Semangkuk mie ayam hangat siap disajikan",
  },
];

export default function Process() {
  return (
    <section
      aria-labelledby="process-title"
      className="overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1278px]">
        <h2
          id="process-title"
          className="mx-auto max-w-[760px] text-balance text-center text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          Dari Dapur Kami ke{" "}
          <span className="text-brand-orange">Mangkukmu</span>
        </h2>

        <ol className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col items-center text-center">
              {/* Bentuk arch, sama dengan kartu menu favorit */}
              <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-b-2xl rounded-t-full bg-brand-orange shadow-[0_6px_18px_rgba(0,0,0,0.12)]">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 280px"
                  className="object-cover object-[50%_65%]"
                />
              </div>
              <span className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
                Langkah {index + 1}
              </span>
              <h3 className="mt-2 text-xl font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[260px] text-base leading-relaxed text-neutral-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
