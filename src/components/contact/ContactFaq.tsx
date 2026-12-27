const items = [
  {
    q: "Jam berapa Lentera Rasa buka?",
    a: "Setiap hari pukul 10.00 sampai 21.00 WIB, termasuk akhir pekan.",
  },
  {
    q: "Bisa pesan untuk dibawa pulang?",
    a: "Bisa. Pesan lewat WhatsApp atau langsung di kasir, kami bungkus rapi. Sambal dikemas terpisah.",
  },
  {
    q: "Apakah ada minimal pembelian?",
    a: "Tidak ada untuk pesanan biasa. Minimal 20 porsi berlaku untuk catering dan acara.",
  },
  {
    q: "Mau pesan untuk acara, bagaimana?",
    a: "Isi form penawaran di halaman Layanan. Kami balas dengan rincian harga dan jadwal.",
  },
];

export default function ContactFaq() {
  return (
    <section
      aria-labelledby="kontak-faq-title"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <h2
          id="kontak-faq-title"
          className="text-center text-3xl font-bold text-chocolate sm:text-4xl"
        >
          Pertanyaan Singkat
        </h2>
        <div className="mt-8 divide-y divide-chocolate/15 border-y border-chocolate/15">
          {items.map((it) => (
            <details key={it.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-chocolate marker:hidden [&::-webkit-details-marker]:hidden">
                {it.q}
                <span
                  aria-hidden="true"
                  className="text-xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-neutral-muted sm:text-base">
                {it.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
