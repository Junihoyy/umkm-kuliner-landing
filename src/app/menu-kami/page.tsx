import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import MenuNav from "@/components/menu-kami/MenuNav";
import MenuSection from "@/components/menu-kami/MenuSection";
import MenuCta from "@/components/menu-kami/MenuCta";
import { menuReguler, menuPelengkap, menuMinuman } from "@/lib/data";

export const metadata: Metadata = {
  title: "Menu Kami",
  description:
    "Menu lengkap Lentera Rasa: mie ayam, pelengkap, dan minuman. Disajikan hangat dengan rasa khas.",
};

const tabs = [
  { id: "mie-ayam", label: "Mie Ayam", count: menuReguler.length },
  { id: "pelengkap", label: "Pelengkap", count: menuPelengkap.length },
  { id: "minuman", label: "Minuman", count: menuMinuman.length },
];

export default function MenuKamiPage() {
  return (
    <main>
      <section
        aria-labelledby="menu-title"
        className="relative isolate mt-[104px] flex h-[420px] items-center justify-center overflow-hidden sm:mt-[112px] sm:h-[480px] lg:mt-[135px] lg:h-[549px]"
      >
        <Image
          src="/images/heroes/menu-hero.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-chocolate/75" />

        <div className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center px-5 text-center sm:px-8">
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
            Mie ayam, pelengkap, dan minuman. Semua dimasak segar dan disajikan
            hangat setiap hari.
          </p>
        </div>
      </section>

      <MenuNav tabs={tabs} />

      <MenuSection
        id="mie-ayam"
        title="Mie Ayam"
        subtitle="Dari resep klasik sampai yang pedas menggigit."
        items={menuReguler}
        note="Sambal dikemas terpisah, silakan minta sesuai selera."
      />
      <MenuSection
        id="pelengkap"
        title="Pelengkap"
        subtitle="Teman makan mie ayam yang bikin porsi makin lengkap."
        items={menuPelengkap}
        tone="cream"
      />
      <MenuSection
        id="minuman"
        title="Minuman"
        subtitle="Segar atau hangat, pas untuk menemani kuah gurih."
        items={menuMinuman}
      />

      <MenuCta />
    </main>
  );
}
