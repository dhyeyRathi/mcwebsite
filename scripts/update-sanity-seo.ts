import { createClient } from "@sanity/client";
import fs from "fs";
import path from "path";

const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      process.env[key] = val;
    }
  }
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const pageMetadataUpdates = [
  {
    _id: "metadata-home",
    slug: "home",
    pageName: "Home Page",
    path: "/",
    metaTitle: "Manav Canvassers | Premium Cattle Feed Solutions & Brokerage | APMC Vadodara",
    metaDescription: "Vadodara-based cattle-feed brokerage and sourcing partner connecting dairy businesses, feed mills & agro traders with quality Maize DDGS, Rice DDGS, DOC & commodities across India.",
    keywords: [
      "cattle feed brokerage Vadodara",
      "cattle feed supplier Gujarat",
      "Maize DDGS supplier India",
      "APMC market cattle feed broker",
      "animal feed sourcing partner",
      "Rice DDGS wholesale",
      "Maize DOC supplier",
      "bulk cattle feed ingredients",
      "agricultural commodity broker Gujarat",
      "Manav Canvassers"
    ],
    canonicalUrl: "https://manavcanvassers.com",
    ogTitle: "Manav Canvassers | Premium Cattle Feed Solutions & Brokerage",
    ogDescription: "Connecting mills, processors, and farmers with verified quality feed commodities at transparent APMC rates.",
    twitterTitle: "Manav Canvassers | Premium Cattle Feed Solutions & Brokerage",
    twitterDescription: "Connecting mills, processors, and farmers with verified quality feed commodities at transparent APMC rates.",
    twitterCard: "summary_large_image",
    noIndex: false,
    noFollow: false,
  },
  {
    _id: "metadata-about",
    slug: "about",
    pageName: "About Us",
    path: "/about",
    metaTitle: "About Us - 30+ Years of Trusted Cattle Feed Brokerage | Manav Canvassers",
    metaDescription: "Learn about Manav Canvassers, our 30+ year heritage in APMC Vadodara grain & feed brokerage, and our pan-India cattle-feed ingredient sourcing network.",
    keywords: [
      "about Manav Canvassers",
      "cattle feed broker Vadodara",
      "APMC grain market Hathi Khana",
      "feed commodity sourcing Gujarat",
      "agro brokerage history",
      "Maize DDGS sourcing partner",
      "agricultural feed broker India"
    ],
    canonicalUrl: "https://manavcanvassers.com/about",
    ogTitle: "About Manav Canvassers - 30+ Years of Sourcing Excellence",
    ogDescription: "Bridging processors, feed millers, and livestock farmers with trusted commodity brokerage across India.",
    twitterTitle: "About Manav Canvassers - 30+ Years of Sourcing Excellence",
    twitterDescription: "Bridging processors, feed millers, and livestock farmers with trusted commodity brokerage across India.",
    twitterCard: "summary_large_image",
    noIndex: false,
    noFollow: false,
  },
  {
    _id: "metadata-products",
    slug: "products",
    pageName: "Products Catalog",
    path: "/products",
    metaTitle: "Products We Deal In - Maize DDGS, Rice DDGS, DOC & Feed Ingredients | Manav Canvassers",
    metaDescription: "Explore our bulk cattle-feed ingredients: Maize DDGS, Maize DOC, Rice DDGS, Wheat Bran, Rapeseed & Groundnut DOC sourced directly from verified mills for dairy and livestock businesses.",
    keywords: [
      "cattle feed ingredients",
      "buy Maize DDGS",
      "buy Rice DDGS",
      "Maize DOC price",
      "Wheat bran bulk",
      "Groundnut DOC cattle feed",
      "commercial cattle feed APMC",
      "feed ingredients wholesale Gujarat"
    ],
    canonicalUrl: "https://manavcanvassers.com/products",
    ogTitle: "Cattle Feed Ingredients & Agricultural Commodities - Manav Canvassers",
    ogDescription: "Wholesale sourcing for Maize DDGS, DOC, Rice DDGS, and balanced cattle nutrition ingredients from APMC Vadodara.",
    twitterTitle: "Cattle Feed Ingredients & Agricultural Commodities - Manav Canvassers",
    twitterDescription: "Wholesale sourcing for Maize DDGS, DOC, Rice DDGS, and balanced cattle nutrition ingredients from APMC Vadodara.",
    twitterCard: "summary_large_image",
    noIndex: false,
    noFollow: false,
  },
  {
    _id: "metadata-customers",
    slug: "customers",
    pageName: "Who We Serve",
    path: "/customers",
    metaTitle: "Who We Serve - Dairy Farms, Feed Mills & Agro Traders | Manav Canvassers",
    metaDescription: "Partnering with commercial dairy farms, industrial cattle-feed manufacturers, agricultural distributors, and bulk commodity traders across India for reliable feed procurement.",
    keywords: [
      "Feed Mills Sourcing India",
      "Dairy Farm Cattle Feed Supplier",
      "Commercial Agro Traders Gujarat",
      "Livestock Feed Procurement",
      "Cattle Feed Wholesaler Vadodara",
      "B2B Cattle Feed Solutions"
    ],
    canonicalUrl: "https://manavcanvassers.com/customers",
    ogTitle: "Who We Serve - Powering India's Feed Mills & Dairy Cooperatives",
    ogDescription: "Reliable supply contracts, spot pricing, and logistics for dairy and feed mill operations across India.",
    twitterTitle: "Who We Serve - Powering India's Feed Mills & Dairy Cooperatives",
    twitterDescription: "Reliable supply contracts, spot pricing, and logistics for dairy and feed mill operations across India.",
    twitterCard: "summary_large_image",
    noIndex: false,
    noFollow: false,
  },
  {
    _id: "metadata-contact",
    slug: "contact",
    pageName: "Contact Us",
    path: "/contact",
    metaTitle: "Contact Sourcing Desk - Live Rates & Enquiries | Manav Canvassers",
    metaDescription: "Contact Manav Canvassers at APMC Market, Vadodara, Gujarat for real-time cattle feed brokerage quotes, specifications, and supply logistics.",
    keywords: [
      "contact Manav Canvassers",
      "Jay Maheshwari cattle feed",
      "Alpesh Maheshwari broker",
      "APMC Vadodara phone numbers",
      "cattle feed WhatsApp quote",
      "feed brokerage desk Vadodara"
    ],
    canonicalUrl: "https://manavcanvassers.com/contact",
    ogTitle: "Contact Manav Canvassers - Live Trade Quotes & Sourcing Desk",
    ogDescription: "Direct mobile lines, official WhatsApp desk, and APMC Vadodara office details for live commodity rates.",
    twitterTitle: "Contact Manav Canvassers - Live Trade Quotes & Sourcing Desk",
    twitterDescription: "Direct mobile lines, official WhatsApp desk, and APMC Vadodara office details for live commodity rates.",
    twitterCard: "summary_large_image",
    noIndex: false,
    noFollow: false,
  },
];

