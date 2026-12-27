"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/components/ui/Button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Layanan", href: "/layanan" },
  { label: "Menu", href: "/menu-kami" },
  { label: "Kontak", href: "/contact" },
];

const ctaHref = "/menu-kami";

function BrandLogo() {
  return (
    <Link
      href="/"
      aria-label="Lentera Rasa, kembali ke beranda"
      className="flex shrink-0 items-center gap-2 justify-self-start"
    >
      <span className="relative h-[62px] w-[48px] overflow-hidden sm:h-[76px] sm:w-[60px]">
        <Image
          src="/images/brand/logo-lentera-rasa.png"
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          priority
          className="absolute left-[-89.67%] top-[-40.5%] h-[216%] w-auto max-w-none"
        />
      </span>
      <span className="relative h-10 w-[130px] overflow-hidden sm:h-[50px] sm:w-[155px]">
        <Image
          src="/images/brand/logo-lentera-rasa.png"
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          priority
          className="absolute left-[-57.01%] top-[-431.53%] h-[660.65%] w-auto max-w-none"
        />
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Header mendapat latar saat halaman di-scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup menu seluler dengan tombol Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Hanya link halaman (tanpa #) yang bisa berstatus aktif
  const isActive = (href: string) => !href.includes("#") && pathname === href;

  return (
    <header
      onClick={(event) => {
        const target = event.target;
        if (isOpen && target instanceof Element && target.closest("a")) {
          setIsOpen(false);
        }
      }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-white/90 shadow-[0_2px_12px_rgba(0,0,0,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1678px] items-center justify-between gap-4 px-5 transition-all duration-300 sm:px-8 lg:px-12 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:px-[100px] ${
          scrolled ? "py-1.5" : "py-3"
        }`}
      >
        <BrandLogo />

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 xl:flex"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-brand-orange after:transition-transform after:duration-300 hover:text-chocolate hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange ${
                  active
                    ? "font-semibold text-chocolate after:scale-x-100"
                    : "text-foreground after:scale-x-0"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <div className="hidden sm:block">
            <Button href={ctaHref} className="min-h-11 px-6 text-sm">
              Pesan Sekarang
            </Button>
          </div>

          <button
            type="button"
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full bg-chocolate text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange xl:hidden"
          >
            <span
              className={`h-0.5 w-5 rounded bg-current transition ${isOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-5 rounded bg-current transition ${isOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-5 rounded bg-current transition ${isOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-5 mb-3 rounded-2xl border border-brand-orange/20 bg-white p-4 shadow-xl sm:mx-8 xl:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-medium text-foreground transition hover:bg-brand-orange/10 ${
                      active ? "bg-brand-orange/10 font-semibold text-chocolate" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-3 border-t border-neutral-200 pt-3 sm:hidden">
              <Button href={ctaHref} className="w-full justify-center">
                Pesan Sekarang
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
