import { leadTimeTiers, MIN_PORSI } from "@/lib/catering";

const facts = [
  { label: "Minimal pesanan", value: `${MIN_PORSI} porsi` },
  { label: "Area antar", value: "Bandung dan sekitarnya, ongkir mengikuti jarak" },
  { label: "Pembayaran", value: "DP 50% untuk mengunci tanggal, pelunasan saat pesanan tiba" },
  { label: "Perubahan jumlah", value: "Selisih sampai 10% bisa diubah paling lambat H-1" },
];

const steps = [
  {
    title: "Kirim kebutuhanmu",
    text: "Isi formulir di bawah atau chat lewat WhatsApp: tanggal, jumlah porsi, dan lokasi acara.",
  },
  {
    title: "Terima penawaran",
    text: "Kami balas dengan menu, harga total, dan ongkir pada jam buka di hari yang sama.",
  },
  {
    title: "Kunci tanggal dengan DP",
    text: "Setelah DP 50% diterima, tanggal acaramu resmi masuk jadwal dapur.",
  },
  {
    title: "Pesanan datang",
    text: "Kami antar atau pasang stan sesuai jadwal, lalu pelunasan dilakukan di lokasi.",
  },
];

export default function Terms() {
  return (
    <section
      aria-labelledby="terms-title"
      className="overflow-hidden bg-[#FFF7EC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]"
    >
      <div className="mx-auto grid max-w-[1278px] gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2
            id="terms-title"
            className="text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl"
          >
            Ketentuan <span className="text-brand-orange">pemesanan</span>
          </h2>

          <dl className="mt-8 divide-y divide-brand-orange/20 border-y border-brand-orange/20">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6"
              >
                <dt className="font-semibold text-chocolate sm:w-44 sm:shrink-0">
                  {fact.label}
                </dt>
                <dd className="text-neutral-700">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-10 text-xl font-bold text-foreground">
            Paling lambat pesan
          </h3>
          <table className="mt-4 w-full max-w-[460px] border-collapse text-left">
            <caption className="sr-only">
              Batas waktu pemesanan berdasarkan jumlah porsi
            </caption>
            <thead>
              <tr className="border-b-2 border-chocolate/30 text-sm text-neutral-600">
                <th scope="col" className="py-2 font-semibold">Jumlah porsi</th>
                <th scope="col" className="py-2 text-right font-semibold">Sebelum acara</th>
              </tr>
            </thead>
            <tbody>
              {leadTimeTiers.map((tier) => (
                <tr key={tier.label} className="border-b border-brand-orange/20">
                  <th scope="row" className="py-3 font-medium text-foreground">
                    {tier.label}
                  </th>
                  <td className="py-3 text-right font-bold text-chocolate">
                    H-{tier.days}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h2 className="text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Cara <span className="text-brand-orange">pesan</span>
          </h2>
          <ol className="mt-8 space-y-7">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-chocolate text-lg font-bold text-white"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-neutral-600">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
