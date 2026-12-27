"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { MenuItem } from "@/lib/data";
import Button from "./Button";
import { buildOrderUrl } from "@/lib/whatsapp";

type MenuCardProps = {
  item: MenuItem;
  variant?: "featured" | "regular";
};

/**
 * Bintang rating (4.5/5) berwarna cokelat gelap supaya kontras di atas oranye.
 * Bintang kelima dibuat pudar untuk menandakan setengah.
 */
function Stars() {
  return (
    <span
      role="img"
      aria-label="Rating bintang 4,5 dari 5"
      className="flex items-center gap-0.5 text-chocolate"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={`size-3.5 fill-current sm:size-4 ${i === 4 ? "opacity-40" : ""}`}
        >
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export default function MenuCard({
  item,
  variant = "regular",
}: MenuCardProps) {
  if (variant === "featured") {
    return (
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.2 }}
        className="flex h-full min-h-[245px] flex-col items-center rounded-t-full bg-brand-orange px-2 pb-5 pt-3 text-center sm:min-h-[290px] sm:px-3 sm:pb-7 sm:pt-4 lg:min-h-[330px]"
      >
        <div className="relative aspect-square w-full max-w-[210px] sm:max-w-[230px]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 255px"
            className="scale-[1.15] object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.22)]"
          />
        </div>

        <div className="mt-2 flex w-full flex-1 flex-col items-center gap-2 sm:mt-3 sm:gap-3">
          <h3 className="flex min-h-10 max-w-[16rem] items-center text-balance text-sm font-semibold leading-snug text-white sm:min-h-14 sm:text-lg">
            {item.title}
          </h3>

          <div className="flex items-center gap-1.5">
            <Stars />
            <span className="text-xs font-semibold text-neutral-900/80 sm:text-sm">
              4.5
            </span>
          </div>

          {item.price ? (
            <p className="text-xl font-extrabold leading-none text-neutral-900 sm:text-2xl">
              {item.price}
            </p>
          ) : null}

          <div className="mt-auto pt-3 sm:pt-4">
            <Button
              href={buildOrderUrl(item)}
              variant="dark"
              className="min-h-9 px-4 py-1.5 text-xs sm:min-h-10 sm:px-5 sm:text-sm"
            >
              Pesan Sekarang
            </Button>
          </div>
        </div>
      </motion.article>
    );
  }

  /*
   * Variant regular: foto bulat di pojok KANAN ATAS kartu, menjorok keluar
   * ke atas dan ke kanan (sesuai desain). Semua ukuran memakai persen dari
   * lebar kartu (W), jadi proporsinya tetap di semua lebar layar:
   * - lingkaran: lebar 82% W, pusatnya sedikit di bawah sisi atas kartu
   * - padding atas 58% W menjaga teks selalu di bawah lingkaran
   * - margin atas 36% W memberi ruang untuk bagian lingkaran yang menjorok
   * Tambahkan `overflow-hidden` di <section> menu reguler agar lingkaran di
   * kolom terakhir tidak memicu scroll horizontal.
   */
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="relative mt-[36%] flex flex-col rounded-xl bg-brand-orange px-4 pb-5 pt-[58%] shadow-[0_3px_8px_rgba(0,0,0,0.16)] sm:px-5 sm:pb-6"
    >
      <div className="absolute -right-[16%] top-0 z-10 aspect-square w-[82%] -translate-y-[40%]">
        <Image
          src="/images/ui/menu-photo-ring.svg"
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 40vw, (max-width: 1024px) 24vw, 230px"
          className="object-contain"
        />
        {item.photo === "square" ? (
          /* Foto persegi dipotong bulat dan diberi inset agar pas di dalam ring. */
          <div className="absolute inset-[10%] overflow-hidden rounded-full">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 32vw, (max-width: 1024px) 20vw, 190px"
              className="object-cover"
            />
          </div>
        ) : (
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 36vw, (max-width: 1024px) 22vw, 210px"
            className="object-contain"
          />
        )}
      </div>

      <div>
        <h3 className="leading-tight">
          <span className="block text-xs font-medium text-neutral-900/70 sm:text-sm">
            {item.eyebrow ?? "Mie Ayam"}
          </span>
          <span className="mt-0.5 block text-base font-bold text-neutral-900 sm:text-lg">
            {item.shortTitle}
          </span>
        </h3>

        {item.rating !== null ? (
          <div className="mt-2 flex items-center gap-1.5">
            <Stars />
            <span className="text-xs font-semibold text-neutral-900/80 sm:text-sm">
              4.5
            </span>
          </div>
        ) : null}

        <p className="mt-2 text-xl font-extrabold leading-none text-neutral-900 sm:text-2xl">
          {item.price}
        </p>

        <Button
          href={buildOrderUrl(item)}
          variant="dark"
          className="mt-4 min-h-9 px-4 py-1.5 text-xs sm:min-h-10 sm:px-5 sm:text-sm"
        >
          Pesan Sekarang
        </Button>
      </div>
    </motion.article>
  );
}
