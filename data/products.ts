export interface ProductItem {
  id: string;
  title: string;
  category: "Maize or Corn Products" | "Rice Products" | "Other Products";
  description: string;
  shortDescription?: string;
  image: string;
  alt: string;
  tags: string[];
  featured?: boolean;
  order?: number;
  specifications?: Array<{ key: string; value: string; note?: string }>;
  applications?: string[];
  appearance?: string;
  packaging?: string;
  shelfLife?: string;
  storageInstructions?: string;
}

export const LOCAL_PRODUCT_IMAGE_VERSION = "20261209";

/**
 * Resolves a product image URL (preferring Sanity CDN when present) and appends a
 * version query string to local `/assets/products/` files to bust browser/Next image caches.
 */
export function resolveProductImageSrc(imageUrl?: string, slug?: string): string {
  const trimmed = imageUrl?.trim();
  const base =
    trimmed && trimmed.length > 0
      ? trimmed
      : slug && allProducts.some((p) => p.id === slug)
      ? `/assets/products/${slug}.png`
      : "/assets/company/grains_display.jpg";

  if (base.startsWith("/assets/products/") && !base.includes("?")) {
    return `${base}?v=${LOCAL_PRODUCT_IMAGE_VERSION}`;
  }
  return base;
}

export const allProducts: ProductItem[] = [
  // ═══ Maize or Corn Products (9) ═════════════════════════════
  {
    id: "maize-germs",
    title: "Maize Germs",
    category: "Maize or Corn Products",
    shortDescription:
      "Nutrient-rich maize germ fraction with high oil content for energy-dense feed formulations.",
    description:
      "Maize Germs are the oil-rich germ fraction separated during corn wet-milling. Valued for their high fat and energy content, they serve as a cost-effective energy booster in dairy, poultry, and livestock feed rations. Rich in linoleic acid and Vitamin E, maize germs improve feed palatability and support healthy animal growth.",
    image: "/assets/products/maize-germs.png",
    alt: "Maize Germs cattle feed ingredient by Manav Canvassing",
    tags: ["High Energy", "Oil Rich", "Maize Derived"],
    order: 1,
    specifications: [
      { key: "Crude Fat/Oil", value: "18–22%", note: "Superior energy density for lactating cattle" },
      { key: "Crude Protein", value: "10–12%", note: "Moderate protein for balanced rations" },
      { key: "Crude Fibre", value: "4–6%", note: "Low fibre for high digestibility" },
      { key: "Moisture", value: "≤12%", note: "Ensures extended shelf life" },
      { key: "Ash", value: "≤3%", note: "Minimal mineral residue" },
    ],
    applications: ["Dairy Cattle", "Poultry", "Swine", "Aquafeed"],
    appearance: "Golden yellow flakes and granules",
    packaging: "50 kg PP woven bags, jumbo bags, or bulk",
    shelfLife: "6–12 months in cool, dry storage",
    storageInstructions: "Store in cool, dry place away from direct sunlight. Keep bags sealed to prevent moisture ingress.",
  },
  {
    id: "maize-fibre",
    title: "Maize Fibre",
    category: "Maize or Corn Products",
    shortDescription:
      "High-fibre maize by-product ideal for ruminant diets and digestive health support.",
    description:
      "Maize Fibre is a starch-extraction by-product from the wet-milling of corn, retaining the bran and pericarp fractions. Its high digestible fibre content makes it an excellent roughage substitute in ruminant diets, promoting healthy rumen function while providing moderate energy and protein.",
    image: "/assets/products/maize-fibre.png",
    alt: "Maize Fibre cattle feed ingredient by Manav Canvassing",
    tags: ["High Fibre", "Digestive Health", "Ruminant Diet"],
    order: 2,
    specifications: [
      { key: "Crude Fibre", value: "18–22%", note: "Supports healthy rumen fermentation" },
      { key: "Crude Protein", value: "8–10%", note: "Moderate protein contribution" },
      { key: "Moisture", value: "≤12%", note: "Controlled for storage stability" },
      { key: "Fat/Oil", value: "2–4%", note: "Low-fat energy supplement" },
      { key: "Total Digestible Nutrients", value: "65–70%", note: "Good digestibility for cattle" },
    ],
    applications: ["Dairy Cattle", "Beef Cattle", "Buffalo"],
    appearance: "Light golden fibrous strands",
    packaging: "50 kg PP woven bags or bulk",
    shelfLife: "6–9 months when stored properly",
    storageInstructions: "Keep in a dry, well-ventilated area. Avoid humid conditions.",
  },
  {
    id: "enrich-fibre-csl",
    title: "Enrich Fibre (CSL)",
    category: "Maize or Corn Products",
    shortDescription:
      "Corn Steep Liquor–enriched fibre with enhanced protein and lactic acid for feed palatability.",
    description:
      "Enrich Fibre (CSL) is maize fibre enriched with Corn Steep Liquor (CSL), a nutrient-dense liquid by-product of the corn wet-milling process. The CSL enrichment boosts the protein content and adds naturally occurring lactic acid, B-vitamins, and amino acids, making it a highly palatable and nutritionally superior feed ingredient.",
    image: "/assets/products/enrich-fibre-csl.png",
    alt: "Enrich Fibre CSL cattle feed ingredient by Manav Canvassing",
    tags: ["CSL Enriched", "High Palatability", "B-Vitamins"],
    order: 3,
    specifications: [
      { key: "Crude Protein", value: "20–25%", note: "CSL enrichment boosts protein substantially" },
      { key: "Lactic Acid", value: "15–20%", note: "Natural preservative and palatability enhancer" },
      { key: "Crude Fibre", value: "10–14%", note: "Balanced fibre for gut health" },
      { key: "Moisture", value: "≤12%", note: "Controlled for shelf stability" },
      { key: "Fat/Oil", value: "2–4%", note: "Moderate energy supplementation" },
    ],
    applications: ["Dairy Cattle", "Poultry", "Swine", "Feed Concentrates"],
    appearance: "Dark amber to brown granules",
    packaging: "50 kg PP woven bags or bulk",
    shelfLife: "4–6 months in dry storage",
    storageInstructions: "Store in a cool, dry place. Use within recommended shelf life.",
  },
  {
    id: "corn-gluten",
    title: "Corn Gluten",
    category: "Maize or Corn Products",
    shortDescription:
      "Premium high-protein corn gluten meal for poultry pigmentation and livestock growth.",
    description:
      "Corn Gluten Meal is the protein-rich fraction obtained after starch and germ extraction from maize during wet milling. With crude protein levels of 60–65%, it is one of the most concentrated plant protein sources available, widely used in poultry feed for its xanthophyll content that enhances skin and egg yolk pigmentation.",
    image: "/assets/products/corn-gluten.png",
    alt: "Corn Gluten Meal cattle feed ingredient by Manav Canvassing",
    tags: ["Ultra High Protein", "Pigmentation", "Poultry Grade"],
    featured: true,
    order: 4,
    specifications: [
      { key: "Crude Protein", value: "60–65%", note: "One of the highest plant protein concentrations" },
      { key: "Crude Fat", value: "2–5%", note: "Low fat, high-protein profile" },
      { key: "Crude Fibre", value: "≤2%", note: "Minimal fibre for maximum nutrient density" },
      { key: "Moisture", value: "≤10%", note: "Very low moisture for stability" },
      { key: "Xanthophyll", value: "200–400 ppm", note: "Natural pigment for egg yolk and broiler skin" },
    ],
    applications: ["Poultry", "Aquafeed", "Pet Food", "Dairy Cattle"],
    appearance: "Bright yellow fine powder",
    packaging: "50 kg PP bags, 25 kg bags on request",
    shelfLife: "12 months in cool, dry conditions",
    storageInstructions: "Store in cool, dry, well-ventilated area. Keep away from moisture.",
  },
  {
    id: "maize-ddgs",
    title: "Maize DDGS",
    category: "Maize or Corn Products",
    shortDescription:
      "High-protein dried distillers grains with solubles — the go-to ethanol co-product for cattle feed.",
    description:
      "Maize DDGS (Distillers' Dried Grains with Solubles) is a premium co-product of the ethanol industry, created during the fermentation of maize. Once ethanol is extracted, the remaining nutrients are concentrated, dried, and processed into a consistent, nutrient-dense raw material trusted by feed manufacturers across India. Rich in bypass protein, fibre, fat, and essential minerals, Maize DDGS reduces dependence on multiple raw materials while maintaining formulation quality.",
    image: "/assets/products/maize-ddgs.png",
    alt: "Maize DDGS cattle feed ingredient by Manav Canvassing",
    tags: ["High Protein", "Energy Rich", "Ethanol Co-Product", "Featured"],
    featured: true,
    order: 5,
    specifications: [
      { key: "Crude Protein", value: "28–32%", note: "Excellent bypass protein for ruminants" },
      { key: "Crude Fat", value: "8–12%", note: "High energy density for lactating cattle" },
      { key: "Crude Fibre", value: "7–10%", note: "Supports healthy gut motility" },
      { key: "Moisture", value: "≤12%", note: "Controlled drying for shelf stability" },
      { key: "Ash", value: "≤6%", note: "Balanced mineral content" },
      { key: "Total Digestible Nutrients", value: "80–85%", note: "Superior digestibility" },
    ],
    applications: ["Dairy Cattle", "Beef Cattle", "Poultry", "Swine", "Aquafeed"],
    appearance: "Golden yellow to brown granular meal",
    packaging: "50 kg PP woven bags, jumbo bags, or bulk tanker",
    shelfLife: "6–12 months when stored properly",
    storageInstructions: "Store in a cool, dry place away from direct sunlight. Keep bags sealed.",
  },
  {
    id: "maize-doc",
    title: "Maize DOC",
    category: "Maize or Corn Products",
    shortDescription:
      "De-oiled maize cake — low-fat, protein-rich residue after oil extraction from maize.",
    description:
      "Maize DOC (De-Oiled Cake) is the residual meal obtained after solvent extraction of oil from maize cake. With its low fat content and moderate protein, it serves as a reliable and affordable protein source in compound cattle-feed formulations. Its consistent quality and availability make it a staple ingredient for feed millers across India.",
    image: "/assets/products/maize-doc.png",
    alt: "Maize DOC cattle feed ingredient by Manav Canvassing",
    tags: ["De-Oiled Cake", "Low Fat", "Affordable Protein", "Featured"],
    featured: true,
    order: 6,
    specifications: [
      { key: "Crude Protein", value: "18–20%", note: "Reliable protein source for compound feed" },
      { key: "Crude Fat", value: "≤2%", note: "Minimal residual oil after solvent extraction" },
      { key: "Crude Fibre", value: "6–8%", note: "Moderate fibre for digestive balance" },
      { key: "Moisture", value: "≤12%", note: "Good storage stability" },
      { key: "Ash", value: "≤4%", note: "Low mineral residue" },
    ],
    applications: ["Dairy Cattle", "Beef Cattle", "Poultry", "Feed Mills"],
    appearance: "Light tan crumbles and meal",
    packaging: "50 kg PP woven bags or bulk",
    shelfLife: "6–9 months in cool, dry storage",
    storageInstructions: "Store in a dry, ventilated area away from direct sunlight.",
  },
  {
    id: "corn-grit",
    title: "Corn Grit",
    category: "Maize or Corn Products",
    shortDescription:
      "Coarsely ground maize endosperm with high starch and energy for feed formulations.",
    description:
      "Corn Grit is the coarsely ground endosperm fraction of maize, rich in starch and metabolizable energy. It is widely used as a carbohydrate and energy base in compound cattle-feed, poultry mash, and pellet formulations. Its uniform particle size ensures consistent mixing and feed quality.",
    image: "/assets/products/corn-grit.png",
    alt: "Corn Grit cattle feed ingredient by Manav Canvassing",
    tags: ["High Starch", "Energy Base", "Uniform Grind"],
    order: 7,
    specifications: [
      { key: "Starch", value: "65–70%", note: "Primary energy source in feed" },
      { key: "Crude Protein", value: "7–9%", note: "Moderate protein contribution" },
      { key: "Moisture", value: "≤14%", note: "Standard safe moisture level" },
      { key: "Crude Fibre", value: "≤2%", note: "Very low fibre, high energy" },
      { key: "Fat/Oil", value: "≤2%", note: "Lean carbohydrate source" },
    ],
    applications: ["Poultry", "Cattle Feed", "Pellet Manufacturing"],
    appearance: "Pale yellow coarse granules",
    packaging: "50 kg PP woven bags or bulk",
    shelfLife: "6–12 months in dry conditions",
    storageInstructions: "Store in cool, dry, pest-free environment.",
  },
  {
    id: "maize-chuni",
    title: "Maize Chuni (Hominy Feed)",
    category: "Maize or Corn Products",
    shortDescription:
      "Traditional maize by-product combining bran, germ, and endosperm for balanced livestock nutrition.",
    description:
      "Maize Chuni, also known as Hominy Feed, is a by-product of maize dry-milling that includes a mix of bran, broken endosperm, and germ fragments. It is a cost-effective, energy-dense ingredient widely used in traditional livestock feed formulations across India, particularly favored in dairy cattle and buffalo diets for its palatability and balanced nutritional profile.",
    image: "/assets/products/maize-chuni.png",
    alt: "Maize Chuni Hominy Feed by Manav Canvassing",
    tags: ["Traditional Feed", "Cost Effective", "Dairy Favorite"],
    order: 8,
    specifications: [
      { key: "Crude Protein", value: "10–12%", note: "Balanced protein for mixed rations" },
      { key: "Crude Fibre", value: "6–8%", note: "Moderate fibre for gut health" },
      { key: "Moisture", value: "≤12%", note: "Good storage stability" },
      { key: "Fat/Oil", value: "4–6%", note: "Energy from residual germ oil" },
      { key: "Total Digestible Nutrients", value: "70–75%", note: "Good overall digestibility" },
    ],
    applications: ["Dairy Cattle", "Buffalo", "Beef Cattle", "Small Ruminants"],
    appearance: "Mixed white and yellow flakes",
    packaging: "50 kg PP woven bags or bulk",
    shelfLife: "4–6 months in dry storage",
    storageInstructions: "Store in dry, ventilated area. Consume within shelf life.",
  },
  {
    id: "maize-oil-cake",
    title: "Maize Oil Cake",
    category: "Maize or Corn Products",
    shortDescription:
      "Expeller-pressed maize cake with residual oil for energy-rich feed formulations.",
    description:
      "Maize Oil Cake is the solid residue remaining after mechanical (expeller) extraction of oil from maize germs. Unlike de-oiled cake, it retains a significant amount of residual oil (6–8%), making it a richer energy source. It is valued in cattle-feed and dairy rations for its palatability and contribution to both protein and energy in the diet.",
    image: "/assets/products/maize-oil-cake.png",
    alt: "Maize Oil Cake cattle feed ingredient by Manav Canvassing",
    tags: ["Oil Rich", "Expeller Pressed", "Energy Dense"],
    order: 9,
    specifications: [
      { key: "Crude Protein", value: "8–10%", note: "Moderate protein from residual germ" },
      { key: "Crude Fat/Oil", value: "6–8%", note: "Significant residual oil for energy" },
      { key: "Moisture", value: "≤12%", note: "Safe moisture for storage" },
      { key: "Crude Fibre", value: "8–10%", note: "Moderate fibre content" },
      { key: "Total Digestible Nutrients", value: "70–75%", note: "Good energy value" },
    ],
    applications: ["Dairy Cattle", "Beef Cattle", "Buffalo"],
    appearance: "Dark yellow compressed cake crumbles",
    packaging: "50 kg PP woven bags or bulk",
    shelfLife: "3–6 months due to higher oil content",
    storageInstructions: "Store in a cool, dry place. Use early to avoid rancidity from residual oil.",
  },

  // ═══ Rice Products (4) ══════════════════════════════════════
  {
    id: "rice-ddgs",
    title: "Rice DDGS",
    category: "Rice Products",
    shortDescription:
      "Protein-concentrated co-product of rice-based ethanol production for cost-effective feed formulation.",
    description:
      "Rice DDGS (Distillers' Dried Grains with Solubles) is a protein-concentrated by-product of rice-based ethanol production. Supplied as a cost-effective, high-performance alternative to conventional protein sources, it is used across poultry, cattle, swine, and aquafeed formulations. Its naturally high bypass protein content makes it particularly valuable in dairy cattle diets.",
    image: "/assets/products/rice-ddgs.png",
    alt: "Rice DDGS cattle feed ingredient by Manav Canvassing",
    tags: ["High Protein", "Bypass Protein", "Ethanol Co-Product", "Featured"],
    featured: true,
    order: 1,
    specifications: [
      { key: "Crude Protein", value: "40–45%", note: "Premium-grade bypass protein for ruminants" },
      { key: "Crude Fat/Oil", value: "3–5%", note: "Supports energy density and stamina" },
      { key: "Crude Fibre", value: "3–5%", note: "Low fibre, high nutrient density" },
      { key: "Moisture", value: "≤10%", note: "Extended shelf life, limits mycotoxin risk" },
      { key: "Ash", value: "≤8%", note: "Mineral-rich from rice hull fractions" },
    ],
    applications: ["Dairy Cattle", "Poultry", "Swine", "Aquafeed"],
    appearance: "Beige to light brown granular meal",
    packaging: "50 kg PP woven bags, jumbo bags, or bulk",
    shelfLife: "6–12 months in cool, dry conditions",
    storageInstructions: "Store in cool, dry place away from moisture and sunlight.",
  },
  {
    id: "rice-oil-polish",
    title: "Rice Oil Polish",
    category: "Rice Products",
    shortDescription:
      "Fine rice-milling by-product with high oil content for energy-dense livestock diets.",
    description:
      "Rice Oil Polish is a fine by-product of the rice milling process, containing the pericarp, aleurone layer, and germ of the rice kernel. It is valued for its high oil content (12–18%), providing excellent metabolizable energy in livestock diets. It is widely used in dairy cattle, poultry, and swine rations as an energy-dense supplement.",
    image: "/assets/products/rice-oil-polish.png",
    alt: "Rice Oil Polish cattle feed ingredient by Manav Canvassing",
    tags: ["High Oil", "Energy Dense", "Rice By-product"],
    order: 2,
    specifications: [
      { key: "Crude Fat/Oil", value: "12–18%", note: "One of the richest plant oil sources" },
      { key: "Crude Protein", value: "10–12%", note: "Moderate protein contribution" },
      { key: "Crude Fibre", value: "5–7%", note: "Moderate fibre for gut function" },
      { key: "Moisture", value: "≤12%", note: "Controlled for storage stability" },
      { key: "Total Digestible Nutrients", value: "80–85%", note: "Excellent digestibility" },
    ],
    applications: ["Dairy Cattle", "Poultry", "Swine"],
    appearance: "Fine cream-colored to off-white powder",
    packaging: "50 kg PP bags or bulk",
    shelfLife: "2–4 months (fresh use recommended due to oil content)",
    storageInstructions: "Store in cool, dry conditions. Use promptly — high oil content causes rancidity if stored long.",
  },
  {
    id: "de-oiled-rice-bran",
    title: "De-Oiled Rice Bran",
    category: "Rice Products",
    shortDescription:
      "Solvent-extracted rice bran with low fat and moderate protein for balanced feed rations.",
    description:
      "De-Oiled Rice Bran (DORB) is obtained after solvent extraction of oil from raw rice bran. With its low residual fat and moderate protein content, it is one of the most widely used feed ingredients in India. It provides dietary fibre, energy, and essential B-vitamins, making it a staple in dairy cattle, poultry, and compound feed formulations.",
    image: "/assets/products/de-oiled-rice-bran.png",
    alt: "De-Oiled Rice Bran cattle feed ingredient by Manav Canvassing",
    tags: ["Low Fat", "High Fibre", "Staple Ingredient"],
    order: 3,
    specifications: [
      { key: "Crude Protein", value: "14–16%", note: "Moderate, affordable protein source" },
      { key: "Crude Fat", value: "≤1.5%", note: "Very low fat after solvent extraction" },
      { key: "Crude Fibre", value: "12–16%", note: "Promotes healthy digestion in ruminants" },
      { key: "Moisture", value: "≤10%", note: "Excellent storage stability" },
      { key: "Silica/Sand", value: "≤3%", note: "Quality-controlled for feed-grade purity" },
    ],
    applications: ["Dairy Cattle", "Poultry", "Feed Mills", "Compound Feed"],
    appearance: "Light brown flakes and fine meal",
    packaging: "50 kg PP woven bags or bulk",
    shelfLife: "6–12 months in dry conditions",
    storageInstructions: "Store in cool, dry, well-ventilated area.",
  },
  {
    id: "rice-broken",
    title: "Rice Broken",
    category: "Rice Products",
    shortDescription:
      "Carbohydrate-rich broken rice grains for high-energy livestock feed formulations.",
    description:
      "Rice Broken consists of fractured rice kernels produced during the milling process. As a highly digestible starch and energy source, broken rice is used across various animal-feed applications to boost the energy density of rations. Its high palatability and easy digestibility make it especially suitable for young animals and poultry.",
    image: "/assets/products/rice-broken.png",
    alt: "Rice Broken cattle feed ingredient by Manav Canvassing",
    tags: ["Carbohydrate Source", "High Energy", "Easy Digest"],
    order: 4,
    specifications: [
      { key: "Starch", value: "75–80%", note: "Primary high-energy carbohydrate source" },
      { key: "Crude Protein", value: "6–8%", note: "Low protein, energy-focused" },
      { key: "Moisture", value: "≤14%", note: "Standard safe moisture" },
      { key: "Crude Fibre", value: "≤1%", note: "Very low fibre, highly digestible" },
      { key: "Fat/Oil", value: "≤1%", note: "Lean energy source" },
    ],
    applications: ["Poultry", "Dairy Cattle", "Swine", "Pet Food"],
    appearance: "Small white to off-white broken grains",
    packaging: "50 kg PP bags, jumbo bags, or bulk",
    shelfLife: "12 months in dry conditions",
    storageInstructions: "Store in cool, dry, pest-free conditions.",
  },

  // ═══ Other Products (8) ═════════════════════════════════════
  {
    id: "gn-oil-cake",
    title: "GN Oil Cake",
    category: "Other Products",
    shortDescription:
      "Expeller-pressed groundnut cake with residual oil — a premium protein and energy source.",
    description:
      "GN Oil Cake (Groundnut Oil Cake) is the solid residue remaining after mechanical pressing of groundnuts for oil. With significant residual oil content and high protein, it is one of the most palatable and nutritious oilseed cakes available. Widely used in dairy cattle and livestock diets, it enhances milk yield and supports muscular development.",
    image: "/assets/products/gn-oil-cake.png",
    alt: "GN Oil Cake cattle feed ingredient by Manav Canvassing",
    tags: ["Premium Protein", "Oil Rich", "Dairy Favorite"],
    order: 1,
    specifications: [
      { key: "Crude Protein", value: "40–45%", note: "One of the richest oilseed protein sources" },
      { key: "Crude Fat/Oil", value: "6–8%", note: "Residual oil for energy density" },
      { key: "Crude Fibre", value: "5–7%", note: "Moderate fibre for digestive balance" },
      { key: "Moisture", value: "≤10%", note: "Good storage stability" },
      { key: "Aflatoxin", value: "Tested", note: "Quality-checked to meet feed-grade safety limits" },
    ],
    applications: ["Dairy Cattle", "Beef Cattle", "Buffalo", "Poultry"],
    appearance: "Dark brown compressed cake chunks",
    packaging: "50 kg PP bags or bulk",
    shelfLife: "3–6 months in cool, dry storage",
    storageInstructions: "Store in cool, dry, well-ventilated area. Monitor aflatoxin levels in humid climates.",
  },
  {
    id: "gn-doc",
    title: "GN DOC",
    category: "Other Products",
    shortDescription:
      "Solvent-extracted groundnut de-oiled cake for high-protein, low-fat feed formulations.",
    description:
      "GN DOC (Groundnut De-Oiled Cake) is the residual meal obtained after solvent extraction of oil from groundnut cake. With its very low fat content and high protein concentration, it serves as a premium plant protein source in compound cattle-feed and poultry rations. Its superior amino acid profile supports healthy muscle growth and milk production.",
    image: "/assets/products/gn-doc.png",
    alt: "GN DOC cattle feed ingredient by Manav Canvassing",
    tags: ["High Protein", "Low Fat", "Oilseed Derived"],
    order: 2,
    specifications: [
      { key: "Crude Protein", value: "45–48%", note: "Exceptional plant protein concentration" },
      { key: "Crude Fat", value: "≤1.5%", note: "Minimal residual oil" },
      { key: "Crude Fibre", value: "5–7%", note: "Moderate fibre, good digestibility" },
      { key: "Moisture", value: "≤10%", note: "Extended shelf life" },
      { key: "Ash", value: "≤6%", note: "Clean mineral profile" },
    ],
    applications: ["Dairy Cattle", "Poultry", "Aquafeed", "Feed Mills"],
    appearance: "Tan to light brown fine meal",
    packaging: "50 kg PP bags or bulk",
    shelfLife: "6–9 months in dry storage",
    storageInstructions: "Store in cool, dry area. Monitor for aflatoxin in high-humidity conditions.",
  },
  {
    id: "rapeseed-doc",
    title: "Rapeseed DOC",
    category: "Other Products",
    shortDescription:
      "Solvent-extracted rapeseed/mustard meal — a balanced protein source with glucosinolate control.",
    description:
      "Rapeseed DOC (De-Oiled Cake) is the residual meal obtained after solvent extraction of oil from rapeseed (mustard seed). It provides a well-balanced amino acid profile with a notable concentration of methionine and cysteine. Modern processing reduces glucosinolate levels, making it safe and effective in cattle, poultry, and swine diets.",
    image: "/assets/products/rapeseed-doc.png",
    alt: "Rapeseed DOC cattle feed ingredient by Manav Canvassing",
    tags: ["Balanced Amino Acids", "Oilseed Derived", "Methionine Source"],
    order: 3,
    specifications: [
      { key: "Crude Protein", value: "35–38%", note: "Good protein with methionine and cysteine" },
      { key: "Crude Fat", value: "≤2%", note: "Low residual oil" },
      { key: "Crude Fibre", value: "10–12%", note: "Higher fibre suits ruminant diets" },
      { key: "Moisture", value: "≤12%", note: "Good storage stability" },
      { key: "Glucosinolates", value: "Controlled", note: "Processed to feed-safe levels" },
    ],
    applications: ["Dairy Cattle", "Poultry", "Swine", "Aquafeed"],
    appearance: "Dark brown granular meal",
    packaging: "50 kg PP bags or bulk",
    shelfLife: "6–9 months in cool, dry conditions",
    storageInstructions: "Store in dry, ventilated area. Avoid humid conditions.",
  },
  {
    id: "wheat-bran",
    title: "Wheat Bran",
    category: "Other Products",
    shortDescription:
      "Wheat-milling by-product rich in fibre and B-vitamins — a dairy cattle dietary staple.",
    description:
      "Wheat Bran is the outer husk layer of the wheat kernel, removed during flour milling. It is one of the most widely used feed ingredients in India, valued for its high dietary fibre, B-vitamin content, and laxative properties that promote healthy digestion in cattle. It is a staple in dairy rations, buffalo diets, and compound feed formulations.",
    image: "/assets/products/wheat-bran.png",
    alt: "Wheat Bran cattle feed ingredient by Manav Canvassing",
    tags: ["Fibre Rich", "Dairy Staple", "B-Vitamins"],
    order: 4,
    specifications: [
      { key: "Crude Protein", value: "14–16%", note: "Moderate protein for balanced rations" },
      { key: "Crude Fibre", value: "10–12%", note: "Promotes healthy digestion and gut motility" },
      { key: "Moisture", value: "≤12%", note: "Good storage stability" },
      { key: "Fat/Oil", value: "3–5%", note: "Moderate energy from residual wheat germ oil" },
      { key: "Total Digestible Nutrients", value: "65–70%", note: "Good digestibility for cattle" },
    ],
    applications: ["Dairy Cattle", "Buffalo", "Poultry", "Horse Feed"],
    appearance: "Golden brown flakes and coarse particles",
    packaging: "40/50 kg PP bags or bulk",
    shelfLife: "4–6 months in dry conditions",
    storageInstructions: "Store in dry, pest-free area. Avoid damp storage.",
  },
  {
    id: "pellet-feed",
    title: "Pellet Feed",
    category: "Other Products",
    shortDescription:
      "Ready-to-use compressed pellet feed for balanced, hassle-free livestock nutrition.",
    description:
      "Pellet Feed is a ready-to-use, complete or supplementary feed in compressed pellet form. It combines multiple raw materials — protein meals, energy sources, minerals, and vitamins — into a uniform, dust-free pellet that ensures every bite delivers balanced nutrition. Pelleting improves feed conversion ratio, reduces wastage, and simplifies feeding management for dairy farms and livestock operations.",
    image: "/assets/products/pellet-feed.png",
    alt: "Pellet Feed cattle feed by Manav Canvassing",
    tags: ["Complete Feed", "Ready To Use", "Dust Free"],
    order: 5,
    specifications: [
      { key: "Crude Protein", value: "16–22%", note: "Formulated to meet specific livestock needs" },
      { key: "Crude Fat", value: "3–5%", note: "Balanced energy component" },
      { key: "Crude Fibre", value: "8–12%", note: "Optimized for ruminant digestion" },
      { key: "Moisture", value: "≤12%", note: "Pellet integrity and shelf stability" },
      { key: "Pellet Size", value: "4–8 mm", note: "Optimized for cattle and dairy feeding" },
    ],
    applications: ["Dairy Cattle", "Beef Cattle", "Buffalo", "Goat", "Sheep"],
    appearance: "Cylindrical dark brown compressed pellets",
    packaging: "50 kg PP bags or bulk",
    shelfLife: "3–6 months in dry conditions",
    storageInstructions: "Store in cool, dry, pest-free area. Avoid crushing pellets.",
  },
  {
    id: "cottonseed-doc",
    title: "Cottonseed DOC",
    category: "Other Products",
    shortDescription:
      "High-protein solvent-extracted cottonseed meal for ruminant feed formulations.",
    description:
      "Cottonseed DOC (De-Oiled Cake) is the residual meal after solvent extraction of oil from cottonseed. With crude protein levels of 38–42%, it is a valuable and affordable protein source for ruminant diets. Its high fibre content suits cattle and buffalo feeding. Modern processing controls gossypol levels for safe inclusion rates.",
    image: "/assets/products/cottonseed-doc.png",
    alt: "Cottonseed DOC cattle feed ingredient by Manav Canvassing",
    tags: ["High Protein", "Ruminant Grade", "Affordable"],
    order: 6,
    specifications: [
      { key: "Crude Protein", value: "38–42%", note: "Strong protein at competitive cost" },
      { key: "Crude Fat", value: "≤1.5%", note: "Minimal residual oil" },
      { key: "Crude Fibre", value: "12–16%", note: "High fibre suits ruminant digestion" },
      { key: "Moisture", value: "≤10%", note: "Excellent storage stability" },
      { key: "Free Gossypol", value: "≤0.04%", note: "Controlled to safe feed-grade levels" },
    ],
    applications: ["Dairy Cattle", "Beef Cattle", "Buffalo"],
    appearance: "Dark brown fine meal",
    packaging: "50 kg PP bags or bulk",
    shelfLife: "6–9 months in dry conditions",
    storageInstructions: "Store in dry, ventilated area. Keep gossypol-sensitive monogastric species away.",
  },
  {
    id: "soya-hulls",
    title: "Soya Hulls",
    category: "Other Products",
    shortDescription:
      "Soybean seed coat — a highly digestible fibre source for ruminant diets.",
    description:
      "Soya Hulls are the outer seed coat of soybeans, removed during processing. Despite their high fibre content, soya hulls are remarkably digestible (over 90% NDF digestibility), making them an excellent forage extender and energy source in dairy cattle diets. They can partially replace both forages and concentrates, offering flexibility in ration balancing.",
    image: "/assets/products/soya-hulls.png",
    alt: "Soya Hulls cattle feed ingredient by Manav Canvassing",
    tags: ["Digestible Fibre", "Forage Extender", "Ruminant Grade"],
    order: 7,
    specifications: [
      { key: "Crude Protein", value: "10–12%", note: "Moderate protein from hull fraction" },
      { key: "Crude Fibre", value: "32–36%", note: "High fibre but highly digestible (>90% NDF digestibility)" },
      { key: "Moisture", value: "≤12%", note: "Good shelf stability" },
      { key: "Fat/Oil", value: "≤2%", note: "Low fat content" },
      { key: "Total Digestible Nutrients", value: "75–80%", note: "Exceptional digestibility for a fibre source" },
    ],
    applications: ["Dairy Cattle", "Beef Cattle", "Buffalo", "Goat"],
    appearance: "Light tan flakes",
    packaging: "50 kg PP bags or bulk",
    shelfLife: "6–12 months in dry conditions",
    storageInstructions: "Store in dry, pest-free area. Hulls can absorb moisture — keep sealed.",
  },
  {
    id: "soya-doc",
    title: "Soya DOC",
    category: "Other Products",
    shortDescription:
      "The gold standard of plant protein — solvent-extracted soybean meal for all livestock species.",
    description:
      "Soya DOC (Soybean De-Oiled Cake / Soybean Meal) is the most widely traded and utilized plant protein source in the global animal feed industry. With crude protein of 46–48% and an excellent amino acid profile rich in lysine, it serves as the benchmark against which all other protein meals are measured. Suitable for all livestock species, it is the cornerstone of modern feed formulation.",
    image: "/assets/products/soya-doc.png",
    alt: "Soya DOC Soybean Meal cattle feed ingredient by Manav Canvassing",
    tags: ["Gold Standard", "Highest Protein", "All Species"],
    featured: true,
    order: 8,
    specifications: [
      { key: "Crude Protein", value: "46–48%", note: "Industry benchmark plant protein" },
      { key: "Crude Fat", value: "≤1.5%", note: "Very low fat after solvent extraction" },
      { key: "Crude Fibre", value: "5–7%", note: "Moderate, well-tolerated fibre" },
      { key: "Moisture", value: "≤12%", note: "Standard safe moisture" },
      { key: "Urease Activity", value: "≤0.3 pH rise", note: "Properly toasted — anti-nutritional factors destroyed" },
      { key: "Lysine", value: "2.8–3.0%", note: "Richest plant source of this essential amino acid" },
    ],
    applications: ["Poultry", "Dairy Cattle", "Swine", "Aquafeed", "Pet Food"],
    appearance: "Pale yellow flaky meal",
    packaging: "50 kg PP bags, jumbo bags, or bulk",
    shelfLife: "6–12 months in dry conditions",
    storageInstructions: "Store in cool, dry, well-ventilated area away from moisture.",
  },
];
