import MenuCard from "@/components/ui/MenuCard";
import type { MenuItem } from "@/lib/data";

type MenuSectionProps = {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
  note?: string;
  /** Latar krem untuk selang-seling dengan section putih. */
  tone?: "white" | "cream";
};

export default function MenuSection({
  id,
  title,
  subtitle,
  items,
  note,
  tone = "white",
}: MenuSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-[150px] overflow-hidden py-14 sm:py-16 lg:py-20 ${
        tone === "cream" ? "bg-[#FFF7EC]" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <header className="mb-10 text-center sm:mb-12">
          <h2
            id={`${id}-title`}
            className="text-balance text-3xl font-bold text-chocolate sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-[520px] text-pretty text-sm leading-6 text-neutral-muted sm:text-base">
            {subtitle}
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[5%] lg:gap-y-16">
          {items.map((item) => (
            <li key={item.id}>
              <MenuCard item={item} />
            </li>
          ))}
        </ul>

        {note ? (
          <p className="mt-10 text-center text-sm text-neutral-muted">{note}</p>
        ) : null}
      </div>
    </section>
  );
}
