import type { MetadataRoute } from "next";
import { client, isSanityConfigured } from "@/sanity/lib/client";
import { sitemapProductsQuery, allPageMetadataQuery } from "@/sanity/lib/queries";
import { allProducts } from "@/data/products";

const BASE_URL = "https://manavcanvassers.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static route definitions
  const defaultStaticRoutes: Array<{
    slug: string;
    url: string;
    changeFrequency: "weekly" | "monthly";
    priority: number;
    images?: string[];
  }> = [
    {
      slug: "home",
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${BASE_URL}/assets/logo/logo.png`],
    },
    {
      slug: "products",
      url: `${BASE_URL}/products`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${BASE_URL}/assets/company/grains_display.jpg`],
    },
    {
      slug: "about",
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${BASE_URL}/assets/company/crop_field.jpg`],
    },
    {
      slug: "customers",
      url: `${BASE_URL}/customers`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${BASE_URL}/assets/hero/hero2.jpg`],
    },
    {
      slug: "contact",
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const excludedSlugs = new Set<string>();
  let productRoutes: MetadataRoute.Sitemap = [];

  if (isSanityConfigured()) {
    try {
      const [products, pages] = await Promise.all([
        client.fetch<Array<{ slug: string; _updatedAt: string; imageUrl?: string }>>(sitemapProductsQuery),
        client.fetch<Array<{ slug: string; noIndex?: boolean; seo?: { noIndex?: boolean } }>>(allPageMetadataQuery),
      ]);

      if (pages && pages.length > 0) {
        for (const p of pages) {
          if (p.noIndex === true || p.seo?.noIndex === true) {
            excludedSlugs.add(p.slug);
          }
        }
      }

      productRoutes = (products || []).map((p) => {
        const imgUrl = p.imageUrl
          ? p.imageUrl.startsWith("http")
            ? p.imageUrl
            : `${BASE_URL}${p.imageUrl}`
          : undefined;
        return {
          url: `${BASE_URL}/products/${p.slug}`,
          lastModified: new Date(p._updatedAt),
          changeFrequency: "weekly" as const,
          priority: 0.85,
          images: imgUrl ? [imgUrl] : [],
        };
      });
    } catch {
      // Fallback
    }
  }

  const staticRoutes: MetadataRoute.Sitemap = defaultStaticRoutes
    .filter((r) => !excludedSlugs.has(r.slug))
    .map((r) => ({
      url: r.url,
      lastModified: new Date(),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      images: r.images,
    }));

  // Fallback: use static product data if Sanity is not configured or query failed
  if (productRoutes.length === 0) {
    productRoutes = allProducts.map((p) => ({
      url: `${BASE_URL}/products/${p.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
      images: p.image
        ? [p.image.startsWith("http") ? p.image : `${BASE_URL}${p.image}`]
        : [],
    }));
  }

  return [...staticRoutes, ...productRoutes];
}
