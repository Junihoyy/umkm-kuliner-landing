export type MenuItem = {
  id: string;
  title: string;
  shortTitle: string;
  image: string;
  price?: string;
  description?: string;
  category?: "Klasik" | "Bakso" | "Pangsit" | "Pedas";
};

export const menuFavorit: MenuItem[] = [
  {
    id: "bakso-komplit",
    category: "Bakso",
    title: "Mie Ayam Bakso Komplit",
    shortTitle: "Bakso Komplit",
    image: "/images/mie-ayam-bakso-komplit.png",
    price: "Rp 15.000",
    description: "Mie ayam, bakso, ceker, dan telur rebus dalam kuah gurih.",
  },
  {
    id: "original",
    category: "Klasik",
    title: "Mie Ayam Original",
    shortTitle: "Original Spesial",
    image: "/images/mie-ayam-original.png",
    price: "Rp 12.000",
    description: "Resep klasik dengan topping ayam kecap dan ceker.",
  },
  {
    id: "jamur-spesial",
    category: "Klasik",
    title: "Mie Ayam Jamur Spesial",
    shortTitle: "Jamur Spesial",
    image: "/images/mie-ayam-jamur-spesial.png",
    price: "Rp 14.000",
    description: "Topping ayam dan jamur tumis dengan bumbu yang meresap.",
  },
  {
    id: "pedas-merapi",
    category: "Pedas",
    title: "Mie Ayam Pedas Merapi",
    shortTitle: "Pedas Merapi",
    image: "/images/mie-ayam-pedas-merapi.png",
    price: "Rp 15.000",
    description: "Bumbu cabai pedas menggigit untuk pecinta level tinggi.",
  },
];

export const menuReguler: MenuItem[] = [
  ...menuFavorit,
  {
    id: "pangsit-goreng",
    category: "Pangsit",
    title: "Mie Ayam Pangsit Goreng",
    shortTitle: "Pangsit Goreng",
    image: "/images/mie-ayam-pangsit-goreng.png",
    price: "Rp 12.000",
  },
  {
    id: "ceker",
    category: "Klasik",
    title: "Mie Ayam Ceker",
    shortTitle: "Ceker",
    image: "/images/mie-ayam-ceker.png",
    price: "Rp 14.000",
  },
  {
    id: "bakso-beranak",
    category: "Bakso",
    title: "Mie Ayam Bakso Beranak",
    shortTitle: "Bakso Beranak",
    image: "/images/mie-ayam-bakso-beranak.png",
    price: "Rp 20.000",
  },
  {
    id: "pangsit-rebus",
    category: "Pangsit",
    title: "Mie Ayam Pangsit Rebus",
    shortTitle: "Pangsit Rebus",
    image: "/images/mie-ayam-pangsit-rebus.png",
    price: "Rp 14.000",
  },
];

export const layanan = [
  {
    title: "Catering",
    image: "/images/layanan-katering.png",
    description:
      "Sajian mie ayam hangat dengan rasa khas, cocok untuk acara keluarga, kantor, dan pertemuan khusus.",
  },
  {
    title: "Ulang Tahun",
    image: "/images/layanan-ulang-tahun.png",
    description:
      "Lengkapi momen ulang tahun dengan mie ayam favorit yang disukai semua usia.",
  },
  {
    title: "Acara Pernikahan",
    image: "/images/layanan-pernikahan.png",
    description:
      "Sajian mie ayam hangat dengan penyajian rapi dan rasa khas, siap melengkapi momen pernikahan Anda.",
  },
  {
    title: "Event",
    image: "/images/layanan-event.png",
    description:
      "Sajian mie ayam praktis dan lezat untuk berbagai acara, disajikan hangat dengan rasa konsisten dan penyajian rapi.",
  },
];

export const testimoni = [
  {
    title: "“The Best Mie Ayam!”",
    quote:
      "Tadi malam, kami makan malam di tempat ini dan benar-benar terpesona. Dari suapan pertama, mi-nya dimasak dengan sempurna, ayamnya beraroma lezat, dan kuahnya hangat dan menenangkan.",
    name: "Andi Pratama",
    location: "Jl. Merdeka, Bandung",
  },
  {
    title: "“Mie Ayam Favorit Saya”",
    quote:
      "Kemarin saya makan di sini dan pengalamannya sangat menyenangkan. Begitu datang, tempatnya bersih dan suasananya nyaman. Mie ayamnya enak, kuahnya gurih, dan porsinya pas, membuat saya ingin kembali lagi.",
    name: "Siti Rahmawati",
    location: "Jl. Setiabudi, Bandung",
  },
  {
    title: "“Terbaikk!”",
    quote:
      "Saya baru pertama kali mencoba makan di sini dan hasilnya melebihi ekspektasi. Dari awal masuk, suasananya terasa ramah dan menyenangkan. Mie ayamnya lezat, dan rasanya konsisten hingga suapan terakhir.",
    name: "Budi Santoso",
    location: "Jl. Soekarno Hatta, Bandung",
  },
  {
    title: "“Kuahnya Juara”",
    quote:
      "Kuahnya gurih dan bumbunya meresap sampai ke mie. Porsinya pas dan pelayanannya cepat, cocok untuk makan siang bareng teman kantor.",
    name: "Rina Wulandari",
    location: "Jl. Dago, Bandung",
  },
  {
    title: "“Pedasnya Nendang”",
    quote:
      "Pesan Pedas Merapi dan benar-benar bikin ketagihan. Pedasnya pas, tidak menutupi rasa ayamnya. Pasti balik lagi.",
    name: "Dimas Aditya",
    location: "Jl. Buah Batu, Bandung",
  },
  {
    title: "“Langganan Keluarga”",
    quote:
      "Sudah jadi langganan keluarga kami setiap akhir pekan. Anak-anak suka bakso beranaknya, orang tua suka yang original.",
    name: "Maya Lestari",
    location: "Jl. Cihampelas, Bandung",
  },
  {
    title: "“Catering-nya Rapi”",
    quote:
      "Kami pakai layanan catering untuk acara kantor. Datang tepat waktu, mie masih hangat, dan semua tamu minta tambah.",
    name: "Fajar Nugroho",
    location: "Jl. Asia Afrika, Bandung",
  },
  {
    title: "“Harga Bersahabat”",
    quote:
      "Harganya ramah di kantong tapi rasanya tidak murahan. Topping ayamnya banyak dan tempatnya bersih.",
    name: "Nadia Putri",
    location: "Jl. Riau, Bandung",
  },
];

export const informasiRestoran = [
  { label: "Setiap Hari", value: "10.00 – 21.00 WIB", icon: "/images/icon-clock.svg" },
  {
    label: "Alamat",
    value: "Jl. Kenangan No. 12, Bandung",
    icon: "/images/icon-location.svg",
  },
  {
    label: "Kontak",
    value: "0845-1923-7654",
    icon: "/images/icon-phone.svg",
  },
];
