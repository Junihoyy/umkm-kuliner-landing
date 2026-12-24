import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import ServiceList from "@/components/layanan/ServiceList";
import Packages from "@/components/layanan/Packages";
import FormatTable from "@/components/layanan/FormatTable";
import Terms from "@/components/layanan/Terms";
import InquiryForm from "@/components/layanan/InquiryForm";
import Faq from "@/components/layanan/Faq";
import { informasiRestoran } from "@/lib/data";

export const metadata: Metadata = {
  title: "Layanan | Lentera Rasa",
  description:
    "Catering, ulang tahun, pernikahan, dan event dengan mie ayam Lentera Rasa. Lihat paket per porsi, ketentuan pesan, dan minta penawaran.",
};

const kontak = informasiRestoran[2];

export default function LayananPage() {
  return (
    <main>
      <section
        aria-labelledby="layanan-hero-title"
        className="relative isolate mt-[104px] flex h-[420px] items-center justify-center overflow-hidden sm:mt-[112px] sm:h-[480px] lg:mt-[135px] lg:h-[549px]"
      >
        <Image
          src="/images/layanan-hero.png"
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
                Layanan
              </li>
            </ol>
          </nav>

          <h1
            id="layanan-hero-title"
            className="text-balance text-[clamp(2.5rem,5.84vw,6.125rem)] font-bold leading-[1.02] tracking-tight text-white"
          >
            Layanan Kami
          </h1>
          <p className="mt-4 max-w-[557px] text-pretty text-sm leading-6 text-neutral-soft sm:mt-5 sm:text-base sm:leading-7 lg:text-xl">
            Catering, ulang tahun, pernikahan, dan event. Pilih penyajiannya,
            kirim kebutuhanmu, kami balas dengan menu, harga, dan ongkir.
          </p>
        </div>
      </section>

      <ServiceList />
      <Packages />
      <FormatTable />
      <Terms />

      <section
        id="pesan"
        aria-labelledby="pesan-title"
        className="scroll-mt-24 overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]"
      >
        <div className="mx-auto grid max-w-[1278px] items-start gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
          <div>
            <h2
              id="pesan-title"
              className="text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Minta <span className="text-brand-orange">penawaran</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
              Cukup isi data acaramu. Kami balas dengan menu, harga total, dan
              ongkir, tanpa kewajiban memesan.
            </p>
            <p className="mt-6 text-base text-neutral-700">
              Lebih suka langsung bicara? Hubungi{" "}
              <a
                href={`tel:+62${kontak.value.replace(/\D/g, "").replace(/^0/, "")}`}
                className="font-semibold text-chocolate underline underline-offset-4"
              >
                {kontak.value}
              </a>
              .
            </p>
          </div>

          <Suspense fallback={null}>
            <InquiryForm />
          </Suspense>
        </div>
      </section>

      <Faq />
    </main>
  );
}
