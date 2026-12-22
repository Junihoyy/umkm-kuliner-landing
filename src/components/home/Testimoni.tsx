import { testimoni } from "@/lib/data";

/*
 * Tambahkan di globals.css (animasi marquee):
 *
 * @keyframes marquee-left {
 *   from { transform: translateX(0); }
 *   to   { transform: translateX(-50%); }
 * }
 * @keyframes marquee-right {
 *   from { transform: translateX(-50%); }
 *   to   { transform: translateX(0); }
 * }
 */

type Testimonial = (typeof testimoni)[number];

const rowAnimation = {
  left: "animate-[marquee-left_55s_linear_infinite]",
  right: "animate-[marquee-right_65s_linear_infinite]",
} as const;

function Stars() {
  return (
    <span
      role="img"
      aria-label="Rating 5 dari 5"
      className="flex items-center gap-0.5 text-brand-orange"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-current">
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="flex h-full w-[300px] flex-col rounded-2xl bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.07)] sm:w-[380px] sm:p-7">
      <Stars />
      <h3 className="mt-4 text-xl font-bold text-brand-orange sm:text-2xl">
        {item.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600 sm:text-base">
        {item.quote}
      </p>
      <div className="mt-5 flex items-center gap-3 border-t border-neutral-200 pt-5">
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-orange/15 text-base font-bold text-chocolate"
        >
          {getInitials(item.name)}
        </span>
        <div>
          <p className="font-bold text-foreground">{item.name}</p>
          <p className="mt-0.5 text-sm text-neutral-500">{item.location}</p>
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: Testimonial[];
  direction: keyof typeof rowAnimation;
}) {
  // Daftar diulang 2x per "salinan" supaya lebar track selalu melebihi layar lebar,
  // lalu salinan kedua dipakai agar loop terlihat tanpa putus.
  const loop = [...items, ...items];

  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto">
      <div
        className={`flex w-max ${rowAnimation[direction]} group-hover:[animation-play-state:paused] motion-reduce:animate-none`}
      >
        <ul className="flex shrink-0 gap-5 pr-5">
          {loop.map((item, i) => (
            <li key={`a-${i}`} aria-hidden={i >= items.length}>
              <TestimonialCard item={item} />
            </li>
          ))}
        </ul>
        <ul className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
          {loop.map((item, i) => (
            <li key={`b-${i}`}>
              <TestimonialCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Testimoni() {
  const half = Math.ceil(testimoni.length / 2);
  const rowTop = testimoni.slice(0, half);
  const rowBottom = testimoni.slice(half);

  return (
    <section
      id="testimoni"
      className="scroll-mt-20 overflow-hidden bg-[#FFF7EC] py-16 sm:py-20 lg:py-24"
    >
      <div className="px-5 sm:px-8 lg:px-12">
        <h2 className="mx-auto max-w-[820px] text-balance text-center text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
          Cerita dari <span className="text-brand-orange">Pelanggan</span>
        </h2>
      </div>

      <div className="mt-10 space-y-5 lg:mt-14">
        <MarqueeRow items={rowTop} direction="left" />
        <MarqueeRow items={rowBottom} direction="right" />
      </div>
    </section>
  );
}