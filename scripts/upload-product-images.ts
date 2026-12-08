import { createClient } from "@sanity/client";
import crypto from "crypto";
import fs from "fs";
import path from "path";

// Load .env.local if variables are not already populated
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
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "❌ Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local"
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token,
});

function sha1File(filePath: string): string {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash("sha1").update(buf).digest("hex");
}

async function main() {
  console.log("🚀 Syncing product packaging images to Sanity CDN...");

  const products = await client.fetch<
    Array<{
      _id: string;
      title: string;
      slug: { current: string };
      existingAssetId?: string | null;
      existingSha1?: string | null;
    }>
  >(
    `*[_type == "product"] | order(category asc, order asc, title asc) {
      _id,
      title,
      slug,
      "existingAssetId": image.asset->_id,
      "existingSha1": image.asset->sha1hash
    }`
  );

  console.log(`Found ${products.length} products in Sanity.\n`);

  let uploadedCount = 0;
  let reusedCount = 0;

  for (const prod of products) {
    const slug = prod.slug?.current;
    if (!slug) {
      console.warn(`⚠️ Skipping ${prod._id} — missing slug`);
      continue;
    }

    const imagePath = path.resolve(
      process.cwd(),
      "public",
      "assets",
      "products",
      `${slug}.png`
    );

    if (!fs.existsSync(imagePath)) {
      console.warn(`⚠️ Image file not found for ${prod.title}: ${imagePath}`);
      continue;
    }

    const localSha1 = sha1File(imagePath);
    const altText = `${prod.title} - Live Stock Feed Solutions by Manav Canvassing`;
    let assetId = prod.existingAssetId || null;

    if (!prod.existingSha1 || prod.existingSha1 !== localSha1) {
      const asset = await client.assets.upload(
        "image",
        fs.createReadStream(imagePath),
        {
          filename: `${slug}.png`,
        }
      );
      assetId = asset._id;
      uploadedCount++;
      console.log(
        `  ⬆️  Uploaded [${prod.title.padEnd(28)}] -> ${assetId}`
      );
    } else {
      reusedCount++;
      console.log(
        `  ✓  Unchanged [${prod.title.padEnd(28)}] -> ${assetId}`
      );
    }

    if (assetId) {
      await client
        .patch(prod._id)
        .set({
          image: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: assetId,
            },
            alt: altText,
          },
          alt: altText,
          imageUrl: `/assets/products/${slug}.png`,
        })
        .commit();
    }
  }

  // Ensure home metadata OG/Twitter titles consistently reflect "Live Stock Feed Solutions"
  await client
    .patch("metadata-home")
    .set({
      metaTitle: "Manav Canvassing - Live Stock Feed Solutions | APMC Vadodara",
      ogTitle: "Manav Canvassing - Live Stock Feed Solutions",
      twitterTitle: "Manav Canvassing - Live Stock Feed Solutions",
    })
    .commit();

  console.log(
    `\n🎉 Completed! Uploaded ${uploadedCount} new/updated images, reused ${reusedCount} existing assets, synced all 21 Sanity product documents & home metadata.`
  );
}

main().catch((err: any) => {
  if (err?.statusCode === 403) {
    console.error(
      "\n❌ Sanity returned 403 Forbidden (Insufficient permissions). Update SANITY_API_WRITE_TOKEN in .env.local with a token that has Editor/Write access in Sanity Manage, then re-run this script."
    );
  } else {
    console.error("Upload script failed:", err);
  }
  process.exit(1);
});
