import Link from "next/link";
import type { Metadata } from "next";
import MenuGrid from "@/components/menu-kami/MenuGrid";
import Layanan from "@/components/home/Layanan";
import Testimoni from "@/components/home/Testimoni";

export const metadata: Metadata = {
  title: "Menu Kami | Lentera Rasa",
  description:
    "Daftar menu mie ayam Lentera Rasa: klasik, bakso, pangsit, dan pedas, disajikan hangat dengan rasa khas.",
};

export default function MenuKamiPage() {
  return (
    <main>
      <section
        aria-labelledby="menu-title"
        className="relative isolate mt-[104px] flex h-[360px] items-center justify-center overflow-hidden bg-chocolate sm:mt-[112px] sm:h-[420px] lg:mt-[135px] lg:h-[460px]"
      >
        {/* Dekorasi lingkaran, tanpa file gambar tambahan */}
        <div
          aria-hidden="true"
          className="absolute -left-24 -top-24 -z-10 size-[320px] rounded-full bg-brand-orange/25 sm:size-[420px]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -right-20 -z-10 size-[360px] rounded-full bg-brand-orange sm:size-[480px]"
        />

        <div className="mx-auto flex w-full max-w-[760px] flex-col items-center px-5 text-center sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm sm:mb-5">
            <ol className="flex items-center justify-center gap-2 text-white/70">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-white">
                Menu Kami
              </li>
            </ol>
          </nav>

          <h1
            id="menu-title"
            className="text-balance text-[clamp(2.5rem,5.84vw,6.125rem)] font-bold leading-[1.02] tracking-tight text-white"
          >
            Menu Kami
          </h1>
          <p className="mt-4 max-w-[557px] text-pretty text-sm leading-6 text-neutral-soft sm:mt-5 sm:text-base sm:leading-7 lg:text-xl">
            Dari yang klasik sampai yang pedas, semua dimasak dengan bahan
            segar dan bumbu khas kami.
          </p>
        </div>
      </section>

      <MenuGrid />
      <Layanan />
      <Testimoni />
    </main>
  );
}