async function updateSanity() {
  console.log("Updating page metadata documents in Sanity...");
  for (const page of pageMetadataUpdates) {
    const { _id, ...fields } = page;
    await client
      .patch(_id)
      .set(fields)
      .commit();
    console.log(`✓ Updated ${_id} (${fields.slug}) in Sanity`);
  }

  console.log("\nUpdating siteSettings default SEO in Sanity...");
  await client
    .patch("siteSettings")
    .set({
      "defaultSeo.canonicalUrl": "https://manavcanvassers.com",
      "defaultSeo.metaTitle": "Manav Canvassers | Premium Cattle Feed Solutions & Brokerage | APMC Vadodara",
      "defaultSeo.metaDescription": "Vadodara-based cattle-feed brokerage and sourcing partner connecting businesses with quality cattle-feed ingredients and agricultural commodities across India.",
      "defaultSeo.keywords": [
        "cattle feed brokerage Vadodara",
        "Maize DDGS Gujarat",
        "Rice DDGS India",
        "Maize DOC Supplier",
        "Wheat Bran Wholesale",
        "Animal Nutrition APMC",
        "Manav Canvassers"
      ],
      "defaultSeo.ogTitle": "Manav Canvassers - Premium Cattle Feed Solutions",
      "defaultSeo.ogDescription": "Connecting mills, processors, and farmers with verified quality feed commodities at transparent APMC rates.",
      "defaultSeo.twitterCard": "summary_large_image",
      "defaultSeo.noIndex": false,
      "defaultSeo.noFollow": false,
    })
    .commit();
  console.log("✓ Updated siteSettings defaultSeo in Sanity");

  console.log("\nUpdating SEO fields on all products in Sanity...");
  const products = await client.fetch<Array<{ _id: string; title: string; slug: { current: string }; description: string; tags?: string[] }>>(
    `*[_type == "product"] { _id, title, slug, description, tags }`
  );

  for (const prod of products) {
    const slugStr = prod.slug?.current;
    if (!slugStr) continue;

    const prodSeo = {
      metaTitle: `${prod.title} - Cattle Feed Ingredient | Manav Canvassers`,
      metaDescription: `${prod.description} Sourced and brokered by Manav Canvassers from verified millers and processors across India.`,
      keywords: [
        prod.title,
        `${prod.title} price`,
        `${prod.title} supplier India`,
        `${prod.title} cattle feed`,
        ...(prod.tags || []),
        "APMC Vadodara",
        "feed ingredients",
      ],
      canonicalUrl: `https://manavcanvassers.com/products/${slugStr}`,
      ogTitle: `${prod.title} - Premium Cattle Feed Sourcing`,
      ogDescription: prod.description,
      twitterTitle: `${prod.title} - Manav Canvassers`,
      twitterDescription: prod.description,
      twitterCard: "summary_large_image",
      noIndex: false,
      noFollow: false,
    };

    await client
      .patch(prod._id)
      .set({ seo: prodSeo })
      .commit();

    console.log(`✓ Updated product SEO: ${prod.title} (${slugStr})`);
  }

  console.log("\n🎉 All metadata successfully synced into Sanity CMS!");
}

updateSanity().catch((err) => {
  console.error("Error updating Sanity:", err);
  process.exit(1);
});

