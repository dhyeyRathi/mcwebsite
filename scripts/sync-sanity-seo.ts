import { createClient } from "@sanity/client";
import fs from "fs";
import path from "path";

const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf-8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i !== -1) {
      const k = t.slice(0, i).trim();
      let v = t.slice(i + 1).trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
      if (!process.env[k]) process.env[k] = v;
    }
  }
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error("❌ Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token,
});

async function main() {
  console.log("🔍 Auditing & completing missing SEO fields in Sanity...");

  const defaultOgPath = path.resolve(process.cwd(), "public", "assets", "company", "grains_display.jpg");
  const defaultAsset = await client.assets.upload(
    "image",
    fs.createReadStream(defaultOgPath),
    { filename: "manav-canvassing-og-default.jpg" }
  );
  const ogRef = {
    _type: "image",
    asset: { _type: "reference", _ref: defaultAsset._id },
    alt: "Manav Canvassing - Live Stock Feed Solutions | APMC Vadodara",
  };
  const twitterRef = {
    _type: "image",
    asset: { _type: "reference", _ref: defaultAsset._id },
  };

  // 1. Complete siteSettings.defaultSeo missing fields
  await client
    .patch("siteSettings")
    .set({
      "defaultSeo.twitterDescription":
        "Connecting mills, processors, and livestock businesses with verified quality feed commodities at transparent APMC rates.",
      "defaultSeo.ogImage": ogRef,
      "defaultSeo.twitterImage": twitterRef,
    })
    .commit();
  console.log("✅ Updated siteSettings.defaultSeo");

  // 2. Complete all 5 metadata docs & align About/Home copy
  const metadataDocs = await client.fetch<Array<{ _id: string; slug: string }>>(
    `*[_type == "metadata"]{ _id, slug }`
  );

  for (const doc of metadataDocs) {
    const patch: Record<string, unknown> = {
      ogImage: ogRef,
      twitterImage: twitterRef,
    };

    if (doc.slug === "about") {
      patch.metaTitle = "About Us - Est. 2017 | 15+ Years Feed Brokerage | Manav Canvassing";
      patch.metaDescription =
        "Established in 2017 in APMC Vadodara with 15+ years of market experience. Manav Canvassing connects mills, farms, and traders with livestock feed commodities across India.";
      patch.ogTitle = "About Manav Canvassing - Est. 2017 | 15+ Years Sourcing Excellence";
      patch.twitterTitle = "About Manav Canvassing - Est. 2017 | 15+ Years Sourcing Excellence";
    } else if (doc.slug === "home") {
      patch.metaTitle = "Manav Canvassing - Live Stock Feed Solutions | APMC Vadodara";
      patch.ogTitle = "Manav Canvassing - Live Stock Feed Solutions";
      patch.twitterTitle = "Manav Canvassing - Live Stock Feed Solutions";
    }

    await client.patch(doc._id).set(patch).commit();
    console.log(`✅ Synced metadata doc: ${doc.slug}`);
  }

  // 3. Complete product.seo ogImage / twitterImage for all products
  const products = await client.fetch<
    Array<{ _id: string; title: string; imageAssetId?: string }>
  >(
    `*[_type == "product"]{ _id, title, "imageAssetId": image.asset->_id }`
  );

  for (const prod of products) {
    const imgAssetId = prod.imageAssetId || defaultAsset._id;
    await client
      .patch(prod._id)
      .set({
        "seo.ogImage": {
          _type: "image",
          asset: { _type: "reference", _ref: imgAssetId },
          alt: `${prod.title} - Live Stock Feed Solutions by Manav Canvassing`,
        },
        "seo.twitterImage": {
          _type: "image",
          asset: { _type: "reference", _ref: imgAssetId },
        },
      })
      .commit();
    console.log(`✅ Synced SEO images for product: ${prod.title}`);
  }

  console.log("\n🎉 All Sanity SEO fields completed!");
}

main().catch((err: any) => {
  if (err?.statusCode === 403) {
    console.error(
      "❌ Sanity returned 403 Forbidden (permission \"update\" / \"create\" required). Update SANITY_API_WRITE_TOKEN in .env.local with Editor access, then run this script again."
    );
  } else {
    console.error("Sanity SEO sync error:", err);
  }
  process.exit(1);
});
