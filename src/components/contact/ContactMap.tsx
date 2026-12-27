import Link from "next/link";
import ContactForm from "./ContactForm";
import { informasiRestoran } from "@/lib/data";

const alamat = informasiRestoran[1].value;
const q = encodeURIComponent(alamat);

export default function ContactMap() {
  return (
    <section
      id="kirim-pesan"
      aria-labelledby="kontak-form-title"
      className="scroll-mt-28 bg-[#FFF7EC] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2
            id="kontak-form-title"
            className="text-balance text-3xl font-bold text-chocolate sm:text-4xl"
          >
            Kirim Pesan
          </h2>
          <p className="mt-3 max-w-[460px] text-pretty text-sm leading-6 text-neutral-muted sm:text-base">
            Ada pertanyaan soal menu, pesanan, atau saran untuk kami? Tulis di
            sini, kami balas lewat WhatsApp.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
          <p className="mt-8 text-sm text-neutral-muted">
            Untuk acara di atas 20 porsi, langsung ke{" "}
            <Link
              href="/layanan#pesan"
              className="font-semibold text-chocolate underline underline-offset-4"
            >
              form permintaan penawaran
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-col">
          <div className="overflow-hidden rounded-xl border-4 border-brand-orange bg-white">
            <iframe
              title={`Peta lokasi Lentera Rasa, ${alamat}`}
              src={`https://www.google.com/maps?q=${q}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[420px]"
            />
          </div>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center justify-center self-start rounded-full border border-chocolate/30 px-6 text-sm font-semibold text-chocolate transition hover:bg-chocolate/5"
          >
            Petunjuk arah
          </a>
        </div>
      </div>
    </section>
  );
}
