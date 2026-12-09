import {
  getProductsAction,
  getSiteSettingsAction,
} from "@/app/actions/sanity";
import { SITE_BASE_URL } from "@/sanity/lib/sitemapData";

export const revalidate = 300;

export async function GET() {
  const [products, settings] = await Promise.all([
    getProductsAction(),
    getSiteSettingsAction(),
  ]);

  const companyName = settings.companyName || "Manav Canvassing";
  const tagline = settings.tagline || "Live Stock Feed Solutions";

  const categories = ["Maize or Corn Products", "Rice Products", "Other Products"];
  const grouped = new Map<string, typeof products>();
  for (const cat of categories) {
    grouped.set(cat, []);
  }
  for (const prod of products) {
    const bucket = grouped.get(prod.category);
    if (bucket) {
      bucket.push(prod);
    } else {
      grouped.set(prod.category, [prod]);
    }
  }

  const lines: string[] = [
    `# ${companyName}: ${tagline}`,
    "",
    `> Livestock and cattle feed brokerage established in 2017 at APMC Market, Hathi Khana, Vadodara, backed by over 15 years of grain and oilseed trading experience connecting mills and plants with dairies, feed factories, and buyers across India.`,
    "",
    "## Quick Links",
    `- [Home](${SITE_BASE_URL}/): Overview of brokerage services, featured feed commodities, and client testimonials.`,
    `- [About Us](${SITE_BASE_URL}/about): Established in 2017 (15+ years market experience), Our Mission, Our Vision, process, and trade desk leadership.`,
    `- [Products Catalog](${SITE_BASE_URL}/products): Full directory of ${products.length} livestock & cattle feed ingredients with filterable categories.`,
    `- [Who We Serve](${SITE_BASE_URL}/customers): Dairy businesses, feed manufacturers, wholesalers, livestock farms, and institutional buyers.`,
    `- [Contact & Sourcing Desk](${SITE_BASE_URL}/contact): Direct mobile numbers, WhatsApp trade desk, email inquiry form, and APMC Vadodara office details.`,
    "",
    "## Machine Discovery & Sitemaps",
    `- [Primary XML Sitemap](${SITE_BASE_URL}/sitemap.xml)`,
    `- [Dynamic Products Sitemap](${SITE_BASE_URL}/products/sitemap.xml)`,
    `- [Robots Policy](${SITE_BASE_URL}/robots.txt)`,
    `- [AI Crawler Policy](${SITE_BASE_URL}/ai.txt)`,
    "",
    "## Direct Trade Contacts",
    `- Office: ${settings.address}`,
    `- Hours: ${settings.officeHours}`,
    `- Email: ${settings.email}`,
    `- WhatsApp Desk: +${settings.whatsappNumber.replace(/\D/g, "")}`,
  ];

  for (const c of settings.contacts || []) {
    const nums = (c.contactNumbers?.length ? c.contactNumbers : c.phones) || [];
    lines.push(`- ${c.name}${c.role ? ` (${c.role})` : ""}: ${nums.join(", ")}`);
  }

  lines.push("", "## Livestock Feed Commodities Catalog");

  for (const [category, items] of grouped.entries()) {
    if (!items.length) continue;
    lines.push("", `### ${category} (${items.length})`);
    for (const item of items) {
      const topSpecs = (item.specifications || [])
        .slice(0, 3)
        .map((s) => `${s.key}: ${s.value}`)
        .join(", ");
      const summary = item.shortDescription || item.description;
      const specSuffix = topSpecs ? ` Specs: ${topSpecs}.` : "";
      lines.push(
        `- [${item.title}](${SITE_BASE_URL}/products/${item.slug}): ${summary}${specSuffix}`
      );
    }
  }

  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
