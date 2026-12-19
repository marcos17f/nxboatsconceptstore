import type { MetadataRoute } from "next";
import { modelos } from "@/data/modelos";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...modelos.map((m) => ({ url: `${SITE_URL}/modelos/${m.slug}` }))];
}
