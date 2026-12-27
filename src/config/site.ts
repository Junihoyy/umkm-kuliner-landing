/**
 * Satu sumber data brand. Ubah di sini, seluruh website ikut berubah
 * (footer, kontak, peta, tombol WhatsApp, catering).
 * Semua nilai di bawah adalah contoh untuk portofolio.
 */
export const siteConfig = {
  name: "Lentera Rasa",
  tagline: "Mie ayam hangat dengan rasa khas sejak 2010",
  url: "https://lentera-rasa.vercel.app", // ganti setelah deploy
  founded: 2010,

  hours: { label: "Setiap Hari", value: "10.00 – 21.00 WIB" },
  address: "Jl. Kenangan No. 12, Bandung",

  phoneDisplay: "0845-1923-7654",
  // Format internasional tanpa +, dipakai untuk wa.me
  whatsapp: "6284519237654",

  social: {
    facebook: "https://www.facebook.com",
    instagram: "https://www.instagram.com",
    twitter: "https://x.com",
    youtube: "https://www.youtube.com",
  },
} as const;
