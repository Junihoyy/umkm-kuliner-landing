import Link from "next/link";
import { informasiRestoran } from "@/lib/data";

const kontak = informasiRestoran[2];
const waNumber = `62${kontak.value.replace(/\D/g, "").replace(/^0/, "")}`;
const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
  "Halo Lentera Rasa, saya mau pesan mie ayam.",
)}`;

export default function CtaBanner() {
  return (
    <section
      aria-labelledby="cta-title"
      className="bg-white px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24 xl:px-[100px]"
    >
      <div className="relative isolate mx-auto max-w-[1278px] overflow-hidden rounded-[2rem] bg-chocolate px-6 py-14 text-center sm:px-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 -z-10 size-[260px] rounded-full bg-brand-orange sm:size-[340px]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-16 -z-10 size-[240px] rounded-full bg-brand-orange/25 sm:size-[300px]"
        />

        <h2
          id="cta-title"
          className="mx-auto max-w-[640px] text-balance text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
        >
          Sudah lapar? Yuk, cicipi{" "}
          <span className="text-brand-orange">sekarang</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[480px] text-base leading-relaxed text-white/80 sm:text-lg">
          Pesan langsung lewat WhatsApp atau lihat dulu semua pilihan menu kami.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center rounded-full bg-brand-orange px-8 text-base font-semibold text-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Pesan via WhatsApp
          </a>
          <Link
            href="/menu-kami"
            className="inline-flex min-h-14 items-center rounded-full border-2 border-white/60 px-8 text-base font-semibold text-white transition hover:border-white hover:bg-white hover:text-chocolate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Lihat Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
