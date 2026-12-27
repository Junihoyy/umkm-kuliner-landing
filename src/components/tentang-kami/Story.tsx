import Image from "next/image";

const storyPhotos = [
  {
    src: "/images/about/about-story-storefront.png",
    alt: "Tampak depan restoran Lentera Rasa",
    position:
      "left-0 top-0 w-[52%] rounded-bl-[48px] rounded-tr-[48px] sm:rounded-bl-[64px] sm:rounded-tr-[64px] lg:rounded-bl-[80px] lg:rounded-tr-[80px]",
  },
  {
    src: "/images/about/about-story-chicken-noodles.png",
    alt: "Semangkuk mie ayam khas Lentera Rasa",
    position:
      "left-[56%] top-[12%] w-[38%] rounded-br-[36px] rounded-tl-[36px] sm:rounded-br-[52px] sm:rounded-tl-[52px] lg:rounded-br-[80px] lg:rounded-tl-[80px]",
  },
  {
    src: "/images/about/about-story-mushroom-noodles.png",
    alt: "Mie ayam jamur dengan topping pilihan",
    position:
      "left-[6%] top-[50.4%] w-[38%] rounded-br-[36px] rounded-tl-[36px] sm:rounded-br-[52px] sm:rounded-tl-[52px] lg:rounded-br-[80px] lg:rounded-tl-[80px]",
  },
  {
    src: "/images/about/about-story-restaurant-team.png",
    alt: "Tim Lentera Rasa melayani pelanggan di restoran",
    position:
      "left-[48%] top-[50.4%] w-[52%] rounded-bl-[48px] rounded-tr-[48px] sm:rounded-bl-[64px] sm:rounded-tr-[64px] lg:rounded-bl-[80px] lg:rounded-tr-[80px]",
  },
];

export default function Story() {
  return (
    <section className="overflow-hidden bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-[1278px] items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 xl:grid-cols-[minmax(0,491px)_minmax(0,671px)] xl:gap-x-24">
        <div
          role="group"
          aria-label="Kolase restoran dan menu Lentera Rasa"
          className="relative isolate mx-auto aspect-[491/548] w-full max-w-[491px]"
        >
          {storyPhotos.map((photo) => (
            <div
              key={photo.src}
              className={`absolute aspect-square overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.12)] ${photo.position}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 40vw, (max-width: 1280px) 28vw, 272px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-[671px]">
          <h2 className="max-w-[560px] text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Cerita di Balik Semangkuk{" "}
            <span className="text-brand-orange">Mie Ayam</span>
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
            <p>
              Kami memulai perjalanan ini dari usaha kecil dengan satu tujuan
              sederhana: menyajikan mie ayam yang hangat, lezat, dan konsisten
              di setiap mangkuk. Menggunakan bahan pilihan dan racikan bumbu
              khas, kami menjaga kualitas rasa agar setiap pelanggan
              mendapatkan pengalaman makan yang sama, dari suapan pertama
              hingga terakhir.
            </p>
            <p>
              Seiring waktu, kepercayaan pelanggan menjadi semangat bagi kami
              untuk terus berkembang. Hingga hari ini, kami tetap berkomitmen
              menghadirkan mie ayam dengan cita rasa yang jujur, pelayanan
              ramah, dan suasana yang membuat siapa pun merasa nyaman untuk
              kembali.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
