import Link from "next/link";
import { buildWaUrl } from "@/lib/catering";

export default function MenuCta() {
  return (
    <section
      aria-labelledby="menu-cta-title"
      className="bg-[#FFF7EC] py-14 sm:py-16"
    >
      <div className="mx-auto flex max-w-[760px] flex-col items-center px-5 text-center sm:px-8">
        <h2
          id="menu-cta-title"
          className="text-balance text-2xl font-bold text-chocolate sm:text-3xl"
        >
          Butuh lebih dari 20 porsi?
        </h2>
        <p className="mt-3 max-w-[520px] text-pretty text-sm leading-6 text-neutral-muted sm:text-base">
          Untuk acara kantor, ulang tahun, atau pernikahan, kami siapkan paket
          per porsi dengan harga lebih hemat.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/layanan"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-orange px-6 text-sm font-semibold text-neutral-900 transition hover:brightness-95"
          >
            Lihat Layanan Catering
          </Link>
          <a
            href={buildWaUrl("Halo Lentera Rasa, saya mau tanya soal pesanan.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-chocolate/30 px-6 text-sm font-semibold text-chocolate transition hover:bg-chocolate/5"
          >
            Tanya via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
