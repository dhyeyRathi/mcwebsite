import type { MetadataRoute } from "next";
import { getProductSitemapEntries } from "@/sanity/lib/sitemapData";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return getProductSitemapEntries();
}
