import { MIN_PORSI } from "@/lib/catering";

const items = [
  {
    q: "Berapa minimal pesanan dan kapan harus pesan?",
    a: `Minimal ${MIN_PORSI} porsi. Semakin banyak porsi, semakin awal pesanan perlu masuk: mulai H-1 untuk 20 – 50 porsi sampai H-7 untuk di atas 300 porsi. Tabel lengkapnya ada di bagian Ketentuan pemesanan.`,
  },
  {
    q: "Apakah mie tidak lembek kalau diantar?",
    a: "Mie, topping, kuah, dan sambal dikemas terpisah. Kuah dituang saat akan dimakan, jadi mie tetap kenyal. Untuk stan mie live, mie direbus langsung di lokasi.",
  },
  {
    q: "Bisa atur tingkat pedas atau tambah topping?",
    a: "Bisa. Sambal selalu dikemas terpisah sehingga tiap tamu mengatur sendiri. Topping tambahan seperti bakso, pangsit, atau ceker bisa ditulis di catatan saat meminta penawaran.",
  },
  {
    q: "Jumlah porsi berubah mendekati hari acara, bagaimana?",
    a: "Selisih sampai 10% dari jumlah awal masih bisa diubah paling lambat H-1. Perubahan yang lebih besar kami cek dulu terhadap kapasitas dapur pada hari itu.",
  },
  {
    q: "Area mana saja yang bisa diantar?",
    a: "Bandung dan sekitarnya. Ongkir dihitung dari jarak lokasi acara dan dicantumkan di penawaran. Untuk lokasi di luar area itu, hubungi kami dulu.",
  },
  {
    q: "Bagaimana pembayarannya?",
    a: "DP 50% untuk mengunci tanggal, sisanya dilunasi saat pesanan tiba. Rincian harga total dan ongkir sudah jelas di penawaran sebelum kamu membayar DP.",
  },
];

export default function Faq() {
  return (
    <section
      aria-labelledby="faq-title"
      className="overflow-hidden bg-[#FFF7EC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]"
    >
      <div className="mx-auto max-w-[860px]">
        <h2
          id="faq-title"
          className="text-balance text-center text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          Pertanyaan yang <span className="text-brand-orange">sering ditanyakan</span>
        </h2>

        <div className="mt-10 divide-y divide-brand-orange/25 border-y border-brand-orange/25">
          {items.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-orange/15 text-xl leading-none text-chocolate transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[720px] text-base leading-relaxed text-neutral-600">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
