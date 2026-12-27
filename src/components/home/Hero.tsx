import Image from "next/image";
import Button from "@/components/ui/Button";

/**
 * Partikel dekorasi dibuat dari <span> CSS, bukan 15 file SVG.
 */
const particles = [
  { position: "left-[10%] top-[13%]", size: "size-3.5", tone: "bg-chocolate" },
  { position: "left-[35%] top-[5%]", size: "size-2.5", tone: "bg-chocolate" },
  { position: "left-[73%] top-[9%]", size: "size-2", tone: "bg-chocolate" },
  { position: "right-[8%] top-[24%]", size: "size-2", tone: "bg-chocolate" },
  { position: "right-[2%] top-[54%]", size: "size-2", tone: "bg-white" },
  { position: "left-[82%] bottom-[10%]", size: "size-3", tone: "bg-chocolate" },
  { position: "left-[58%] bottom-[8%]", size: "size-2", tone: "bg-white" },
  { position: "left-[47%] top-[72%]", size: "size-2.5", tone: "bg-white" },
  { position: "left-[12%] top-[44%]", size: "size-3", tone: "bg-chocolate" },
  { position: "left-[20%] bottom-[15%]", size: "size-2", tone: "bg-chocolate" },
  { position: "right-[15%] top-[38%]", size: "size-2.5", tone: "bg-white" },
  { position: "right-[20%] bottom-[20%]", size: "size-2", tone: "bg-chocolate" },
];

const customers = [
  "/images/home/pelanggan-1.png",
  "/images/home/pelanggan-2.png",
  "/images/home/pelanggan-3.png",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-white pt-28 lg:pt-0"
    >
      <div className="relative mx-auto grid max-w-[1678px] items-center gap-10 px-5 pb-16 sm:px-8 lg:min-h-[780px] lg:grid-cols-2 lg:gap-0 lg:px-12 lg:pb-0 lg:pt-24 xl:px-[100px]">
        {/* ===== Kolom kiri: teks ===== */}
        <div className="relative z-10 max-w-[775px]">
          <h1 className="font-display text-[clamp(3.1rem,6vw,6.1rem)] leading-[1.04] tracking-[-0.045em] text-chocolate">
            Mie Ayam Favorit untuk{" "}
            <span className="text-brand-orange">Setiap Lapar!</span>
          </h1>

          <p className="mt-5 max-w-[700px] text-base leading-relaxed text-neutral-500 sm:text-lg lg:text-[1.35rem]">
            Disajikan hangat dengan topping ayam berlimpah dan rasa gurih yang
            pas di lidah.
          </p>

          <Button href="#menu" className="mt-7 min-h-14 px-8 text-base">
            Pesan Sekarang
          </Button>

          {/* Social proof */}
          <div className="mt-12 flex items-center gap-4 lg:mt-16">
            <div className="flex shrink-0 items-center pl-1">
              {customers.map((src, index) => (
                <Image
                  key={src}
                  src={src}
                  alt={`Pelanggan Lentera Rasa ${index + 1}`}
                  width={56}
                  height={56}
                  className="-ml-2 h-12 w-12 rounded-full border-2 border-white object-cover first:ml-0 sm:h-14 sm:w-14"
                />
              ))}
            </div>
            <div>
              <p className="font-medium text-chocolate sm:text-lg">
                Disukai Banyak Pelanggan
              </p>
              <div className="mt-1 flex items-center gap-2">
                <Image
                  src="/images/icons/icon-star.svg"
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                />
                <span className="font-semibold text-chocolate">4.8</span>
                <span className="text-sm text-neutral-500">(18.5k Review)</span>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Kolom kanan: visual ===== */}
        <div className="relative mx-auto aspect-square w-full max-w-[480px] lg:justify-self-center">
          {/* Blob oranye (desktop): setengah lingkaran konsentris dengan mangkuk.
              Tingginya (104%) disamakan dengan tinggi konten kiri (h1 sampai rating),
              dan sisi kirinya menjauh dari teks. */}
          <div
            aria-hidden="true"
            className="absolute left-[-2%] top-1/2 hidden h-[104%] w-[100vw] -translate-y-1/2 rounded-l-full bg-brand-orange lg:block"
          />

          {/* Lingkaran oranye (mobile) */}
          <div
            aria-hidden="true"
            className="absolute inset-[4%] rounded-full bg-brand-orange lg:hidden"
          />

          <div className="absolute inset-[2%] overflow-hidden rounded-full lg:overflow-visible">
            <Image
              src="/images/home/hero-mie-ayam.png"
              alt="Semangkuk mie ayam hangat dengan topping ayam, sayuran, dan telur"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 42vw"
              className="z-10 object-contain"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[7%] z-20 rounded-full border-[7px] border-white/80 bg-white/10 shadow-[0_4px_4px_rgba(0,0,0,0.18)] backdrop-blur-[1px]"
            />
          </div>

          {particles.map((p, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`absolute z-30 rounded-full ${p.position} ${p.size} ${p.tone}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}