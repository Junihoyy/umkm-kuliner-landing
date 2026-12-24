"use client";

import { useState } from "react";
import MenuCard from "@/components/ui/MenuCard";
import { menuReguler, type MenuItem } from "@/lib/data";

const categories = ["Semua", "Klasik", "Bakso", "Pangsit", "Pedas"] as const;
type Category = (typeof categories)[number];

export default function MenuGrid() {
  const [active, setActive] = useState<Category>("Semua");

  const items: MenuItem[] =
    active === "Semua"
      ? menuReguler
      : menuReguler.filter((item) => item.category === active);

  return (
    <section
      id="daftar-menu"
      className="scroll-mt-24 overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]"
    >
      <div className="mx-auto max-w-[1478px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Pilih <span className="text-brand-orange">Menu Favoritmu</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base lg:text-lg">
              Semua menu disajikan hangat dengan rasa khas yang selalu
              konsisten.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori menu"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {categories.map((category) => {
              const isActive = category === active;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(category)}
                  className={`shrink-0 rounded-full border-2 px-5 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange ${
                    isActive
                      ? "border-brand-orange bg-brand-orange text-white"
                      : "border-brand-orange/30 bg-white text-chocolate hover:border-brand-orange hover:bg-brand-orange/10"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-sm text-neutral-500" aria-live="polite">
          Menampilkan {items.length} menu
        </p>

        <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[5%] lg:gap-y-16">
          {items.map((item) => (
            <li key={item.id}>
              <MenuCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
