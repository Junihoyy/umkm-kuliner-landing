import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const routes = ["", "/tentang-kami", "/menu-kami", "/layanan", "/kontak"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: path === "/menu-kami" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
