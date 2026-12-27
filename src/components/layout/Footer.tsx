import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { informasiRestoran } from "@/lib/data";
import { siteConfig } from "@/config/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const footerGroups = [
  {
    title: "Halaman",
    links: [
      { label: "Home", href: "/#home" },
      { label: "Tentang Kami", href: "/tentang-kami" },
      { label: "Menu", href: "/menu-kami" },
      { label: "Layanan", href: "/layanan" },
      { label: "Kontak", href: "/contact" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { label: "Menu Favorit", href: "/#menu" },
      { label: "Layanan Catering", href: "/layanan" },
      { label: "Cerita Pelanggan", href: "/#testimoni" },
      { label: "Pesan Sekarang", href: "/menu-kami" },
    ],
  },
];

// Ubah akun sosial media di config/site.ts.
const socialLinks = [
  { name: "Facebook", src: "/images/icons/social-facebook.svg", href: siteConfig.social.facebook },
  { name: "Instagram", src: "/images/icons/social-instagram.svg", href: siteConfig.social.instagram },
  { name: "Twitter", src: "/images/icons/social-twitter.svg", href: siteConfig.social.twitter },
  { name: "YouTube", src: "/images/icons/social-youtube.svg", href: siteConfig.social.youtube },
];

const [jamBuka, alamat, kontak] = informasiRestoran;

export default function Footer() {
  return (
    <footer
      id="kontak"
      className="scroll-mt-20 bg-chocolate px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-12 xl:px-[100px]"
    >
      <div className="mx-auto max-w-[1478px]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(250px,322px)_1fr] lg:gap-16 xl:gap-[140px]">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="Lentera Rasa, kembali ke beranda"
              className="relative flex h-[95px] w-[250px] items-center overflow-hidden"
            >
              <span className="absolute left-0 top-0 h-[95px] w-[73px] overflow-hidden">
                <Image
                  src="/images/brand/logo-lentera-rasa.png"
                  alt=""
                  aria-hidden="true"
                  width={1024}
                  height={1024}
                  className="absolute left-[-89.67%] top-[-40.5%] h-[216%] w-auto max-w-none"
                />
              </span>
              <span className="absolute left-[73px] top-[22px] h-[51px] w-[177px] overflow-hidden">
                <Image
                  src="/images/brand/logo-lentera-rasa-wordmark.png"
                  alt=""
                  aria-hidden="true"
                  width={1024}
                  height={1024}
                  className="absolute left-[-55.6%] top-[-487.68%] h-[742.03%] w-auto max-w-none"
                />
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-soft sm:text-base">
              Menyajikan mie ayam hangat dengan rasa khas yang selalu jadi
              favorit.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex size-10 items-center justify-center rounded-full bg-[#f7b41a] p-1.5 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Image
                    src={social.src}
                    alt=""
                    aria-hidden="true"
                    width={28}
                    height={28}
                    className="size-7"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Link & kontak */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:gap-10">
            {footerGroups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-lg font-semibold sm:text-xl">
                  {group.title}
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-neutral-soft sm:text-base">
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="transition hover:text-white hover:underline hover:underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-lg font-semibold sm:text-xl">Kontak</h2>
              <ul className="mt-5 space-y-3 text-sm text-neutral-soft sm:text-base">
                <li>
                  <a
                    href={`tel:+${siteConfig.whatsapp}`}
                    className="transition hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {kontak.value}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `Lentera Rasa ${alamat.value}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {alamat.value}
                  </a>
                </li>
                <li>
                  {jamBuka.label}, {jamBuka.value}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-2 border-t border-white/15 pt-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-neutral-muted sm:text-sm">
            Copyright © <CopyrightYear /> Lentera Rasa. All Rights
            Reserved.
          </p>
          <Link
            href="/#home"
            className="text-xs font-medium text-neutral-soft transition hover:text-white sm:text-sm"
          >
            Kembali ke atas ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
