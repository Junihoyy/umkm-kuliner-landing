import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactMap from "@/components/contact/ContactMap";
import ContactFaq from "@/components/contact/ContactFaq";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Lentera Rasa: jam buka, alamat, peta lokasi, dan kirim pesan lewat WhatsApp.",
};

export default function KontakPage() {
  return (
    <main>
      <section
        aria-labelledby="kontak-title"
        className="relative isolate mt-[104px] flex h-[420px] items-center justify-center overflow-hidden sm:mt-[112px] sm:h-[480px] lg:mt-[135px] lg:h-[549px]"
      >
        <Image
          src="/images/heroes/kontak-hero.png"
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
                Kontak
              </li>
            </ol>
          </nav>
          <h1
            id="kontak-title"
            className="text-balance text-[clamp(2.5rem,5.84vw,6.125rem)] font-bold leading-[1.02] tracking-tight text-white"
          >
            Hubungi Kami
          </h1>
          <p className="mt-4 max-w-[557px] text-pretty text-sm leading-6 text-neutral-soft sm:mt-5 sm:text-base sm:leading-7 lg:text-xl">
            Mampir, telepon, atau kirim pesan. Kami senang mendengar dari kamu.
          </p>
        </div>
      </section>

      <ContactInfo />
      <ContactMap />
      <ContactFaq />
    </main>
  );
}
