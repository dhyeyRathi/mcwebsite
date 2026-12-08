import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "p3t2n012";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!token) {
  console.error("❌ SANITY_API_WRITE_TOKEN missing in .env.local");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token,
});

function replaceBrand(str: string | undefined): string | undefined {
  if (!str) return str;
  return str
    .replace(/MANAV CANVASSERS/g, "MANAV CANVASSING")
    .replace(/Manav Canvassers/g, "Manav Canvassing")
    .replace(/manav canvassers/g, "manav canvassing")
    .replace(/Your Trusted Partner for Premium Cattle Feed Solutions/g, "Live Stock Feed Solutions")
    .replace(/Your Trusted Partner for Cattle Feed Solutions/g, "Live Stock Feed Solutions");
}

function replaceInArray(arr: string[] | undefined): string[] | undefined {
  if (!arr) return arr;
  return arr.map((item) =>
    item
      .replace(/MANAV CANVASSERS/g, "MANAV CANVASSING")
      .replace(/Manav Canvassers/g, "Manav Canvassing")
      .replace(/manav canvassers/g, "manav canvassing")
  );
}

async function main() {
  console.log("🚀 Updating Brand Name in Sanity to 'Manav Canvassing' and tagline to 'Live Stock Feed Solutions'...");

  // 1. Update siteSettings
  const siteSettings = await client.fetch(`*[_type == "siteSettings"][0]`);
  if (siteSettings) {
    console.log("Updating siteSettings document...");
    const updatedDefaultSeo = {
      ...siteSettings.defaultSeo,
      metaTitle: "Manav Canvassing - Live Stock Feed Solutions",
      metaDescription: replaceBrand(siteSettings.defaultSeo?.metaDescription) || "Manav Canvassing is a Vadodara-based livestock-feed brokerage and sourcing partner connecting businesses with quality feed ingredients and agricultural commodities across India.",
      ogTitle: "Manav Canvassing - Live Stock Feed Solutions",
      twitterTitle: "Manav Canvassing - Live Stock Feed Solutions",
      keywords: replaceInArray(siteSettings.defaultSeo?.keywords) || [
        "Manav Canvassing",
        "Live Stock Feed Solutions",
        "Cattle Feed Brokerage Vadodara",
        "Maize DDGS Gujarat",
        "Rice DDGS India",
        "Animal Nutrition APMC",
      ],
    };

    await client
      .patch(siteSettings._id)
      .set({
        companyName: "Manav Canvassing",
        tagline: "Live Stock Feed Solutions",
        defaultSeo: updatedDefaultSeo,
      })
      .commit();
    console.log("✅ siteSettings updated successfully!");
  }

  // 2. Update all metadata documents
  const metadataDocs = await client.fetch(`*[_type == "metadata"]`);
  console.log(`Updating ${metadataDocs.length} metadata documents...`);
  for (const doc of metadataDocs) {
    const patch: any = {
      metaTitle: replaceBrand(doc.metaTitle),
      metaDescription: replaceBrand(doc.metaDescription),
      ogTitle: replaceBrand(doc.ogTitle),
      ogDescription: replaceBrand(doc.ogDescription),
      twitterTitle: replaceBrand(doc.twitterTitle),
      twitterDescription: replaceBrand(doc.twitterDescription),
      keywords: replaceInArray(doc.keywords),
    };

    if (doc.slug === "home") {
      patch.metaTitle = "Manav Canvassing - Live Stock Feed Solutions | APMC Vadodara";
    }

    await client.patch(doc._id).set(patch).commit();
    console.log(`  ✅ Updated metadata doc: ${doc.slug}`);
  }

  // 3. Update all product documents
  const products = await client.fetch(`*[_type == "product"]`);
  console.log(`Updating ${products.length} product documents...`);
  for (const p of products) {
    const patch: any = {
      alt: replaceBrand(p.alt),
      description: replaceBrand(p.description),
      shortDescription: replaceBrand(p.shortDescription),
    };

    if (p.comparisonTable && Array.isArray(p.comparisonTable)) {
      patch.comparisonTable = p.comparisonTable.map((row: any) => ({
        ...row,
        thisProduct: replaceBrand(row.thisProduct),
        traditional: replaceBrand(row.traditional),
      }));
    }

    if (p.seo) {
      patch.seo = {
        ...p.seo,
        metaTitle: replaceBrand(p.seo.metaTitle),
        metaDescription: replaceBrand(p.seo.metaDescription),
        ogTitle: replaceBrand(p.seo.ogTitle),
        ogDescription: replaceBrand(p.seo.ogDescription),
        twitterTitle: replaceBrand(p.seo.twitterTitle),
        twitterDescription: replaceBrand(p.seo.twitterDescription),
        keywords: replaceInArray(p.seo.keywords),
      };
    }

    await client.patch(p._id).set(patch).commit();
    console.log(`  ✅ Updated product: ${p.title}`);
  }

  console.log("\n🎉 Sanity CMS successfully updated with 'Manav Canvassing' and 'Live Stock Feed Solutions'!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

