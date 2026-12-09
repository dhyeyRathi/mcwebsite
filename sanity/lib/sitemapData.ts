import type { MetadataRoute } from "next";
import { client, isSanityConfigured } from "@/sanity/lib/client";
import { sitemapProductsQuery, allPageMetadataQuery } from "@/sanity/lib/queries";
import { allProducts } from "@/data/products";

export const SITE_BASE_URL = "https://manavcanvassers.com";

function toAbsoluteUrl(urlOrPath: string | undefined): string | undefined {
  const trimmed = urlOrPath?.trim();
  if (!trimmed) return undefined;
  return trimmed.startsWith("http") ? trimmed : `${SITE_BASE_URL}${trimmed}`;
}

export async function getProductSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  if (isSanityConfigured()) {
    try {
      const products = await client.fetch<
        Array<{ slug: string; _updatedAt: string; imageUrl?: string }>
      >(
        sitemapProductsQuery,
        {},
        { next: { revalidate: 300, tags: ["product"] } }
      );

      if (products && products.length > 0) {
        return products.map((p) => {
          const imgUrl = toAbsoluteUrl(p.imageUrl);
          return {
            url: `${SITE_BASE_URL}/products/${p.slug}`,
            lastModified: new Date(p._updatedAt),
            changeFrequency: "weekly" as const,
            priority: 0.85,
            images: imgUrl ? [imgUrl] : [],
          };
        });
      }
    } catch {
      // Fall back to static catalog entries when Sanity fetch fails
    }
  }

  return allProducts.map((p) => {
    const imgUrl = toAbsoluteUrl(p.image);
    return {
      url: `${SITE_BASE_URL}/products/${p.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
      images: imgUrl ? [imgUrl] : [],
    };
  });
}

export async function getStaticSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const defaultStaticRoutes: Array<{
    slug: string;
    url: string;
    changeFrequency: "weekly" | "monthly";
    priority: number;
    images?: string[];
  }> = [
    {
      slug: "home",
      url: SITE_BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_BASE_URL}/assets/logo/logo.png`],
    },
    {
      slug: "products",
      url: `${SITE_BASE_URL}/products`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${SITE_BASE_URL}/assets/company/grains_display.jpg`],
    },
    {
      slug: "about",
      url: `${SITE_BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_BASE_URL}/assets/company/crop_field.jpg`],
    },
    {
      slug: "customers",
      url: `${SITE_BASE_URL}/customers`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_BASE_URL}/assets/hero/hero2.jpg`],
    },
    {
      slug: "contact",
      url: `${SITE_BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const excludedSlugs = new Set<string>();

  if (isSanityConfigured()) {
    try {
      const pages = await client.fetch<
        Array<{ slug: string; noIndex?: boolean; seo?: { noIndex?: boolean } }>
      >(
        allPageMetadataQuery,
        {},
        { next: { revalidate: 300, tags: ["metadata", "pageMetadata"] } }
      );

      for (const p of pages || []) {
        if (p.noIndex === true || p.seo?.noIndex === true) {
          excludedSlugs.add(p.slug);
        }
      }
    } catch {
      // Ignore query failures and expose default static routes
    }
  }

  return defaultStaticRoutes
    .filter((r) => !excludedSlugs.has(r.slug))
    .map((r) => ({
      url: r.url,
      lastModified: new Date(),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      images: r.images,
    }));
}
