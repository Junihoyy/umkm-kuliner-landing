import Image from "next/image";
import { informasiRestoran } from "@/lib/data";

export default function Welcome() {
  return (
    <section
      id="tentang-kami"
      className="scroll-mt-20 overflow-hidden bg-[#FFF7EC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[70px]"
    >
      <div className="mx-auto flex max-w-[1244px] flex-col items-center gap-12">
        <div className="relative flex w-full flex-col items-center text-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 left-1/2 z-0 -translate-x-1/2 -rotate-6 select-none whitespace-nowrap font-handwriting text-4xl text-red-700/15 sm:-top-8 sm:text-6xl lg:text-7xl"
          >
            Mie Ayam
          </span>
          <h2 className="relative z-10 mt-8 text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Welcome to <span className="text-brand-orange">Lentera Rasa</span>
          </h2>
          <p className="relative z-10 mt-5 max-w-[814px] text-pretty text-sm leading-relaxed text-neutral-600 sm:text-base lg:text-lg">
            Berawal pada 2010, kami tumbuh bersama pelanggan. Pada 2014, cabang
            kedua hadir, hingga akhirnya kami melayani pelanggan di banyak
            daerah.
          </p>
        </div>

        <div className="grid w-full gap-5 md:grid-cols-3">
          {informasiRestoran.map((info, index) => (
            <article
              key={info.label}
              className={`flex flex-col items-center rounded-2xl border-4 bg-white px-5 py-7 text-center shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)] ${
                index === 1 ? "border-brand-orange/25" : "border-transparent"
              }`}
            >
              <Image
                src={info.icon}
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
                className="size-10"
              />
              <p className="mt-4 text-base font-semibold text-foreground sm:text-lg">
                {info.value}
              </p>
              <p className="mt-1 text-sm text-neutral-500">{info.label}</p>
            </article>
          ))}
        </div>

        <Image
          src="/images/ui/section-wave.svg"
          alt=""
          aria-hidden="true"
          width={627}
          height={44}
          className="h-auto w-full max-w-[627px]"
        />
      </div>
    </section>
  );
}