import MenuCard from "@/components/ui/MenuCard";
import { menuFavorit } from "@/lib/data";

export default function MenuFavorit() {
  return (
    <section
      id="menu"
      className="scroll-mt-20 overflow-hidden bg-white px-5 pb-16 pt-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24 lg:pt-20 xl:px-[100px]"
    >
      <div className="mx-auto max-w-[1478px]">
        <div className="mb-10 max-w-[832px] lg:mb-14">
          <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Menu
            <br />
            <span className="text-brand-orange">Favorit Pelanggan</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base lg:text-lg">
            Pilihan mie ayam terbaik dengan rasa khas yang selalu jadi andalan.
          </p>
        </div>

        {/* Gap horizontal 6% dari lebar container, sesuai jarak antar arch di desain */}
        <div className="grid grid-cols-2 items-stretch gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-[6%]">
          {menuFavorit.map((item) => (
            <MenuCard key={item.id} item={item} variant="featured" />
          ))}
        </div>
      </div>
    </section>
  );
}