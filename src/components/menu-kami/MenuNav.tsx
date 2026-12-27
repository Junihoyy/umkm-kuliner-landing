"use client";

import { useEffect, useState } from "react";

export type MenuTab = { id: string; label: string; count: number };

/**
 * Navigasi kategori yang menempel (sticky) di bawah navbar.
 * Menu panjang lebih enak dijelajahi lewat lompat antar-kategori
 * daripada satu daftar panjang atau filter yang menyembunyikan item.
 * Tab aktif mengikuti posisi scroll (scroll-spy).
 */
export default function MenuNav({ tabs }: { tabs: MenuTab[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");

  useEffect(() => {
    const sections = tabs
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => el !== null);

    // Garis baca di sekitar 30% dari atas layar.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tabs]);

  function jumpTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setActive(id);
  }

  return (
    <div className="sticky top-[74px] z-30 border-b border-black/5 bg-white/90 backdrop-blur sm:top-[88px]">
      <nav
        aria-label="Kategori menu"
        className="mx-auto flex max-w-[1200px] items-center justify-start gap-2 overflow-x-auto px-5 py-3 sm:justify-center sm:gap-3 sm:px-8"
      >
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              aria-current={isActive ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                jumpTo(tab.id);
              }}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${
                isActive
                  ? "bg-brand-orange text-neutral-900"
                  : "text-chocolate hover:bg-brand-orange/15"
              }`}
            >
              {tab.label}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive ? "bg-chocolate/15" : "bg-chocolate/10"
                }`}
              >
                {tab.count}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
