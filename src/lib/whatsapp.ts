import { siteConfig } from "@/config/site";
import type { MenuItem } from "@/lib/data";

export const WA_NUMBER = siteConfig.whatsapp;

export function buildWaUrl(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Tautan WhatsApp dengan pesan pesanan yang sudah terisi nama menu. */
export function buildOrderUrl(item: Pick<MenuItem, "title" | "price">): string {
  const harga = item.price ? ` (${item.price})` : "";
  return buildWaUrl(
    `Halo Lentera Rasa, saya mau pesan ${item.title}${harga}. Jumlah: 1 porsi.`,
  );
}
