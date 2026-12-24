import { formatPenyajian } from "@/lib/catering";

const [box, prasmanan, stan] = formatPenyajian;

const rows = [
  {
    label: "Cocok untuk",
    values: [
      "Rapat, seminar, dan acara yang dibagikan per orang",
      "Syukuran, arisan, dan acara keluarga",
      "Pernikahan, pesta, dan event besar",
    ],
  },
  {
    label: "Minimal porsi",
    values: [
      `${box.minPorsi} porsi`,
      `${prasmanan.minPorsi} porsi`,
      `${stan.minPorsi} porsi`,
    ],
  },
  {
    label: "Cara penyajian",
    values: [
      "Dikemas per box dan siap dibagikan",
      "Mie, topping, dan kuah di wadah terpisah, tamu meracik sendiri",
      "Mie diracik langsung di tempat oleh staf kami",
    ],
  },
  {
    label: "Kuah dan sambal",
    values: [
      "Dikemas terpisah dalam cup, dituang saat akan makan",
      "Kuah dijaga panas di chafing dish",
      "Kuah panas langsung dari panci di stan",
    ],
  },
  {
    label: "Yang kami bawa",
    values: [
      "Sendok, garpu, dan tisu",
      "Chafing dish, mangkuk, sendok, dan tisu",
      "Stan, kompor portabel, panci, mangkuk, dan staf racik",
    ],
  },
];

export default function FormatTable() {
  return (
    <section
      aria-labelledby="format-title"
      className="overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]"
    >
      <div className="mx-auto max-w-[1278px]">
        <div className="max-w-[640px]">
          <h2
            id="format-title"
            className="text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Tiga cara <span className="text-brand-orange">penyajian</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
            Mie paling enak saat baru direbus. Karena itu kuah dan mie selalu
            dipisah sampai saat disantap, supaya tidak lembek di perjalanan.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-brand-orange/25">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <caption className="sr-only">
              Perbandingan format penyajian catering Lentera Rasa
            </caption>
            <thead>
              <tr className="bg-chocolate text-white">
                <td className="w-[18%] px-5 py-4" />
                {formatPenyajian.map((f) => (
                  <th
                    key={f.value}
                    scope="col"
                    className="px-5 py-4 text-lg font-bold"
                  >
                    {f.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.label} className={i % 2 === 0 ? "bg-[#FFF7EC]" : "bg-white"}>
                  <th
                    scope="row"
                    className="px-5 py-4 align-top text-sm font-semibold text-chocolate"
                  >
                    {row.label}
                  </th>
                  {row.values.map((value) => (
                    <td
                      key={value}
                      className="px-5 py-4 align-top text-base leading-relaxed text-neutral-700"
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
