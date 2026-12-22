import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/home/Footer";
import MenuCard from "@/components/ui/MenuCard";
import { menuReguler } from "@/lib/data";

export const metadata: Metadata = {
  title: "Menu Kami | Lentera Rasa",
  description:
    "Jelajahi pilihan mie ayam Lentera Rasa dengan rasa khas dan harga bersahabat.",
};

export default function MenuKamiPage() {
  return (
    <>
      <main>
        <section
          aria-labelledby="menu-title"
          className="relative isolate flex min-h-[420px] items-center justify-center overflow-hidden px-5 pb-12 pt-28 text-center sm:min-h-[480px] sm:px-8 sm:pt-32 lg:min-h-[549px] lg:pt-36"
        >
          <Image
            src="/images/c3d11dc913305957e61bb281a8f49b1fa0b68bbb.png"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-neutral-dark/85" />

          <div className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center">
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
              className="text-balance text-[clamp(3rem,6.2vw,6.25rem)] font-bold leading-[1.02] tracking-tight text-white"
            >
              Menu Kami
            </h1>
            <p className="mt-4 max-w-[557px] text-pretty text-sm leading-6 text-neutral-soft sm:mt-5 sm:text-base sm:leading-7 lg:text-xl">
              Setiap menu kami dibuat dengan bahan segar dan cita rasa khas yang
              siap memanjakan lidah Anda.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="menu-list-title"
          className="overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]"
        >
          <div className="mx-auto max-w-[1478px]">
            <header className="mb-10 max-w-[832px] lg:mb-14">
              <h2
                id="menu-list-title"
                className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Pilihan <span className="text-brand-orange">Menu</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base lg:text-lg">
                Pilihan menu andalan dengan rasa khas yang selalu konsisten.
              </p>
            </header>

            <div
              id="daftar-menu"
              className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[5%] lg:gap-y-16"
            >
              {menuReguler.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
