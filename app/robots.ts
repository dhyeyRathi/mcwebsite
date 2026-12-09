import type { MetadataRoute } from "next";
import { SITE_BASE_URL } from "@/sanity/lib/sitemapData";

export default function robots(): MetadataRoute.Robots {
  const sharedAllow = ["/", "/products/*", "/llms.txt", "/ai.txt"];
  const sharedDisallow = ["/studio", "/studio/*", "/api/*"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: sharedAllow,
        disallow: sharedDisallow,
      },
      {
        userAgent: "Googlebot",
        allow: sharedAllow,
        disallow: sharedDisallow,
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/", "/assets/*", "/products/*"],
        disallow: sharedDisallow,
      },
      {
        userAgent: [
          "Bingbot",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
        ],
        allow: sharedAllow,
        disallow: sharedDisallow,
      },
    ],
    sitemap: [
      `${SITE_BASE_URL}/sitemap.xml`,
      `${SITE_BASE_URL}/products/sitemap.xml`,
    ],
    host: SITE_BASE_URL,
  };
}
