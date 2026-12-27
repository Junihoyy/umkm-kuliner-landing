import Image from "next/image";

const coreValues = [
  {
    title: "Rasa Konsisten",
    description: "Cita rasa khas yang selalu sama di setiap sajian.",
    image: "/images/about/about-value-consistent-flavor.svg",
    width: 77,
    height: 61,
  },
  {
    title: "Bahan Berkualitas",
    description: "Menggunakan bahan segar pilihan setiap hari.",
    image: "/images/about/about-value-fresh-ingredients.svg",
    width: 77,
    height: 71,
  },
  {
    title: "Pelayanan Ramah",
    description: "Melayani dengan sepenuh hati agar pelanggan nyaman.",
    image: "/images/about/about-value-friendly-service.svg",
    width: 62,
    height: 70,
  },
];

export default function CoreValues() {
  return (
    <section
      aria-label="Nilai unggulan Lentera Rasa"
      className="bg-[#FFF7EC] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1278px] grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-8">
        {coreValues.map((value) => (
          <article
            key={value.title}
            className="flex items-center gap-5 rounded-2xl bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)] sm:p-7"
          >
            <span className="flex size-[88px] shrink-0 items-center justify-center rounded-2xl bg-brand-orange/10">
              <Image
                src={value.image}
                alt=""
                aria-hidden="true"
                width={value.width}
                height={value.height}
                className="max-h-[60%] w-auto object-contain"
              />
            </span>
            <div>
              <h2 className="text-xl font-bold leading-snug text-foreground">
                {value.title}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-neutral-600">
                {value.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
