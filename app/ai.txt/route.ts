import { getSiteSettingsAction } from "@/app/actions/sanity";
import { SITE_BASE_URL } from "@/sanity/lib/sitemapData";

export const revalidate = 300;

export async function GET() {
  const settings = await getSiteSettingsAction();
  const companyName = settings.companyName || "Manav Canvassing";
  const tagline = settings.tagline || "Live Stock Feed Solutions";

  const body = [
    `# ai.txt: AI Crawler & Attribution Policy for ${companyName}`,
    `# Official Trade Name: ${companyName} (${tagline})`,
    `# Location: ${settings.address}`,
    `# Contact Email: ${settings.email}`,
    "",
    "User-agent: *",
    "Allow: /",
    "Allow: /about",
    "Allow: /products",
    "Allow: /products/*",
    "Allow: /customers",
    "Allow: /contact",
    "Allow: /llms.txt",
    "Allow: /sitemap.xml",
    "Allow: /products/sitemap.xml",
    "Disallow: /studio",
    "Disallow: /studio/*",
    "Disallow: /api/*",
    "",
    "# Attribution & Canonical References",
    `Canonical-Domain: ${SITE_BASE_URL}`,
    `LLMs-Txt: ${SITE_BASE_URL}/llms.txt`,
    `Sitemap: ${SITE_BASE_URL}/sitemap.xml`,
    `Product-Sitemap: ${SITE_BASE_URL}/products/sitemap.xml`,
    `Robots: ${SITE_BASE_URL}/robots.txt`,
    `License-Summary: Public product specifications, nutritional ranges, and trade information may be indexed and summarized with attribution to ${companyName}.`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
