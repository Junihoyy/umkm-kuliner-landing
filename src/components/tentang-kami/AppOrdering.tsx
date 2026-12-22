function UtensilsIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      <path
        d="M12 5v12m-5-12v8a5 5 0 0 0 10 0V5m-5 12v26m17-38v38m0-38c-7 7-8 17-8 24h8"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlatformMarks() {
  return (
    <div
      aria-label="ShopeeFood, maxim, GoFood, dan GrabFood"
      className="relative grid min-h-[340px] w-full grid-cols-2 items-center justify-items-center gap-5 rounded-[28px] bg-[#f8f8f6] p-6 sm:min-h-[420px] sm:rounded-[36px] sm:p-10 lg:aspect-[1.9] lg:min-h-0 lg:max-w-[820px] lg:rounded-[36px] lg:p-0"
    >
      <div className="flex aspect-square w-full max-w-[170px] flex-col items-center justify-center rounded-[24px] bg-[#ee321b] text-white shadow-sm sm:max-w-[230px] lg:absolute lg:left-[2%] lg:top-[23%] lg:aspect-[1.2] lg:w-[32%] lg:max-w-none lg:rounded-[34px]">
        <UtensilsIcon className="size-10 sm:size-14 lg:size-16" />
        <span className="mt-2 text-center text-lg font-medium tracking-tight sm:text-2xl lg:text-[clamp(1.125rem,1.7vw,2rem)]">
          Shopee<span className="font-bold">Food</span>
        </span>
      </div>

      <div className="flex aspect-[1.35] w-full max-w-[210px] items-center justify-center rounded-[24px] bg-[#ffdc00] text-[#171717] shadow-sm sm:max-w-[290px] lg:absolute lg:left-[35%] lg:top-[2%] lg:aspect-[1.28] lg:w-[33%] lg:max-w-none lg:rounded-[34px]">
        <span className="text-[clamp(1.8rem,3vw,3rem)] font-semibold tracking-[-0.08em]">
          maxim<sup className="ml-1 align-top text-[0.3em]">®</sup>
        </span>
      </div>

      <div className="flex aspect-[1.4] w-full max-w-[220px] items-center justify-center gap-2 rounded-[24px] bg-gradient-to-br from-[#00aa5b] to-[#008b49] px-4 text-white shadow-sm sm:max-w-[310px] lg:absolute lg:bottom-[2%] lg:left-[34%] lg:aspect-[1.65] lg:w-[43%] lg:max-w-none lg:rounded-[34px]">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-[#009b50] sm:size-14 lg:size-16">
          <UtensilsIcon className="size-6 sm:size-8 lg:size-9" />
        </span>
        <span className="text-[clamp(1.5rem,2.8vw,2.75rem)] font-bold tracking-tight">
          gofood
        </span>
      </div>

      <div className="flex aspect-[1.2] w-full max-w-[170px] flex-col items-center justify-center bg-white text-[#008b45] sm:max-w-[220px] lg:absolute lg:right-0 lg:top-[22%] lg:aspect-auto lg:h-[45%] lg:w-[23%] lg:max-w-none lg:bg-transparent">
        <span className="flex size-16 items-center justify-center rounded-full bg-[#009b4d] text-white sm:size-20 lg:size-20">
          <UtensilsIcon className="size-9 sm:size-11 lg:size-12" />
        </span>
        <span className="mt-2 whitespace-nowrap text-[clamp(1.125rem,1.8vw,1.75rem)] font-semibold tracking-tight">
          GrabFood
        </span>
      </div>
    </div>
  );
}

export default function AppOrdering() {
  return (
    <section
      aria-labelledby="app-ordering-title"
      className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1232px] items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div className="max-w-[616px]">
          <h2
            id="app-ordering-title"
            className="text-balance text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.3] text-foreground"
          >
            Anda bisa memesan melalui aplikasi.
          </h2>
          <p className="mt-5 max-w-[620px] text-base leading-relaxed text-neutral-600 sm:text-lg">
            Nikmati mie ayam favorit Anda dengan mudah. Pesan melalui aplikasi
            layanan pesan-antar pilihan Anda.
          </p>
        </div>

        <PlatformMarks />
      </div>
    </section>
  );
}
