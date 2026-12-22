import Button from "@/components/ui/Button";
import MenuCard from "@/components/ui/MenuCard";
import { menuReguler } from "@/lib/data";

export default function MenuReguler() {
  return (
    <section className="overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[100px]">
      <div className="mx-auto max-w-[1478px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[832px]">
            <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Menu <span className="text-brand-orange">Reguler</span> Kami
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base lg:text-lg">
              Pilihan menu andalan dengan rasa khas yang selalu konsisten.
            </p>
          </div>
          <Button href="#menu" className="self-start sm:self-auto">
            Lihat Semua
          </Button>
        </div>

        {/* Ruang untuk foto yang menjorok ke atas sudah diatur oleh margin atas
            di MenuCard, jadi gap vertikal cukup kecil. Gap horizontal 5% dari
            lebar container, sesuai jarak antar kartu di desain. */}
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-[5%] lg:gap-y-16">
          {menuReguler.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}