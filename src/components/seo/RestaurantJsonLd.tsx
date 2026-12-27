import { siteConfig } from "@/config/site";
import { menuReguler, menuPelengkap, menuMinuman } from "@/lib/data";

/** "Rp 15.000" -> 15000 */
function toNumber(price?: string): number | null {
  if (!price) return null;
  const n = Number(price.replace(/\D/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

const prices = [...menuReguler, ...menuPelengkap, ...menuMinuman]
  .map((i) => toNumber(i.price))
  .filter((n): n is number => n !== null);

const fmt = (n: number) => `Rp ${new Intl.NumberFormat("id-ID").format(n)}`;

// Alamat di config berbentuk "Jalan, Kota". Dipecah untuk skema.
const [street, ...rest] = siteConfig.address.split(",").map((s) => s.trim());

const data = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: siteConfig.name,
  description: siteConfig.tagline,
  url: siteConfig.url,
  image: `${siteConfig.url}/images/og-image.png`,
  servesCuisine: "Indonesian",
  priceRange: `${fmt(Math.min(...prices))} - ${fmt(Math.max(...prices))}`,
  telephone: `+${siteConfig.whatsapp}`,
  hasMenu: `${siteConfig.url}/menu-kami`,
  address: {
    "@type": "PostalAddress",
    streetAddress: street,
    addressLocality: rest.join(", ") || undefined,
    addressCountry: "ID",
  },
  // Jam buka contoh: setiap hari 10.00 - 21.00
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "10:00",
    closes: "21:00",
  },
  sameAs: Object.values(siteConfig.social),
};

export default function RestaurantJsonLd() {
  return (
    <script
      type="application/ld+json"
      // Data berasal dari kode sendiri, bukan input pengguna. "<" di-escape agar aman.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
