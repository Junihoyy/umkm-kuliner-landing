import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Story from "@/components/tentang-kami/Story";
import StoryVideo from "@/components/tentang-kami/StoryVideo";
import CoreValues from "@/components/tentang-kami/CoreValues";
import GrowthStats from "@/components/tentang-kami/GrowthStats";
import Timeline from "@/components/tentang-kami/Timeline";
import Process from "@/components/tentang-kami/Process";
import CtaBanner from "@/components/tentang-kami/CtaBanner";
import Testimoni from "@/components/home/Testimoni";

export const metadata: Metadata = {
  title: "Tentang Kami | Lentera Rasa",
  description:
    "Setiap menu Lentera Rasa dibuat dengan bahan segar dan cita rasa khas.",
};

export default function TentangKamiPage() {
  return (
    <main>
      <section
        aria-labelledby="about-title"
        className="relative isolate mt-[104px] flex h-[420px] items-center justify-center overflow-hidden sm:mt-[112px] sm:h-[480px] lg:mt-[135px] lg:h-[549px]"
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
        {/* Overlay memakai warna brand (cokelat), bukan hijau zaitun */}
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
                Tentang Kami
              </li>
            </ol>
          </nav>

          <h1
            id="about-title"
            className="text-balance text-[clamp(2.5rem,5.84vw,6.125rem)] font-bold leading-[1.02] tracking-tight text-white"
          >
            Tentang Kami
          </h1>
          <p className="mt-4 max-w-[557px] text-pretty text-sm leading-6 text-neutral-soft sm:mt-5 sm:text-base sm:leading-7 lg:text-xl">
            Setiap menu kami dibuat dengan bahan segar dan cita rasa khas yang
            siap memanjakan lidah Anda.
          </p>
        </div>
      </section>
      <Story />
      <StoryVideo />
      <CoreValues />
      <GrowthStats />
      <Timeline />
      <Process />
      <Testimoni />
      <CtaBanner />
    </main>
  );
}
