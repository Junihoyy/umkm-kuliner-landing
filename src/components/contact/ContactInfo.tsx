import Image from "next/image";
import { informasiRestoran } from "@/lib/data";
import { WA_NUMBER } from "@/lib/catering";

const [jamBuka, alamat, kontak] = informasiRestoran;

const cards = [
  {
    title: "Jam Buka",
    main: jamBuka.value,
    sub: jamBuka.label,
    icon: jamBuka.icon,
  },
  {
    title: "Alamat",
    main: alamat.value,
    sub: "Bisa makan di tempat atau dibungkus",
    icon: alamat.icon,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat.value)}`,
    cta: "Buka di Google Maps",
  },
  {
    title: "Telepon & WhatsApp",
    main: kontak.value,
    sub: "Balasan di jam buka",
    icon: kontak.icon,
    href: `https://wa.me/${WA_NUMBER}`,
    cta: "Chat WhatsApp",
  },
];

export default function ContactInfo() {
  return (
    <section
      aria-label="Informasi kontak"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <ul className="mx-auto grid max-w-[1200px] gap-6 px-5 sm:px-8 md:grid-cols-3">
        {cards.map((c) => (
          <li
            key={c.title}
            className="flex flex-col rounded-xl border-4 border-brand-orange bg-white p-6 text-center"
          >
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-brand-orange/15">
              <Image src={c.icon} alt="" aria-hidden="true" width={28} height={28} />
            </span>
            <h2 className="mt-4 text-lg font-bold text-chocolate">{c.title}</h2>
            <p className="mt-2 text-pretty text-base font-semibold text-neutral-900">
              {c.main}
            </p>
            <p className="mt-1 text-sm text-neutral-muted">{c.sub}</p>
            {c.href ? (
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-4 text-sm font-semibold text-chocolate underline-offset-4 hover:underline"
              >
                {c.cta} →
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
