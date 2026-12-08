import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/studio", "/studio/*", "/api/*"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/studio", "/studio/*", "/api/*"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/", "/assets/*"],
        disallow: ["/studio", "/studio/*", "/api/*"],
      },
    ],
    sitemap: "https://manavcanvassers.com/sitemap.xml",
  };
}
