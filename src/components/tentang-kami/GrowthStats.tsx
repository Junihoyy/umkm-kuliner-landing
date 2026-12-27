"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Statistic = {
  value: number;
  suffix?: string;
  label: string;
  /** Tahun tidak dianimasikan, karena angkanya naik dari 0 terlihat janggal */
  countUp?: boolean;
};

const statistics: Statistic[] = [
  { value: 12, label: "Lokasi", countUp: true },
  { value: 2010, label: "Tahun Berdiri" },
  { value: 80, suffix: "+", label: "Anggota Staff", countUp: true },
  { value: 100, suffix: "%", label: "Kepuasan Pelanggan", countUp: true },
];

function StatValue({ stat }: { stat: Statistic }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(stat.countUp ? 0 : stat.value);

  useEffect(() => {
    if (!stat.countUp) return;
    const el = ref.current;
    if (!el) return;

    const duration = 1400;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setDisplay(stat.value);
          return;
        }

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(stat.value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [stat.countUp, stat.value]);

  return (
    <span ref={ref}>
      {display}
      {stat.suffix}
    </span>
  );
}

export default function GrowthStats() {
  return (
    <section
      aria-labelledby="growth-title"
      className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1232px] items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(360px,0.95fr)] lg:gap-12 2xl:grid-cols-[616px_451px] 2xl:gap-[165px]">
        <div>
          <h2
            id="growth-title"
            className="max-w-[616px] text-balance text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.3] text-foreground"
          >
            <span className="text-brand-orange">Dipercaya</span> &amp; Terus{" "}
            <span className="text-brand-orange">Berkembang</span>
          </h2>
          <p className="mt-5 max-w-[620px] text-base leading-relaxed text-neutral-600 sm:text-lg">
            Perjalanan kami tercermin dari pertumbuhan lokasi, tim yang solid,
            dan kepuasan pelanggan.
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12">
            {statistics.map((statistic) => (
              <div
                key={statistic.label}
                className="flex min-h-[162px] flex-col items-center justify-center rounded-2xl border border-brand-orange/25 bg-[#FFF7EC] px-4 py-6"
              >
                <dt className="order-2 mt-4 text-center text-base font-semibold leading-6 text-neutral-600">
                  {statistic.label}
                </dt>
                <dd className="order-1 text-[52px] font-bold leading-none tabular-nums text-chocolate">
                  <StatValue stat={statistic} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto aspect-[451/595] w-full max-w-[451px] overflow-hidden rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] lg:max-w-none">
          <Image
            src="/images/about/about-story-storefront.png"
            alt="Tim Lentera Rasa melayani pelanggan di restoran"
            fill
            sizes="(max-width: 1023px) 100vw, (max-width: 1535px) 40vw, 451px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
