import type { MetadataRoute } from "next";
import {
  getStaticSitemapEntries,
  getProductSitemapEntries,
} from "@/sanity/lib/sitemapData";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [staticRoutes, productRoutes] = await Promise.all([
    getStaticSitemapEntries(),
    getProductSitemapEntries(),
  ]);

  return [...staticRoutes, ...productRoutes];
}
