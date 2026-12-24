import { informasiRestoran } from "@/lib/data";

/**
 * Satu sumber angka untuk seluruh halaman Layanan (tabel ketentuan, form, FAQ).
 * Semua angka di sini contoh. Sesuaikan dengan kapasitas dapurmu yang sebenarnya.
 */
export const MIN_PORSI = 20;

export type LeadTier = {
  min: number;
  max: number | null;
  days: number;
  label: string;
};

// Semakin banyak porsi, semakin awal harus dipesan.
export const leadTimeTiers: LeadTier[] = [
  { min: 20, max: 50, days: 1, label: "20 – 50 porsi" },
  { min: 51, max: 100, days: 2, label: "51 – 100 porsi" },
  { min: 101, max: 300, days: 3, label: "101 – 300 porsi" },
  { min: 301, max: null, days: 7, label: "Di atas 300 porsi" },
];

export function getLeadDays(porsi: number): number {
  const tier = leadTimeTiers.find(
    (t) => porsi >= t.min && (t.max === null || porsi <= t.max),
  );
  return (tier ?? leadTimeTiers[0]).days;
}

export type FormatPenyajian = {
  value: "box" | "prasmanan" | "stan";
  label: string;
  minPorsi: number;
};

export const formatPenyajian: FormatPenyajian[] = [
  { value: "box", label: "Box individual", minPorsi: 20 },
  { value: "prasmanan", label: "Prasmanan", minPorsi: 40 },
  { value: "stan", label: "Stan mie live", minPorsi: 100 },
];

const kontak = informasiRestoran[2];
export const WA_NUMBER = `62${kontak.value.replace(/\D/g, "").replace(/^0/, "")}`;

export function buildWaUrl(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(value: number): string {
  return `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;
}
