import Image from "next/image";
import Link from "next/link";
import { layanan } from "@/lib/data";

export default function Layanan() {
  return (
    <section
      id="layanan"
      className="scroll-mt-20 overflow-hidden bg-[#FFF7EC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]"
    >
      <div className="mx-auto max-w-[1478px]">
        <h2 className="mx-auto max-w-[820px] text-balance text-center text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
          <span className="text-brand-orange">Layanan</span> Mie Ayam untuk{" "}
          <span className="text-brand-orange">Berbagai Acara</span>
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-7">
          {layanan.map((item) => (
            <article
              key={item.title}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image
                  src={item.image}
                  alt={`${item.title} bersama Lentera Rasa`}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 22vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {item.description}
                </p>
                <Link
                  href="#kontak"
                  className="mt-5 inline-flex items-center gap-2 pt-1 text-sm font-semibold text-chocolate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange sm:mt-auto sm:text-base"
                >
                  Tanya Layanan
                  <span
                    aria-hidden="true"
                    className="text-brand-orange transition duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}