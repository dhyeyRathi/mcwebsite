import { createClient } from "@sanity/client";
import * as fs from "fs";
import * as path from "path";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "p3t2n012";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!token) {
  console.error("❌ SANITY_API_WRITE_TOKEN is missing in .env.local");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token,
});

interface ProductDefinition {
  id: string;
  title: string;
  slug: string;
  category: "Maize or Corn Products" | "Rice Products" | "Other Products";
  order: number;
  featured: boolean;
  shortDescription: string;
  description: string;
  tags: string[];
  specifications: Array<{ key: string; value: string; note: string }>;
  applications: string[];
  benefits: Array<{ title: string; description: string }>;
  comparisonTable: Array<{ parameter: string; thisProduct: string; traditional: string }>;
  appearance: string;
  packaging: string;
  shelfLife: string;
  storageInstructions: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
}

const products: ProductDefinition[] = [
  // ══════════════════════════════════════════════════════════════
  // 1. Maize or Corn Products (9)
  // ══════════════════════════════════════════════════════════════
  {
    id: "product-maize-germs",
    title: "Maize Germs",
    slug: "maize-germs",
    category: "Maize or Corn Products",
    order: 1,
    featured: false,
    shortDescription: "Nutrient-rich maize germ fraction with high oil content for energy-dense feed formulations.",
    description: "Maize Germs are the oil-rich germ fraction separated during corn wet-milling. Valued for their high fat and energy content, they serve as a cost-effective energy booster in dairy, poultry, and livestock feed rations. Rich in linoleic acid and Vitamin E, maize germs improve feed palatability and support healthy animal growth.",
    tags: ["High Energy", "Oil Rich", "Maize Derived", "Linoleic Acid"],
    specifications: [
      { key: "Crude Fat/Oil", value: "18–22%", note: "Superior energy density for lactating cattle and poultry" },
      { key: "Crude Protein", value: "10–12%", note: "Moderate protein for balanced ration blending" },
      { key: "Crude Fibre", value: "4–6%", note: "Low fibre ensures high nutrient digestibility" },
      { key: "Moisture", value: "≤12%", note: "Controlled to prevent fungal growth and extend shelf life" },
      { key: "Ash", value: "≤3%", note: "Minimal mineral residue indicating purity" },
    ],
    applications: ["Dairy Cattle Rations", "Broiler & Layer Feeds", "Swine Formulations", "Commercial Aquafeed"],
    benefits: [
      { title: "High Energy Density", description: "Contains 18–22% natural corn oil, boosting caloric intake in high-producing dairy cows." },
      { title: "Rich in Linoleic Acid", description: "Essential fatty acids promote healthy coat, skin, and optimal reproductive performance." },
      { title: "Natural Vitamin E", description: "Acts as an antioxidant, enhancing immune response and natural shelf stability." },
      { title: "High Palatability", description: "Natural roasted corn aroma encourages consistent feed intake and reduces bunk wastage." },
    ],
    comparisonTable: [
      { parameter: "Energy Density", thisProduct: "High caloric density from 18–22% natural corn oil", traditional: "Requires added supplemental vegetable oil or tallow" },
      { parameter: "Palatability", thisProduct: "Naturally appealing sweet corn flavor promotes high feed intake", traditional: "Often requires molasses or artificial flavor masking" },
      { parameter: "Formulation Cost", thisProduct: "Cost-effective co-product replacing expensive fats and oil meals", traditional: "Higher cost per unit of metabolizable energy" },
      { parameter: "Digestibility", thisProduct: "Over 85% nutrient digestibility with minimal indigestible fibre", traditional: "Variable digestibility depending on source quality" },
    ],
    appearance: "Golden yellow flakes and granules with pleasant roasted corn aroma",
    packaging: "50 kg HDPE/PP woven bags, 1 MT jumbo bags, or bulk road tanker",
    shelfLife: "6–9 months when stored in cool, dry conditions",
    storageInstructions: "Store in a cool, dry, well-ventilated warehouse away from direct sunlight. Protect from moisture.",
    seo: {
      metaTitle: "Maize Germs Supplier & Wholesale Broker | Manav Canvassing Vadodara",
      metaDescription: "Source premium Maize Germs with 18-22% oil content for dairy and poultry feed. Wholesale broker in APMC Market, Vadodara, Gujarat.",
      keywords: ["Maize Germs", "Corn Germs", "Cattle Feed Ingredients", "Manav Canvassing", "Vadodara APMC", "High Oil Feed"],
    },
  },
  {
    id: "product-maize-fibre",
    title: "Maize Fibre",
    slug: "maize-fibre",
    category: "Maize or Corn Products",
    order: 2,
    featured: false,
    shortDescription: "High-fibre maize by-product ideal for ruminant diets and digestive health support.",
    description: "Maize Fibre is a starch-extraction by-product from the wet-milling of corn, retaining the bran and pericarp fractions. Its high digestible fibre content makes it an excellent roughage substitute in ruminant diets, promoting healthy rumen function while providing moderate energy and protein.",
    tags: ["High Fibre", "Digestive Health", "Ruminant Diet", "Rumen Buffer"],
    specifications: [
      { key: "Crude Fibre", value: "18–22%", note: "Supports healthy rumen fermentation and rumination" },
      { key: "Crude Protein", value: "8–10%", note: "Moderate protein contribution to overall diet" },
      { key: "Moisture", value: "≤12%", note: "Controlled drying for long-term storage stability" },
      { key: "Fat/Oil", value: "2–4%", note: "Mild energy supplementation without rumen upset" },
      { key: "Total Digestible Nutrients", value: "65–70%", note: "High digestibility for cattle and buffaloes" },
    ],
    applications: ["Dairy Cattle Rations", "Buffalo Feeding", "Beef Cattle", "Feed Mill Bulk Diluent"],
    benefits: [
      { title: "Rumen Function Support", description: "Provides effective digestible fibre that stimulates chewing and natural saliva buffering." },
      { title: "Forage Extender", description: "Economically extends green fodder and dry roughage supplies during seasonal shortages." },
      { title: "Acidosis Prevention", description: "Slowly fermenting fibre helps maintain stable rumen pH, mitigating subacute ruminal acidosis." },
      { title: "Bulk Density & Flow", description: "Improves pellet texture and handling properties in compound feed mills." },
    ],
    comparisonTable: [
      { parameter: "Effective Fibre", thisProduct: "Highly digestible hemicellulose and cellulose without heavy lignin", traditional: "Straw/husk carries high indigestible lignin (>10%)" },
      { parameter: "Rumen Acidosis Risk", thisProduct: "Buffers rumen pH naturally by encouraging salivation", traditional: "High-starch grains increase acidosis risk" },
      { parameter: "Energy Contribution", thisProduct: "65–70% TDN provides useful energy alongside fibre", traditional: "Cereal straws provide under 45% TDN" },
      { parameter: "Bunk Acceptance", thisProduct: "Soft texture and neutral corn taste ensure clean bunk feedout", traditional: "Coarse roughage causes sorting and rejection" },
    ],
    appearance: "Light golden to tan fibrous strands and meal",
    packaging: "50 kg PP woven bags or bulk loose truck dispatch",
    shelfLife: "6–9 months when stored properly",
    storageInstructions: "Store in a well-ventilated warehouse. Keep pallets elevated off concrete floors to prevent condensation.",
    seo: {
      metaTitle: "Maize Fibre Supplier | High Digestible Fibre Feed | Manav Canvassing",
      metaDescription: "Wholesale Maize Fibre with 18-22% crude fibre for dairy cattle rations. Sourced from top corn wet-milling plants via Manav Canvassing Vadodara.",
      keywords: ["Maize Fibre", "Corn Fibre", "Ruminant Feed", "Vadodara Feed Broker", "Digestible Fibre"],
    },
  },
  {
    id: "product-enrich-fibre-csl",
    title: "Enrich Fibre (CSL)",
    slug: "enrich-fibre-csl",
    category: "Maize or Corn Products",
    order: 3,
    featured: false,
    shortDescription: "Corn Steep Liquor–enriched fibre with enhanced protein and lactic acid for feed palatability.",
    description: "Enrich Fibre (CSL) is maize fibre enriched with Corn Steep Liquor (CSL), a nutrient-dense liquid by-product of the corn wet-milling process. The CSL enrichment boosts the protein content to 20–25% and adds naturally occurring lactic acid, B-vitamins, and amino acids, making it a highly palatable and nutritionally superior feed ingredient.",
    tags: ["CSL Enriched", "High Palatability", "B-Vitamins", "Lactic Acid"],
    specifications: [
      { key: "Crude Protein", value: "20–25%", note: "CSL liquor enrichment delivers twice the protein of raw fibre" },
      { key: "Lactic Acid", value: "15–20%", note: "Natural organic acidifier improving gut microbiome and aroma" },
      { key: "Crude Fibre", value: "10–14%", note: "Balanced digestible fibre for optimum rumen motility" },
      { key: "Moisture", value: "≤12%", note: "Carefully dried to ensure free-flowing characteristics" },
      { key: "Fat/Oil", value: "2–4%", note: "Moderate energy supplementation" },
    ],
    applications: ["Dairy Cattle Formulations", "Poultry Mash & Pellets", "Swine Diets", "Feed Concentrates"],
    benefits: [
      { title: "Natural Organic Acidifier", description: "Rich lactic acid content lowers gut pH, inhibiting pathogenic bacteria and aiding digestion." },
      { title: "Double Protein Boost", description: "Combines the bulk of maize fibre with the 20–25% protein profile of concentrated steep liquor." },
      { title: "Sweet Fermented Aroma", description: "Distinctive sweet scent triggers appetite, making it ideal for transitioning cattle on feed." },
      { title: "Bioavailable Minerals", description: "Concentrates soluble potassium, phosphorus, and B-complex vitamins from corn steeping." },
    ],
    comparisonTable: [
      { parameter: "Protein Content", thisProduct: "20–25% protein enriched via steep liquor infusion", traditional: "Plain maize fibre delivers only 8–10% protein" },
      { parameter: "Gut Health Action", thisProduct: "15–20% natural lactic acid serves as an organic gut conditioner", traditional: "Requires synthetic acidifier additives in formulation" },
      { parameter: "Palatability", thisProduct: "Intense sweet-malt fermented aroma stimulates cattle appetite", traditional: "Bland raw fibre has neutral appeal" },
      { parameter: "Cost-to-Protein Ratio", thisProduct: "Economical multi-nutrient source reducing DOC requirements", traditional: "Higher expense to match both protein and fibre targets" },
    ],
    appearance: "Dark amber to golden brown granular meal with distinct sweet-fermented aroma",
    packaging: "50 kg PP woven bags with moisture-resistant inner liner",
    shelfLife: "4–6 months in dry storage",
    storageInstructions: "Store in a cool, shaded environment. Seal bags tightly after opening to prevent moisture absorption.",
    seo: {
      metaTitle: "Enrich Fibre (CSL) Supplier | Corn Steep Liquor Feed | Manav Canvassing",
      metaDescription: "Buy wholesale Enrich Fibre (CSL) with 20-25% protein and natural lactic acid. Premium feed ingredient brokered by Manav Canvassing Vadodara.",
      keywords: ["Enrich Fibre", "CSL Fibre", "Corn Steep Liquor", "Cattle Feed", "Manav Canvassing Gujarat"],
    },
  },
  {
    id: "product-corn-gluten",
    title: "Corn Gluten",
    slug: "corn-gluten",
    category: "Maize or Corn Products",
    order: 4,
    featured: true,
    shortDescription: "Premium high-protein corn gluten meal for poultry pigmentation and livestock growth.",
    description: "Corn Gluten Meal (CGM) is the concentrated protein fraction obtained after starch and germ extraction from maize during wet milling. With crude protein levels of 60–65%, it is one of the most concentrated plant protein sources available, widely prized in poultry feed for its natural xanthophyll content that enhances skin and egg yolk pigmentation, and in dairy for high bypass protein.",
    tags: ["Ultra High Protein", "Pigmentation", "Poultry Grade", "Bypass Protein", "Featured"],
    specifications: [
      { key: "Crude Protein", value: "60–65%", note: "Among the highest plant protein concentrations available" },
      { key: "Crude Fat", value: "2–5%", note: "Lean protein with minimal residual oil" },
      { key: "Crude Fibre", value: "≤2%", note: "Virtually fibre-free, maximizing digestible nutrient density" },
      { key: "Moisture", value: "≤10%", note: "Low moisture ensures exceptional keeping quality" },
      { key: "Xanthophyll", value: "200–400 ppm", note: "Natural carotenoid pigment for vibrant yolk and skin color" },
    ],
    applications: ["Poultry Broilers & Layers", "Aquafeed (Shrimp & Fish)", "Pet Food Formulations", "High-Yield Dairy Cattle"],
    benefits: [
      { title: "60–65% Protein Density", description: "Delivers maximum amino acid concentration with minimal volume, freeing formulation space." },
      { title: "Natural Pigmentation", description: "Abundant xanthophyll pigments create rich golden egg yolks and bright broiler skin without chemical dyes." },
      { title: "High Rumen Bypass (RUP)", description: "Naturally resists rumen breakdown, delivering amino acids directly to the small intestine in dairy cows." },
      { title: "Low Ash & Minerals", description: "Low ash content minimizes mineral imbalances in specialized aquaculture and pet food diets." },
    ],
    comparisonTable: [
      { parameter: "Protein Concentration", thisProduct: "60–65% concentrated plant protein", traditional: "Soya DOC (46–48%) or DDGS (28–32%)" },
      { parameter: "Natural Pigmentation", thisProduct: "200–400 ppm natural xanthophyll enhances yolk & skin color", traditional: "Zero pigmentation, requires synthetic carotenoid additives" },
      { parameter: "Rumen Bypass Value", thisProduct: "60–70% RUP bypasses rumen for direct intestinal absorption", traditional: "Most vegetable meals break down heavily in the rumen" },
      { parameter: "Anti-Nutritional Factors", thisProduct: "Free from trypsin inhibitors, glucosinolates, or tannins", traditional: "Raw legume meals contain varying anti-nutrients" },
    ],
    appearance: "Bright golden yellow fine granular meal and powder",
    packaging: "50 kg laminated PP woven bags or 1 MT jumbo bags",
    shelfLife: "12 months when stored in cool, dry conditions",
    storageInstructions: "Store in a clean, dry, well-ventilated area away from direct sunlight. Protect from rain and humidity.",
    seo: {
      metaTitle: "Corn Gluten Meal 60% Supplier | Poultry & Aquafeed | Manav Canvassing",
      metaDescription: "Wholesale Corn Gluten Meal (60-65% protein) with natural xanthophyll for poultry and aquafeed. Sourced across India via Manav Canvassing Vadodara.",
      keywords: ["Corn Gluten Meal", "CGM 60%", "Poultry Pigmentation", "Aquafeed Protein", "Manav Canvassing"],
    },
  },
  {
    id: "product-maize-ddgs",
    title: "Maize DDGS",
    slug: "maize-ddgs",
    category: "Maize or Corn Products",
    order: 5,
    featured: true,
    shortDescription: "High-protein dried distillers grains with solubles — the go-to ethanol co-product for cattle feed.",
    description: "Maize DDGS (Distillers' Dried Grains with Solubles) is a premium co-product of the ethanol industry, created during the fermentation of maize. Once ethanol is extracted, the remaining nutrients are concentrated, dried, and processed into a consistent, nutrient-dense raw material trusted by feed manufacturers across India. Rich in bypass protein, fibre, fat, and essential minerals, Maize DDGS reduces dependence on multiple raw materials while maintaining formulation quality.",
    tags: ["High Protein", "Energy Rich", "Ethanol Co-Product", "Bypass Protein", "Featured"],
    specifications: [
      { key: "Crude Protein", value: "28–32%", note: "High rumen undegradable bypass protein for dairy" },
      { key: "Crude Fat", value: "8–12%", note: "Concentrated corn oil provides high energy density" },
      { key: "Crude Fibre", value: "7–10%", note: "Promotes healthy gut motility without diluting nutrients" },
      { key: "Moisture", value: "≤12%", note: "Controlled thermal drying guarantees shelf stability" },
      { key: "Ash", value: "≤6%", note: "Rich in bioavailable phosphorus and trace minerals" },
      { key: "Total Digestible Nutrients", value: "80–85%", note: "Superior digestibility across ruminant and monogastric animals" },
    ],
    applications: ["Dairy Cattle Rations", "Commercial Beef Feeding", "Poultry Layers & Broilers", "Swine Formulations", "Aquafeed"],
    benefits: [
      { title: "Superior Bypass Protein", description: "Naturally high in rumen undegradable protein (RUP) which bypasses the rumen for direct absorption, boosting milk yield." },
      { title: "Dual Protein + Energy", description: "Combines 28–32% protein with 8–12% oil, reducing the need for separate fat and protein supplementation." },
      { title: "Cost-Effective Soya Replacement", description: "Proven alternative that allows feed manufacturers to replace 20–30% of costly Soya DOC without performance drop." },
      { title: "High Palatability & Low Wastage", description: "Pleasant roasted cereal aroma ensures enthusiastic bunk consumption and minimizes feed rejection." },
    ],
    comparisonTable: [
      { parameter: "Affordability & Cost", thisProduct: "Highly economical co-product stabilizing formulation costs", traditional: "Soya DOC is significantly more expensive per unit of feed" },
      { parameter: "Protein Absorption & Digestion", thisProduct: "Pre-fermented during distillation, making it gentle on gut health with superior bypass value", traditional: "Traditional meals take longer to digest and may cause digestive acidity in ruminants" },
      { parameter: "Energy Contribution", thisProduct: "8–12% natural corn oil provides concentrated metabolizable energy", traditional: "Solvent-extracted DOCs contain under 1.5% residual fat" },
      { parameter: "Phosphorus Availability", thisProduct: "Highly bioavailable phosphorus reduces reliance on inorganic dicalcium phosphate", traditional: "Phytate-bound phosphorus requires phytase supplementation" },
    ],
    appearance: "Golden yellow to reddish-brown granular meal",
    packaging: "50 kg PP woven bags, 1 MT jumbo bags, or bulk tanker dispatch",
    shelfLife: "6–12 months when stored properly",
    storageInstructions: "Store in a cool, dry warehouse. Keep bags sealed to prevent ambient humidity absorption.",
    seo: {
      metaTitle: "Bulk Maize DDGS Supplier in India | Manav Canvassing Vadodara",
      metaDescription: "Reliable wholesale supplier of Maize DDGS (28-32% protein, 8-12% fat) for cattle, poultry, and aquafeed. Connect with Manav Canvassing Vadodara.",
      keywords: ["Maize DDGS", "Corn DDGS", "Cattle Feed Protein", "Vadodara APMC", "Manav Canvassing", "Gujarat DDGS"],
    },
  },
  {
    id: "product-maize-doc",
    title: "Maize DOC",
    slug: "maize-doc",
    category: "Maize or Corn Products",
    order: 6,
    featured: true,
    shortDescription: "De-oiled maize cake — low-fat, protein-rich residue after oil extraction from maize.",
    description: "Maize DOC (De-Oiled Cake) is the residual meal obtained after solvent extraction of oil from maize cake. With its low fat content and moderate protein, it serves as a reliable and affordable protein source in compound cattle-feed formulations. Its consistent quality and year-round availability make it a staple ingredient for feed millers across India.",
    tags: ["De-Oiled Cake", "Low Fat", "Affordable Protein", "Compound Feed", "Featured"],
    specifications: [
      { key: "Crude Protein", value: "18–20%", note: "Dependable, steady vegetable protein source" },
      { key: "Crude Fat", value: "≤2%", note: "Minimal residual oil prevents rancidity and fat oxidation" },
      { key: "Crude Fibre", value: "6–8%", note: "Safe fibre level suited for dairy and commercial feed" },
      { key: "Moisture", value: "≤12%", note: "Ensures extended storage stability" },
      { key: "Ash", value: "≤4%", note: "Low mineral residue reflecting quality extraction" },
    ],
    applications: ["Compound Cattle Feed Mills", "Dairy Farm Rations", "Commercial Livestock", "Feed Pelleting"],
    benefits: [
      { title: "Economical Protein Base", description: "Serves as an affordable foundation protein in commercial mash and pellet formulations." },
      { title: "Exceptional Shelf Stability", description: "Solvent de-oiling removes perishable free fatty acids, ensuring long shelf life without rancidity." },
      { title: "Consistent Quality", description: "Industrial solvent-extraction guarantees tight batch-to-batch protein and moisture specifications." },
      { title: "Excellent Mixing Characteristics", description: "Uniform meal consistency blends smoothly with grains, brans, and mineral premixes." },
    ],
    comparisonTable: [
      { parameter: "Fat Oxidation & Rancidity", thisProduct: "Under 2% residual fat eliminates rancidity risk during hot summer storage", traditional: "Expeller cakes with 6–8% oil oxidize quickly in hot climates" },
      { parameter: "Cost-Per-Protein", thisProduct: "Highly competitive pricing per kilogram of crude protein", traditional: "High-end oilseed meals cost 30–50% more" },
      { parameter: "Consistency", thisProduct: "Industrial solvent extraction yields uniform nutrient parameters", traditional: "Small-mill expeller cakes vary widely batch to batch" },
      { parameter: "Inclusion Flexibility", thisProduct: "Can be included up to 25% of dairy ration without upsetting fat limits", traditional: "High-fat meals must be restricted to prevent milk fat depression" },
    ],
    appearance: "Light tan to light brown meal and crumbles",
    packaging: "50 kg PP woven bags or bulk loose truck dispatch",
    shelfLife: "6–9 months in dry conditions",
    storageInstructions: "Store in a dry, ventilated area away from direct sunlight. Keep on wooden pallets.",
    seo: {
      metaTitle: "Maize DOC Wholesale Supplier | De-Oiled Maize Cake | Manav Canvassing",
      metaDescription: "Source Maize DOC (De-Oiled Cake, 18-20% protein) for cattle feed formulation. Wholesale brokerage desk at APMC Market, Vadodara, Gujarat.",
      keywords: ["Maize DOC", "De-Oiled Maize Cake", "Cattle Feed Millers", "Manav Canvassing Vadodara"],
    },
  },
  {
    id: "product-corn-grit",
    title: "Corn Grit",
    slug: "corn-grit",
    category: "Maize or Corn Products",
    order: 7,
    featured: false,
    shortDescription: "Coarsely ground maize endosperm with high starch and energy for feed formulations.",
    description: "Corn Grit is the coarsely ground endosperm fraction of maize, rich in starch and metabolizable energy. It is widely used as a carbohydrate and energy base in compound cattle-feed, poultry mash, and pellet formulations. Its uniform particle size ensures consistent mixing, reduced dust, and superior feed conversion.",
    tags: ["High Starch", "Energy Base", "Uniform Grind", "Low Dust"],
    specifications: [
      { key: "Starch", value: "65–70%", note: "Primary energy-dense carbohydrate source for livestock" },
      { key: "Crude Protein", value: "7–9%", note: "Moderate protein contribution from endosperm" },
      { key: "Moisture", value: "≤14%", note: "Standard commercial safe moisture level" },
      { key: "Crude Fibre", value: "≤2%", note: "Minimal fibre ensures near-total energy availability" },
      { key: "Fat/Oil", value: "≤2%", note: "Clean, lean energy without fat spoilage concerns" },
    ],
    applications: ["Poultry Mash & Crumbles", "Cattle Feed Pelleting", "Swine Grower Feeds", "Pet Food Extrusion"],
    benefits: [
      { title: "Rapid Metabolizable Energy", description: "65–70% digestible starch provides instant glucose for high-producing cattle and broilers." },
      { title: "Uniform Particle Size", description: "Even grit grading prevents ingredient segregation in bulk feed bins and automated feeders." },
      { title: "Low Dust Formula", description: "Coarser than fine corn flour, minimizing respiratory issues in poultry sheds and feed mills." },
      { title: "Excellent Pellet Binder", description: "Starch gelatinizes under pellet-mill steam, creating firm, durable feed pellets." },
    ],
    comparisonTable: [
      { parameter: "Particle Uniformity", thisProduct: "Evenly graded coarse grist prevents separation and dust loss", traditional: "Irregular whole-corn hammer-mill grinds produce excessive fines" },
      { parameter: "Pellet Durability", thisProduct: "Endosperm starch gelatinizes cleanly under steam for strong pellets", traditional: "Raw whole grains yield weaker pellets with higher fines" },
      { parameter: "Dust & Respiratory Safety", thisProduct: "Low-dust granules protect animal and mill operator respiratory health", traditional: "Fine floury meals create heavy dust and bunk segregation" },
      { parameter: "Digestive Efficiency", thisProduct: "Controlled surface area balances rumen microbial digestion rate", traditional: "Whole kernels pass through undigested into manure" },
    ],
    appearance: "Pale yellow to golden coarse granular grits",
    packaging: "50 kg PP woven bags or bulk tanker",
    shelfLife: "6–12 months in dry conditions",
    storageInstructions: "Store in a cool, dry, pest-controlled warehouse. Keep bags sealed.",
    seo: {
      metaTitle: "Corn Grit Supplier | Coarse Maize Grist | Manav Canvassing Vadodara",
      metaDescription: "Wholesale Corn Grit for poultry, cattle, and pellet feed manufacturers. Clean, graded, high-starch maize grist from Manav Canvassing APMC Vadodara.",
      keywords: ["Corn Grit", "Maize Grist", "Feed Pelleting", "Manav Canvassing", "Vadodara APMC"],
    },
  },
  {
    id: "product-maize-chuni",
    title: "Maize Chuni (Hominy Feed)",
    slug: "maize-chuni",
    category: "Maize or Corn Products",
    order: 8,
    featured: false,
    shortDescription: "Traditional maize by-product combining bran, germ, and endosperm for balanced livestock nutrition.",
    description: "Maize Chuni, also known as Hominy Feed, is a by-product of maize dry-milling that includes a mix of bran, broken endosperm, and germ fragments. It is a cost-effective, energy-dense ingredient widely used in traditional livestock feed formulations across India, particularly favored in dairy cattle and buffalo diets for its palatability and balanced nutritional profile.",
    tags: ["Traditional Feed", "Cost Effective", "Dairy Favorite", "Hominy Feed"],
    specifications: [
      { key: "Crude Protein", value: "10–12%", note: "Well-balanced protein for general herd maintenance" },
      { key: "Crude Fibre", value: "6–8%", note: "Digestible bran fibre supporting rumen motility" },
      { key: "Moisture", value: "≤12%", note: "Controlled to ensure good commercial shelf life" },
      { key: "Fat/Oil", value: "4–6%", note: "Natural germ oil delivers sustained energy" },
      { key: "Total Digestible Nutrients", value: "70–75%", note: "High overall energy and digestibility" },
    ],
    applications: ["Dairy Cattle & Buffalo Diets", "Small Ruminant (Goat/Sheep) Feed", "Village Mandi Retail", "Custom Feed Blends"],
    benefits: [
      { title: "Traditional Farmer Trust", description: "Widely trusted by dairy farmers across Gujarat and India for decades to support milk fat." },
      { title: "Complete Grain Fraction", description: "Naturally contains bran for fibre, endosperm for starch, and germ for oil and vitamins." },
      { title: "Affordable Energy", description: "Delivers near-grain energy levels at a substantially lower cost per ton than whole maize." },
      { title: "Natural Milk Fat Support", description: "Balanced fat and digestible fibre combination promotes optimal milk fat percentage." },
    ],
    comparisonTable: [
      { parameter: "Whole-Grain Nutrients", thisProduct: "Naturally combines bran, germ, and endosperm in one balanced meal", traditional: "Single fractions require blending multiple separate ingredients" },
      { parameter: "Cost-Effectiveness", thisProduct: "Significantly cheaper per ton than whole grain corn", traditional: "Whole maize grain commands full commodity spot premiums" },
      { parameter: "Milk Fat Response", thisProduct: "4–6% germ oil + fibre stimulates butterfat synthesis in dairy cattle", traditional: "Low-fat meals contribute protein without fat-boosting oils" },
      { parameter: "Ease of Feeding", thisProduct: "Ready to mix directly into traditional daily cattle feed rations", traditional: "Whole grains require on-farm crushing or soaking" },
    ],
    appearance: "Mixed white, cream, and yellow flakes with coarse meal",
    packaging: "50 kg PP woven bags",
    shelfLife: "4–6 months in dry storage",
    storageInstructions: "Store in a well-ventilated dry warehouse. Use within recommended shelf life.",
    seo: {
      metaTitle: "Maize Chuni (Hominy Feed) Supplier | Manav Canvassing APMC Vadodara",
      metaDescription: "Buy wholesale Maize Chuni (Hominy Feed) with 10-12% protein and 4-6% oil for dairy cattle and buffaloes. Manav Canvassing, APMC Market Vadodara.",
      keywords: ["Maize Chuni", "Hominy Feed", "Cattle Feed Gujarat", "Vadodara APMC", "Manav Canvassing"],
    },
  },
  {
    id: "product-maize-oil-cake",
    title: "Maize Oil Cake",
    slug: "maize-oil-cake",
    category: "Maize or Corn Products",
    order: 9,
    featured: false,
    shortDescription: "Expeller-pressed maize cake with residual oil for energy-rich feed formulations.",
    description: "Maize Oil Cake is the solid residue remaining after mechanical (expeller) extraction of oil from maize germs. Unlike de-oiled cake, it retains a significant amount of residual oil (6–8%), making it a richer energy source. It is highly valued in cattle-feed and dairy rations for its palatability and contribution to both protein and energy in the diet.",
    tags: ["Oil Rich", "Expeller Pressed", "Energy Dense", "Dairy Nutrition"],
    specifications: [
      { key: "Crude Protein", value: "8–10%", note: "Moderate protein from germ cake residue" },
      { key: "Crude Fat/Oil", value: "6–8%", note: "Rich residual oil provides dense metabolizable energy" },
      { key: "Moisture", value: "≤12%", note: "Standard commercial safe moisture" },
      { key: "Crude Fibre", value: "8–10%", note: "Digestible fibre from germ husk" },
      { key: "Total Digestible Nutrients", value: "70–75%", note: "High energy availability for working and lactating animals" },
    ],
    applications: ["High-Yielding Dairy Cows", "Buffalo Nutrition", "Commercial Feed Pellets", "Winter Feed Rations"],
    benefits: [
      { title: "Dense Residual Oil (6–8%)", description: "Natural unextracted corn oil supplies dense energy without increasing starch load in the rumen." },
      { title: "Sweet Corn Palatability", description: "Pleasant roasted taste ensures high feed intake even in picky or heat-stressed cattle." },
      { title: "Milk Yield & Body Score", description: "Helps high-producing dairy cows maintain body condition score (BCS) during peak lactation." },
      { title: "Natural Expeller Process", description: "Mechanically pressed without chemical solvents, preserving natural nutrients and enzymes." },
    ],
    comparisonTable: [
      { parameter: "Processing Method", thisProduct: "Mechanical expeller pressing retains 6–8% natural corn oil", traditional: "Solvent extraction strips oil down to under 1.5%" },
      { parameter: "Energy per Kg", thisProduct: "Significantly higher caloric content from intact natural lipids", traditional: "De-oiled meals require separate fat top-dressing" },
      { parameter: "Chemical Residue", thisProduct: "100% mechanical process, completely solvent-free", traditional: "Solvent meals utilize chemical hexane extraction" },
      { parameter: "Body Condition Support", thisProduct: "Lipid energy supports body weight in high-yield cows", traditional: "Protein-only meals can lead to body condition loss" },
    ],
    appearance: "Dark yellow to golden brown compressed cake crumbles and flakes",
    packaging: "50 kg PP woven bags",
    shelfLife: "3–6 months in dry conditions",
    storageInstructions: "Store in a cool, dry, shaded warehouse. Use promptly to maintain freshness of residual oils.",
    seo: {
      metaTitle: "Maize Oil Cake Supplier | Expeller Corn Cake | Manav Canvassing",
      metaDescription: "Wholesale Maize Oil Cake with 6-8% residual oil for high-energy dairy cattle feed. Brokerage desk at APMC Market, Vadodara, Gujarat.",
      keywords: ["Maize Oil Cake", "Corn Cake", "Expeller Cattle Feed", "Manav Canvassing Vadodara"],
    },
  },

  // ══════════════════════════════════════════════════════════════
  // 2. Rice Products (4)
  // ══════════════════════════════════════════════════════════════
  {
    id: "product-rice-ddgs",
    title: "Rice DDGS",
    slug: "rice-ddgs",
    category: "Rice Products",
    order: 1,
    featured: true,
    shortDescription: "Protein-concentrated co-product of rice-based ethanol production for cost-effective feed formulation.",
    description: "Rice DDGS (Distillers' Dried Grains with Solubles) is a protein-concentrated by-product of rice-based ethanol production. Supplied as a cost-effective, high-performance alternative to conventional protein sources, it delivers 40–45% crude protein across poultry, cattle, swine, and aquafeed formulations. Its naturally high bypass protein content makes it particularly valuable in dairy cattle diets.",
    tags: ["High Protein", "Bypass Protein", "Ethanol Co-Product", "Poultry & Dairy", "Featured"],
    specifications: [
      { key: "Crude Protein", value: "40–45%", note: "Premium vegetable protein with strong rumen bypass value" },
      { key: "Crude Fat/Oil", value: "3–5%", note: "Supports energy density and animal stamina" },
      { key: "Crude Fibre", value: "3–5%", note: "Supports digestion without diluting nutrient density" },
      { key: "Moisture", value: "≤10%", note: "Extends shelf life and limits fungal/mycotoxin risk" },
      { key: "Ash", value: "≤8%", note: "Mineral-rich from grain distillation" },
    ],
    applications: ["Poultry Broilers & Layers", "Dairy Cattle & Buffaloes", "Commercial Swine Feeding", "Aquafeed Formulations"],
    benefits: [
      { title: "40–45% Protein Concentration", description: "High-protein co-product rivaling expensive oilseed meals at a significantly lower cost per unit." },
      { title: "Superior RUP Bypass Protein", description: "Naturally high in rumen undegradable protein for direct intestinal amino acid uptake in dairy cows." },
      { title: "Rich in Methionine & Cysteine", description: "Strong sulphur amino acid profile ideal for blending with pulse and grain proteins." },
      { title: "Pleasant Cereal Aroma", description: "Natural fermentation aroma enhances feed palatability and encourages active bunk consumption." },
    ],
    comparisonTable: [
      { parameter: "Cost-Effectiveness", thisProduct: "Highly affordable alternative to Soya DOC, stabilizing formulation costs", traditional: "Soya DOC commands high market premiums, driving up feed expense" },
      { parameter: "Bypass Protein (RUP)", thisProduct: "Naturally high rumen bypass delivers amino acids directly to the small intestine", traditional: "Conventional protein meals break down heavily in the rumen" },
      { parameter: "Metabolizable Energy", thisProduct: "Higher metabolic energy per kg than standard protein meals", traditional: "Low-fat de-oiled meals provide limited energy contribution" },
      { parameter: "Aflatoxin Risk", thisProduct: "Controlled thermal drying and fermentation limit mycotoxin risks", traditional: "Groundnut and traditional cakes carry higher aflatoxin susceptibility" },
    ],
    appearance: "Beige to light brown granular meal with pleasant cereal scent",
    packaging: "50 kg PP woven bags, 1 MT jumbo bags, or bulk road tanker",
    shelfLife: "6–12 months in dry conditions",
    storageInstructions: "Store in a cool, dry place. Keep bags elevated on wooden pallets away from damp walls.",
    seo: {
      metaTitle: "Rice DDGS 40-45% Supplier in India | Manav Canvassing Vadodara",
      metaDescription: "Wholesale Rice DDGS supplier with 40-45% protein for poultry, cattle, and aquafeed. High bypass protein brokered via Manav Canvassing APMC Vadodara.",
      keywords: ["Rice DDGS", "Rice Distillers Grains", "Bypass Protein", "Poultry Feed Protein", "Manav Canvassing Vadodara"],
    },
  },
  {
    id: "product-rice-oil-polish",
    title: "Rice Oil Polish",
    slug: "rice-oil-polish",
    category: "Rice Products",
    order: 2,
    featured: false,
    shortDescription: "Fine rice-milling by-product with high oil content for energy-dense livestock diets.",
    description: "Rice Oil Polish is a fine by-product of the rice milling process, containing the pericarp, aleurone layer, and germ of the rice kernel. It is valued for its high oil content (12–18%), providing excellent metabolizable energy in livestock diets. It is widely used in dairy cattle, poultry, and swine rations as an energy-dense supplement.",
    tags: ["High Oil", "Energy Dense", "Rice By-product", "Poultry & Dairy"],
    specifications: [
      { key: "Crude Fat/Oil", value: "12–18%", note: "Among the richest natural plant oil sources for animal feed" },
      { key: "Crude Protein", value: "10–12%", note: "Moderate protein contribution from rice germ" },
      { key: "Crude Fibre", value: "5–7%", note: "Moderate digestible fibre supporting gut health" },
      { key: "Moisture", value: "≤12%", note: "Controlled to ensure storage stability" },
      { key: "Total Digestible Nutrients", value: "80–85%", note: "Exceptional digestibility and caloric value" },
    ],
    applications: ["Dairy Cattle & Buffalo Diets", "Poultry Broiler Finisher Feeds", "Swine Formulations", "Feed Pelleting Binder"],
    benefits: [
      { title: "12–18% Natural Rice Oil", description: "Supplies dense calories without starch overload, supporting milk fat and energy balance." },
      { title: "Natural Gamma Oryzanol", description: "Contains bioactive antioxidants that support muscle development and immune health." },
      { title: "Soft Powdery Texture", description: "Binds dust in mash feeds and acts as a natural lubricant in pellet dies, reducing wear." },
      { title: "High Caloric Value (80–85% TDN)", description: "High total digestible nutrients make it an exceptional winter and peak-lactation feed." },
    ],
    comparisonTable: [
      { parameter: "Natural Oil Content", thisProduct: "12–18% rich rice bran oil intact in the meal", traditional: "De-oiled rice bran contains under 1.5% oil" },
      { parameter: "Caloric Density", thisProduct: "80–85% TDN delivers superior metabolizable energy", traditional: "Cereal brans average 60–65% TDN" },
      { parameter: "Bioactive Nutrients", thisProduct: "Rich in natural Gamma Oryzanol, tocopherols, and B-vitamins", traditional: "Refined energy sources lack intact bioactive compounds" },
      { parameter: "Pellet Die Lubrication", thisProduct: "Natural oils lubricate dies, lowering electricity use in feed mills", traditional: "Abrasive dry meals increase die wear and power consumption" },
    ],
    appearance: "Fine cream-colored to light off-white powdery meal",
    packaging: "50 kg PP bags with inner liner",
    shelfLife: "2–4 months (fresh consumption recommended due to active lipases)",
    storageInstructions: "Store in cool, dry conditions. Consume promptly to avoid free fatty acid rise.",
    seo: {
      metaTitle: "Rice Oil Polish Supplier | High Oil Rice Bran | Manav Canvassing",
      metaDescription: "Wholesale Rice Oil Polish with 12-18% oil content for dairy cattle and poultry feed. Quality sourced by Manav Canvassing, APMC Market Vadodara.",
      keywords: ["Rice Oil Polish", "Raw Rice Polish", "Cattle Feed Oil", "Manav Canvassing Vadodara"],
    },
  },
  {
    id: "product-de-oiled-rice-bran",
    title: "De-Oiled Rice Bran",
    slug: "de-oiled-rice-bran",
    category: "Rice Products",
    order: 3,
    featured: false,
    shortDescription: "Solvent-extracted rice bran with low fat and moderate protein for balanced feed rations.",
    description: "De-Oiled Rice Bran (DORB) is obtained after solvent extraction of oil from raw rice bran. With its low residual fat, moderate protein (14–16%), and rich fibre, it is one of the most widely used feed ingredients in India. It provides dietary fibre, energy, and essential B-vitamins, making it an indispensable staple in dairy cattle, poultry, and compound feed formulations.",
    tags: ["Low Fat", "High Fibre", "Staple Ingredient", "DORB", "Compound Feed"],
    specifications: [
      { key: "Crude Protein", value: "14–16%", note: "Dependable, economical vegetable protein base" },
      { key: "Crude Fat", value: "≤1.5%", note: "Very low fat ensures no rancidity over long storage" },
      { key: "Crude Fibre", value: "12–16%", note: "Promotes healthy rumination and gut motility" },
      { key: "Moisture", value: "≤10%", note: "Low moisture guarantees excellent keeping quality" },
      { key: "Silica / Sand", value: "≤3%", note: "Quality-tested to ensure feed-grade cleanliness" },
    ],
    applications: ["Compound Cattle Feed Mills", "Dairy Farm Rations", "Commercial Poultry Feeds", "Aquafeed Base"],
    benefits: [
      { title: "National Staple Ingredient", description: "The most widely used and cost-stable bulk ingredient in Indian commercial feed milling." },
      { title: "Superior Storage Life", description: "Solvent de-oiling eliminates fat oxidation, allowing safe storage for up to 12 months." },
      { title: "Clean & Low Silica", description: "Sourced exclusively from reputable solvent extraction plants with verified low silica limits." },
      { title: "Rich in B-Complex Vitamins", description: "Concentrates natural thiamine, niacin, and phosphorus from the rice aleurone layer." },
    ],
    comparisonTable: [
      { parameter: "Shelf Life & Rancidity", thisProduct: "Under 1.5% fat prevents rancidity, lasting 12 months safely", traditional: "Raw rice bran turns rancid within 3–4 weeks in Indian summers" },
      { parameter: "Market Availability", thisProduct: "Consistently available year-round across all major milling clusters", traditional: "Seasonal ingredients fluctuate heavily in availability and price" },
      { parameter: "Handling in Mills", thisProduct: "Dry, free-flowing meal moves smoothly through bin unloaders", traditional: "Sticky high-oil meals cause bridging in storage silos" },
      { parameter: "Cost-Effectiveness", thisProduct: "One of the most competitive cost-per-ton ingredients in feed milling", traditional: "Premium grains cost 50–100% more per ton" },
    ],
    appearance: "Light brown flakes and uniform fine meal",
    packaging: "50 kg PP woven bags or bulk loose truck dispatch",
    shelfLife: "6–12 months in dry conditions",
    storageInstructions: "Store in a cool, dry, pest-free warehouse. Keep away from water leaks and damp floors.",
    seo: {
      metaTitle: "De-Oiled Rice Bran (DORB) Supplier | Manav Canvassing Vadodara",
      metaDescription: "Wholesale De-Oiled Rice Bran (DORB 14-16% protein, low silica) for cattle feed mills. Sourced via Manav Canvassing, APMC Market Vadodara.",
      keywords: ["De-Oiled Rice Bran", "DORB", "Rice Bran Meal", "Feed Mill Ingredients", "Manav Canvassing Gujarat"],
    },
  },
  {
    id: "product-rice-broken",
    title: "Rice Broken",
    slug: "rice-broken",
    category: "Rice Products",
    order: 4,
    featured: false,
    shortDescription: "Carbohydrate-rich broken rice grains for high-energy livestock feed formulations.",
    description: "Rice Broken consists of fractured rice kernels produced during the commercial milling process. As a highly digestible starch and energy source, broken rice is used across various animal-feed applications to boost the energy density of rations. Its high palatability and gentle digestibility make it especially suitable for young animals, poultry, and pet food.",
    tags: ["Carbohydrate Source", "High Energy", "Easy Digest", "Clean Grain"],
    specifications: [
      { key: "Starch", value: "75–80%", note: "Primary source of fast, clean metabolizable energy" },
      { key: "Crude Protein", value: "6–8%", note: "Low protein, clean carbohydrate focus" },
      { key: "Moisture", value: "≤14%", note: "Commercial grain standard for safe storage" },
      { key: "Crude Fibre", value: "≤1%", note: "Virtually zero fibre ensures maximum digestibility" },
      { key: "Fat/Oil", value: "≤1%", note: "Clean, lean energy without fat spoilage concerns" },
    ],
    applications: ["Poultry Broilers & Layers", "Dairy Cow Energy Rations", "Pet Food Extrusion", "Piglet & Calf Starters"],
    benefits: [
      { title: "75–80% Highly Digestible Starch", description: "Rapidly converted into energy, ideal for high-growth broilers and high-milk-yield dairy cows." },
      { title: "Gentle on Sensitive Digestive Tracts", description: "Hypoallergenic and easily digested, making it the preferred energy grain for young livestock." },
      { title: "Low Mycotoxin Risk", description: "Clean polished grain fragments exhibit significantly lower aflatoxin levels than ground grains." },
      { title: "No Grinding Needed for Poultry", description: "Broken grain size is already suitable for direct poultry feeding without extra milling costs." },
    ],
    comparisonTable: [
      { parameter: "Digestibility Rate", thisProduct: "Over 95% total tract starch digestibility in poultry and cattle", traditional: "Coarse cereals require high mechanical processing to match" },
      { parameter: "Gut Sensitivity", thisProduct: "Gentle and non-irritating, ideal for young stock and calves", traditional: "High-tannin grains can cause intestinal irritation" },
      { parameter: "Aflatoxin Safety", thisProduct: "Strictly cleaned milling by-product with low mycotoxin risk", traditional: "Weather-damaged grains carry severe fungal contamination risks" },
      { parameter: "Processing Cost", thisProduct: "Pre-broken size eliminates grinding steps for many poultry diets", traditional: "Whole maize or wheat requires hammer-milling" },
    ],
    appearance: "Small white to off-white polished broken rice kernels",
    packaging: "50 kg PP woven bags, jumbo bags, or bulk truck",
    shelfLife: "12 months in dry conditions",
    storageInstructions: "Store in a cool, dry, pest-controlled warehouse. Protect from rodents and moisture.",
    seo: {
      metaTitle: "Rice Broken Supplier | Wholesale Feed Grain | Manav Canvassing Vadodara",
      metaDescription: "Wholesale Rice Broken for poultry, cattle, and pet food manufacturing. Clean, 75-80% starch grain sourced via Manav Canvassing APMC Vadodara.",
      keywords: ["Rice Broken", "Broken Rice Feed", "Poultry Grain", "Vadodara APMC", "Manav Canvassing"],
    },
  },

  // ══════════════════════════════════════════════════════════════
  // 3. Other Products (8)
  // ══════════════════════════════════════════════════════════════
  {
    id: "product-gn-oil-cake",
    title: "GN Oil Cake",
    slug: "gn-oil-cake",
    category: "Other Products",
    order: 1,
    featured: false,
    shortDescription: "Expeller-pressed groundnut cake with residual oil — a premium protein and energy source.",
    description: "GN Oil Cake (Groundnut Oil Cake) is the solid residue remaining after mechanical pressing of groundnuts for oil. With significant residual oil content (6–8%) and 40–45% protein, it is one of the most palatable and nutritious oilseed cakes available in India. Widely used in dairy cattle and livestock diets, it enhances milk yield and supports muscular development.",
    tags: ["Premium Protein", "Oil Rich", "Dairy Favorite", "Groundnut Cake", "Expeller Pressed"],
    specifications: [
      { key: "Crude Protein", value: "40–45%", note: "Rich plant protein supporting peak lactation and muscle growth" },
      { key: "Crude Fat/Oil", value: "6–8%", note: "Residual peanut oil delivers concentrated metabolizable energy" },
      { key: "Crude Fibre", value: "5–7%", note: "Moderate fibre well-tolerated across ruminants and poultry" },
      { key: "Moisture", value: "≤10%", note: "Low moisture ensures stability during commercial handling" },
      { key: "Aflatoxin", value: "Tested", note: "Carefully sourced and lab-verified to meet feed safety limits" },
    ],
    applications: ["High-Yielding Dairy Cows", "Buffalo Breeding Stock", "Livestock Fattening", "Premium Cattle Feeds"],
    benefits: [
      { title: "Highest Farmer Preference", description: "The most sought-after traditional oil cake in Western India for increasing milk yield and butterfat." },
      { title: "Dual Protein + Fat Density", description: "40–45% protein combined with 6–8% peanut oil provides an all-in-one powerhouse supplement." },
      { title: "Rich in Arginine & Amino Acids", description: "Exceptional arginine concentration supports cardiovascular health and milk secretion." },
      { title: "Irresistible Nutty Flavor", description: "Natural roasted peanut aroma stimulates maximum feed intake even in heat-stressed herds." },
    ],
    comparisonTable: [
      { parameter: "Natural Lipid Energy", thisProduct: "6–8% intact peanut oil provides dense metabolizable calories", traditional: "Solvent de-oiled cakes contain under 1.5% residual oil" },
      { parameter: "Dairy Herd Acceptance", thisProduct: "Nutty roasted peanut aroma delivers unmatched palatability", traditional: "Bland or bitter meals often require molasses masking" },
      { parameter: "Milk Fat Synthesis", thisProduct: "Peanut fatty acids directly support butterfat percentage in dairy cows", traditional: "Low-fat meals contribute protein without fat-boosting lipids" },
      { parameter: "Processing", thisProduct: "Pure mechanical expeller press, 100% chemical solvent-free", traditional: "Solvent meals utilize chemical hexane extraction" },
    ],
    appearance: "Dark brown to golden brown compressed cake slabs and chunks",
    packaging: "50 kg PP woven bags",
    shelfLife: "3–6 months in dry storage",
    storageInstructions: "Store in a cool, dry, well-ventilated warehouse. Keep on pallets away from humid walls. Monitor aflatoxin.",
    seo: {
      metaTitle: "GN Oil Cake (Groundnut Cake) Supplier | Manav Canvassing Vadodara",
      metaDescription: "Wholesale GN Oil Cake (Groundnut Cake, 40-45% protein, 6-8% oil) for dairy cattle. Reliable brokerage from APMC Market, Vadodara, Gujarat.",
      keywords: ["GN Oil Cake", "Groundnut Oil Cake", "Peanut Cake", "Dairy Cattle Feed Gujarat", "Manav Canvassing"],
    },
  },
  {
    id: "product-gn-doc",
    title: "GN DOC",
    slug: "gn-doc",
    category: "Other Products",
    order: 2,
    featured: false,
    shortDescription: "Solvent-extracted groundnut de-oiled cake for high-protein, low-fat feed formulations.",
    description: "GN DOC (Groundnut De-Oiled Cake) is the residual meal obtained after solvent extraction of oil from groundnut cake. With its very low fat content and concentrated protein (45–48%), it serves as a premium plant protein source in compound cattle-feed, poultry, and aquafeed rations. Its superior amino acid profile supports healthy muscle growth and high milk yields.",
    tags: ["High Protein", "Low Fat", "Oilseed Derived", "GN DOC", "Solvent Extracted"],
    specifications: [
      { key: "Crude Protein", value: "45–48%", note: "Exceptional plant protein concentration" },
      { key: "Crude Fat", value: "≤1.5%", note: "Minimal residual oil prevents rancidity and fat oxidation" },
      { key: "Crude Fibre", value: "5–7%", note: "Moderate fibre ensures high digestibility" },
      { key: "Moisture", value: "≤10%", note: "Controlled moisture for extended commercial shelf life" },
      { key: "Ash", value: "≤6%", note: "Clean mineral profile from refined extraction" },
    ],
    applications: ["Compound Cattle Feed Mills", "Commercial Poultry Diets", "Aquafeed Formulations", "Concentrate Feeds"],
    benefits: [
      { title: "45–48% Concentrated Protein", description: "Rivals soybean meal in protein content, offering a cost-effective domestic alternative." },
      { title: "Exceptional Shelf Life", description: "Solvent extraction strips perishable oils, allowing safe storage without rancidity risks." },
      { title: "Clean Fine Meal Texture", description: "Flows smoothly in commercial feed mill batching systems and blends uniformly." },
      { title: "Tested for Safety", description: "Quality-checked for moisture and aflatoxin parameters to meet strict feed safety standards." },
    ],
    comparisonTable: [
      { parameter: "Protein Concentration", thisProduct: "45–48% concentrated protein matching soybean meal", traditional: "Expeller GN cake delivers 40–42% protein" },
      { parameter: "Shelf Stability", thisProduct: "Under 1.5% fat prevents rancidity, lasting 9 months safely", traditional: "Expeller cakes with 6–8% oil oxidize in hot storage" },
      { parameter: "Mill Handling", thisProduct: "Free-flowing meal mixes evenly into commercial formulations", traditional: "Hard cake chunks require pre-crushing hammer-mills" },
      { parameter: "Aflatoxin Control", thisProduct: "Solvent plants maintain higher quality checks on incoming seed lots", traditional: "Local small expellers carry higher aflatoxin variance" },
    ],
    appearance: "Tan to light brown uniform fine meal",
    packaging: "50 kg PP woven bags or bulk truck",
    shelfLife: "6–9 months in dry storage",
    storageInstructions: "Store in a dry, ventilated warehouse on wooden pallets. Monitor humidity.",
    seo: {
      metaTitle: "GN DOC (Groundnut De-Oiled Cake) Supplier | Manav Canvassing",
      metaDescription: "Wholesale GN DOC (Groundnut De-Oiled Cake, 45-48% protein) for feed millers and dairy farms. Brokered via Manav Canvassing APMC Vadodara.",
      keywords: ["GN DOC", "Groundnut DOC", "Peanut Meal", "Feed Mill Protein", "Manav Canvassing Vadodara"],
    },
  },
  {
    id: "product-rapeseed-doc",
    title: "Rapeseed DOC",
    slug: "rapeseed-doc",
    category: "Other Products",
    order: 3,
    featured: false,
    shortDescription: "Solvent-extracted rapeseed/mustard meal — a balanced protein source with glucosinolate control.",
    description: "Rapeseed DOC (Mustard De-Oiled Cake) is the residual meal obtained after solvent extraction of oil from rapeseed and mustard seeds. It provides 35–38% crude protein with an exceptional amino acid profile rich in methionine and cysteine. Modern processing controls glucosinolate levels, making it safe and cost-effective across cattle, poultry, and swine diets.",
    tags: ["Balanced Amino Acids", "Oilseed Derived", "Methionine Source", "Mustard DOC", "Cost Effective"],
    specifications: [
      { key: "Crude Protein", value: "35–38%", note: "Rich in sulphur amino acids (methionine and cysteine)" },
      { key: "Crude Fat", value: "≤2%", note: "Low residual fat ensures stability against oxidation" },
      { key: "Crude Fibre", value: "10–12%", note: "Higher fibre profile well-suited for ruminant digestion" },
      { key: "Moisture", value: "≤12%", note: "Good storage stability in commercial warehousing" },
      { key: "Glucosinolates", value: "Controlled", note: "Processed under controlled heat to deactivate anti-nutrients" },
    ],
    applications: ["Dairy Cattle & Buffalo Rations", "Commercial Feed Mills", "Poultry Formulations (controlled inclusion)", "Aquafeed Diets"],
    benefits: [
      { title: "Rich in Methionine & Cysteine", description: "Contains higher sulphur amino acids than soybean meal, promoting feathering and milk protein." },
      { title: "Highly Cost-Competitive", description: "Priced substantially lower than soya or groundnut meals, drastically reducing cost per protein unit." },
      { title: "Processed for Safety", description: "Thermal toasting deactivates myrosinase enzymes, keeping free glucosinolates within safe feeding limits." },
      { title: "Excellent Ruminant Suitability", description: "Ruminant rumen microbes safely metabolize mustard meal compounds without adverse effects." },
    ],
    comparisonTable: [
      { parameter: "Methionine Content", thisProduct: "Naturally high in sulphur amino acids (methionine & cysteine)", traditional: "Soya DOC is naturally deficient in methionine" },
      { parameter: "Formulation Cost", thisProduct: "30–40% cheaper than soybean meal per ton of feed", traditional: "High-cost oilseed meals drive up batch manufacturing expenses" },
      { parameter: "Rumen Tolerance", thisProduct: "Rumen microflora safely degrade mustard compounds with zero toxicity", traditional: "Requires careful mineral balancing" },
      { parameter: "Fibre Profile", thisProduct: "10–12% fibre contributes useful bulk for ruminant rumination", traditional: "Low-fibre meals require supplemental roughage" },
    ],
    appearance: "Dark brown granular meal and fine cake fragments",
    packaging: "50 kg PP woven bags or bulk truck",
    shelfLife: "6–9 months in dry conditions",
    storageInstructions: "Store in a well-ventilated, dry warehouse away from direct sunlight.",
    seo: {
      metaTitle: "Rapeseed DOC / Mustard DOC Supplier | Manav Canvassing Vadodara",
      metaDescription: "Wholesale Rapeseed DOC (Mustard Meal, 35-38% protein, high methionine) for cattle feed and poultry. Manav Canvassing, APMC Market Vadodara Gujarat.",
      keywords: ["Rapeseed DOC", "Mustard DOC", "Mustard Oil Cake", "Cattle Feed Protein", "Manav Canvassing"],
    },
  },
  {
    id: "product-wheat-bran",
    title: "Wheat Bran",
    slug: "wheat-bran",
    category: "Other Products",
    order: 4,
    featured: false,
    shortDescription: "Wheat-milling by-product rich in fibre and B-vitamins — a dairy cattle dietary staple.",
    description: "Wheat Bran is the outer husk layer of the wheat kernel, removed during commercial flour milling. It is one of the most widely used feed ingredients across India, valued for its high dietary fibre (10–12%), B-vitamin complex, phosphorus, and mild laxative properties that maintain digestive health in dairy cattle and buffaloes.",
    tags: ["Fibre Rich", "Dairy Staple", "B-Vitamins", "Rumen Motility", "Flour By-product"],
    specifications: [
      { key: "Crude Protein", value: "14–16%", note: "Moderate protein for balanced daily maintenance" },
      { key: "Crude Fibre", value: "10–12%", note: "Promotes healthy rumination, motility, and gut buffering" },
      { key: "Moisture", value: "≤12%", note: "Standard commercial safe moisture level" },
      { key: "Fat/Oil", value: "3–5%", note: "Contains residual wheat germ oil providing sustained energy" },
      { key: "Total Digestible Nutrients", value: "65–70%", note: "Good energy availability for ruminants and horses" },
    ],
    applications: ["Dairy Cattle & Buffalo Rations", "Commercial Compound Feed", "Horse & Equine Nutrition", "Small Ruminant Feed"],
    benefits: [
      { title: "Digestive Health & Motility", description: "High natural fibre provides mild laxative action, preventing impaction and digestive stagnation." },
      { title: "Rich in B-Complex & Phosphorus", description: "Concentrates natural thiamine, riboflavin, and bioavailable phosphorus from the grain bran." },
      { title: "Superior Water Absorption", description: "Absorbs water in the rumen, increasing gut fill and creating a calm, satisfied herd." },
      { title: "Fluffy Texture & Flow", description: "Improves mash bulk, preventing clumping and ensuring uniform mineral premix distribution." },
    ],
    comparisonTable: [
      { parameter: "Digestive Laxative Action", thisProduct: "Promotes regular bowel movement and prevents impaction in dairy cattle", traditional: "Heavy concentrated grain feeds increase risk of impaction" },
      { parameter: "Phosphorus Content", thisProduct: "Rich in natural dietary phosphorus supporting fertility and milk yield", traditional: "Requires higher inclusion of expensive mineral premixes" },
      { parameter: "Water Binding", thisProduct: "Absorbs 2–3x its weight in water, enhancing gut moisture and rumen volume", traditional: "Hard grains have minimal water-holding capacity" },
      { parameter: "Herd Palatability", thisProduct: "Sweet wheat flavor readily consumed by all ruminants and equines", traditional: "Bitter or dusty meals cause feed refusal" },
    ],
    appearance: "Golden brown coarse flakes and fine wheat bran particles",
    packaging: "40 kg or 50 kg PP woven bags",
    shelfLife: "4–6 months in dry storage",
    storageInstructions: "Store in a dry, pest-controlled warehouse. Elevate on pallets away from damp floors.",
    seo: {
      metaTitle: "Wheat Bran Supplier | Dairy Cattle Feed Bran | Manav Canvassing",
      metaDescription: "Wholesale Wheat Bran (14-16% protein, 10-12% fibre) for dairy cows, buffaloes, and feed mills. Sourced via Manav Canvassing, APMC Market Vadodara.",
      keywords: ["Wheat Bran", "Cattle Feed Bran", "Dairy Nutrition Gujarat", "Vadodara APMC", "Manav Canvassing"],
    },
  },
  {
    id: "product-pellet-feed",
    title: "Pellet Feed",
    slug: "pellet-feed",
    category: "Other Products",
    order: 5,
    featured: false,
    shortDescription: "Ready-to-use compressed pellet feed for balanced, hassle-free livestock nutrition.",
    description: "Pellet Feed is a complete or supplementary feed manufactured into uniform, steam-compressed cylindrical pellets. Combining high-quality protein meals, energy grains, minerals, and vitamins, each pellet delivers a fully balanced nutrient profile that eliminates selective feeding, minimizes feed bunk dust, and significantly boosts feed conversion ratio (FCR).",
    tags: ["Complete Feed", "Ready To Use", "Dust Free", "Balanced Ration", "Steam Pelleted"],
    specifications: [
      { key: "Crude Protein", value: "16–22%", note: "Formulated to target specific lactation and growth stages" },
      { key: "Crude Fat", value: "3–5%", note: "Balanced lipid energy from quality vegetable sources" },
      { key: "Crude Fibre", value: "8–12%", note: "Optimized for healthy rumen fermentation" },
      { key: "Moisture", value: "≤12%", note: "Steam conditioned and cooled for pellet firmness" },
      { key: "Pellet Size", value: "4–8 mm", note: "Engineered for optimal mouthfeel in cattle and buffaloes" },
    ],
    applications: ["Dairy Farms & Cattle Sheds", "Buffalo Fattening", "Commercial Feedlots", "Small Ruminant Herds"],
    benefits: [
      { title: "No Selective Feeding", description: "Every single pellet contains the complete formulation, preventing cows from sorting grains from minerals." },
      { title: "Improved Feed Conversion (FCR)", description: "Steam conditioning gelatinizes starch, increasing nutrient absorption by 10–15% over raw mash." },
      { title: "Zero Dust & Less Wastage", description: "Firm, dust-free pellets minimize respiratory issues in sheds and stop wind blowout from troughs." },
      { title: "Convenient Storage & Handling", description: "Denser than raw mash, saving warehouse volume and flowing easily in automated augers." },
    ],
    comparisonTable: [
      { parameter: "Nutrient Uniformity", thisProduct: "Every pellet is homogeneous, eliminating animal sorting and bunk rejection", traditional: "Mash feeds allow cows to pick grains and leave minerals" },
      { parameter: "Starch Digestibility", thisProduct: "Steam pelleting gelatinizes starches for 10–15% higher energy release", traditional: "Raw unconditioned starch has lower enzymatic digestibility" },
      { parameter: "Dust & Wastage", thisProduct: "Virtually zero dust minimizes wind loss and respiratory irritation", traditional: "Loose mash creates heavy dust and up to 8% trough wastage" },
      { parameter: "Storage Density", thisProduct: "Occupies 25% less warehouse space than loose fluffy mash", traditional: "Bulky mash requires greater storage volume" },
    ],
    appearance: "Uniform cylindrical dark brown compressed pellets (4–8 mm diameter)",
    packaging: "50 kg PP woven bags with stitched closure",
    shelfLife: "3–6 months in dry storage",
    storageInstructions: "Store in a dry, cool, rodent-free area. Protect from moisture to maintain pellet integrity.",
    seo: {
      metaTitle: "Pellet Feed Wholesale Supplier | Cattle Feed Pellets | Manav Canvassing",
      metaDescription: "Wholesale Pellet Feed (16-22% protein, steam compressed) for dairy farms and livestock. High FCR feed brokered by Manav Canvassing Vadodara.",
      keywords: ["Pellet Feed", "Cattle Feed Pellets", "Dairy Feed Pellets", "Vadodara APMC", "Manav Canvassing"],
    },
  },
  {
    id: "product-cottonseed-doc",
    title: "Cottonseed DOC",
    slug: "cottonseed-doc",
    category: "Other Products",
    order: 6,
    featured: false,
    shortDescription: "High-protein solvent-extracted cottonseed meal for ruminant feed formulations.",
    description: "Cottonseed DOC (De-Oiled Cake) is the residual meal obtained after solvent extraction of oil from cottonseed. With crude protein levels of 38–42%, it is an economical and highly valued protein source for ruminants. Its natural fibre content suits cattle and buffalo digestion, and modern processing controls gossypol levels for safe inclusion.",
    tags: ["High Protein", "Ruminant Grade", "Affordable", "Cottonseed Meal", "Cottonseed DOC"],
    specifications: [
      { key: "Crude Protein", value: "38–42%", note: "Strong, cost-effective plant protein for dairy herds" },
      { key: "Crude Fat", value: "≤1.5%", note: "Minimal residual fat prevents rancidity and off-flavors" },
      { key: "Crude Fibre", value: "12–16%", note: "Higher fibre profile well-suited for ruminant rumen biology" },
      { key: "Moisture", value: "≤10%", note: "Low moisture ensures long-term storage safety" },
      { key: "Free Gossypol", value: "≤0.04%", note: "Quality-checked to ensure safe levels for mature ruminants" },
    ],
    applications: ["Dairy Cattle Formulations", "Buffalo Milk Production", "Beef Cattle Finishing", "Feed Mill Bulk Protein"],
    benefits: [
      { title: "38–42% Protein at Competitive Cost", description: "Delivers substantial protein density at a lower price point than groundnut or soybean meal." },
      { title: "Ruminant-Adapted Fibre", description: "12–16% crude fibre provides natural roughage that supports cud-chewing and rumen buffering." },
      { title: "High Rumen Bypass Value", description: "A meaningful portion of cottonseed protein bypasses the rumen, delivering amino acids to the intestine." },
      { title: "Trusted in Western India", description: "Cottonseed by-products have a proven century-old history of supporting dairy milk yields in Gujarat." },
    ],
    comparisonTable: [
      { parameter: "Cost-to-Protein", thisProduct: "Highly affordable cost per unit of crude protein in Gujarat markets", traditional: "Groundnut and soya meals command higher market premiums" },
      { parameter: "Effective Fibre", thisProduct: "12–16% fibre contributes to rumination without adding separate straw", traditional: "De-hulled meals have under 6% fibre, requiring roughage adds" },
      { parameter: "Shelf Stability", thisProduct: "Solvent de-oiled under 1.5% fat prevents summer oxidation", traditional: "Kalli / expeller cake with 6–8% oil goes rancid quickly" },
      { parameter: "Bypass Protein", thisProduct: "High proportion of undegradable protein escapes rumen digestion", traditional: "Raw pulse meals break down extensively in the rumen" },
    ],
    appearance: "Dark brown to chocolate-colored granular meal",
    packaging: "50 kg PP woven bags or bulk truck",
    shelfLife: "6–9 months in dry storage",
    storageInstructions: "Store in a dry, ventilated warehouse. Keep on wooden pallets away from dampness.",
    seo: {
      metaTitle: "Cottonseed DOC Supplier | De-Oiled Cottonseed Meal | Manav Canvassing",
      metaDescription: "Wholesale Cottonseed DOC (38-42% protein, low free gossypol) for dairy cattle and buffalo feed. Manav Canvassing, APMC Market Vadodara Gujarat.",
      keywords: ["Cottonseed DOC", "Cottonseed Meal", "Cattle Feed Gujarat", "Vadodara APMC", "Manav Canvassing"],
    },
  },
  {
    id: "product-soya-hulls",
    title: "Soya Hulls",
    slug: "soya-hulls",
    category: "Other Products",
    order: 7,
    featured: false,
    shortDescription: "Soybean seed coat — a highly digestible fibre source for ruminant diets.",
    description: "Soya Hulls are the outer seed coats of soybeans, removed during bean crushing. Despite their high fibre content (32–36%), soya hulls are remarkably digestible (over 90% NDF digestibility), making them an exceptional forage extender and energy source in dairy cattle diets. They can partially replace both roughage and starchy concentrates without causing rumen acidosis.",
    tags: ["Digestible Fibre", "Forage Extender", "Ruminant Grade", "Acidosis Prevention", "Soybean Hulls"],
    specifications: [
      { key: "Crude Protein", value: "10–12%", note: "Moderate protein contribution from residual seed fragments" },
      { key: "Crude Fibre", value: "32–36%", note: "Exceptionally high fibre, yet over 90% digestible NDF" },
      { key: "Moisture", value: "≤12%", note: "Standard commercial safe moisture level" },
      { key: "Fat/Oil", value: "≤2%", note: "Low fat content ensuring clean feeding" },
      { key: "Total Digestible Nutrients", value: "75–80%", note: "Remarkable energy value comparable to whole grains" },
    ],
    applications: ["High-Yielding Dairy Cows", "Buffalo Energy Rations", "Forage Replacement Programs", "Beef Cattle Conditioning"],
    benefits: [
      { title: "Non-Starch High Energy", description: "Delivers grain-equivalent energy (75–80% TDN) entirely from digestible fibre, zero starch acidosis risk." },
      { title: "Super-Digestible NDF (>90%)", description: "Rumen microbes rapidly ferment soya hull fibre into propionic and acetic acids for milk production." },
      { title: "Perfect Forage Extender", description: "Ideal substitute during green fodder shortages, maintaining high dry matter intake seamlessly." },
      { title: "High Palatability", description: "Cattle and buffaloes consume soya hulls eagerly with virtually zero bunk rejection." },
    ],
    comparisonTable: [
      { parameter: "Acidosis Risk", thisProduct: "Zero starch risk — delivers 75–80% TDN purely from digestible fibre", traditional: "Corn/grain energy increases subacute ruminal acidosis risk" },
      { parameter: "Fibre Digestibility", thisProduct: "Over 90% NDF digestibility with minimal unfermentable lignin", traditional: "Cereal straws have under 45% NDF digestibility" },
      { parameter: "Forage Replacement", thisProduct: "Safely replaces up to 30% of dietary roughage during droughts", traditional: "Poor quality roughage drastically depresses milk yield" },
      { parameter: "Bunk Acceptance", thisProduct: "Soft, clean flakes eaten cleanly without sorting", traditional: "Coarse roughage causes sorting and waste" },
    ],
    appearance: "Light tan to light cream curved seed-coat flakes and meal",
    packaging: "50 kg PP woven bags or bulk loose truck dispatch",
    shelfLife: "6–12 months in dry storage",
    storageInstructions: "Store in a dry, covered warehouse. Keep bags sealed — hulls can absorb ambient humidity.",
    seo: {
      metaTitle: "Soya Hulls Wholesale Supplier | Digestible Fibre Feed | Manav Canvassing",
      metaDescription: "Wholesale Soya Hulls (>90% digestible NDF, 75-80% TDN) for dairy cattle and buffaloes. High energy non-starch feed via Manav Canvassing APMC Vadodara.",
      keywords: ["Soya Hulls", "Soybean Hulls", "Digestible Fibre", "Dairy Forage Extender", "Manav Canvassing Vadodara"],
    },
  },
  {
    id: "product-soya-doc",
    title: "Soya DOC",
    slug: "soya-doc",
    category: "Other Products",
    order: 8,
    featured: true,
    shortDescription: "The gold standard of plant protein — solvent-extracted soybean meal for all livestock species.",
    description: "Soya DOC (Soybean De-Oiled Cake / Soybean Meal) is the internationally recognized gold standard of plant protein in animal nutrition. With 46–48% crude protein and an ideal amino acid profile exceptionally rich in lysine, it serves as the benchmark against which all other protein meals are evaluated. Suitable for dairy cattle, poultry, swine, and aquafeed, it is properly toasted to deactivate anti-nutritional factors.",
    tags: ["Gold Standard", "Highest Protein", "All Species", "High Lysine", "Featured", "Soybean Meal"],
    specifications: [
      { key: "Crude Protein", value: "46–48%", note: "Industry benchmark vegetable protein with ideal amino acid balance" },
      { key: "Crude Fat", value: "≤1.5%", note: "Minimal residual fat ensures outstanding storage stability" },
      { key: "Crude Fibre", value: "5–7%", note: "Moderate fibre well-tolerated across all animal species" },
      { key: "Moisture", value: "≤12%", note: "Standard commercial moisture for safe long-distance transit" },
      { key: "Urease Activity", value: "≤0.3 pH rise", note: "Properly toasted — all anti-nutritional trypsin inhibitors deactivated" },
      { key: "Lysine", value: "2.8–3.0%", note: "Richest plant source of the first-limiting amino acid" },
    ],
    applications: ["Poultry Broilers, Layers & Breeders", "High-Producing Dairy Cattle", "Commercial Aquafeed (Fish & Shrimp)", "Swine Nutrition", "Pet Food"],
    benefits: [
      { title: "Gold Standard Amino Acid Profile", description: "Unmatched balance of essential amino acids, particularly lysine, threonine, and tryptophan." },
      { title: "Properly Toasted for Safety", description: "Controlled steam toasting deactivates anti-nutritional trypsin inhibitors and urease enzymes." },
      { title: "Universal Species Suitability", description: "From day-old broiler chicks to 40-liter dairy cows and aquaculture, Soya DOC is fully proven." },
      { title: "Consistent High Digestibility", description: "Over 90% protein digestibility ensures maximum nutrient conversion into milk, meat, and eggs." },
    ],
    comparisonTable: [
      { parameter: "Amino Acid Balance", thisProduct: "Perfect benchmark amino acid profile with 2.8–3.0% bioavailable lysine", traditional: "Cereal by-products are severely lysine-deficient" },
      { parameter: "Anti-Nutritional Factors", thisProduct: "Properly toasted, urease activity ≤0.3 pH rise guarantees safety", traditional: "Raw or under-processed pulses carry active trypsin inhibitors" },
      { parameter: "Protein Digestibility", thisProduct: "Over 90% ileal digestibility across all livestock and poultry species", traditional: "Variable digestibility with higher indigestible fractions" },
      { parameter: "Universal Formulation", thisProduct: "The standard building block for poultry, cattle, swine, and fish", traditional: "Many meals are limited to specific species only" },
    ],
    appearance: "Pale yellow to golden uniform flaky meal",
    packaging: "50 kg PP woven bags, 1 MT jumbo bags, or bulk road tanker",
    shelfLife: "6–12 months in dry warehousing",
    storageInstructions: "Store in a cool, dry, well-ventilated warehouse away from direct sunlight and damp floors.",
    seo: {
      metaTitle: "Soya DOC Wholesale Supplier | Soybean Meal 46-48% | Manav Canvassing",
      metaDescription: "Wholesale Soya DOC (Soybean Meal 46-48% protein, high lysine) for poultry, cattle, and aquafeed. Trusted brokerage desk at APMC Market, Vadodara.",
      keywords: ["Soya DOC", "Soybean Meal", "SBM 48", "Poultry Protein", "Dairy Protein", "Manav Canvassing Vadodara"],
    },
  },
];

async function main() {
  console.log("🚀 Starting Sanity 21-Products Catalog Migration...");

  // 1. Delete legacy documents not in new list
  const legacyIds = [
    "product-maize",
    "product-cattle-feed-custom",
    "drafts.product-maize",
    "drafts.product-cattle-feed-custom",
  ];

  for (const id of legacyIds) {
    try {
      await client.delete(id);
      console.log(`🗑️ Deleted legacy product: ${id}`);
    } catch (err: any) {
      // Ignore if document didn't exist
      if (err.statusCode !== 404) {
        console.warn(`Note on deleting ${id}:`, err.message || err);
      }
    }
  }

  // 2. Also check if any old products with old slugs need renaming
  // product-maize-fiber -> we will overwrite as product-maize-fibre
  // product-maize-csl -> we will overwrite as product-enrich-fibre-csl
  // product-maize-cake -> we will overwrite as product-maize-oil-cake
  // product-rice-polish -> we will overwrite as product-rice-oil-polish
  const oldIdsToDelete = [
    "product-maize-fiber",
    "product-maize-csl",
    "product-maize-cake",
    "product-rice-polish",
    "drafts.product-maize-fiber",
    "drafts.product-maize-csl",
    "drafts.product-maize-cake",
    "drafts.product-rice-polish",
  ];

  for (const id of oldIdsToDelete) {
    try {
      await client.delete(id);
      console.log(`🧹 Cleaned up old product ID: ${id}`);
    } catch (err: any) {
      // Ignore if not present
    }
  }

  // 3. Upsert all 21 products with rich specifications, benefits, comparison table, packaging, and SEO
  for (const p of products) {
    console.log(`📦 Processing product: ${p.title} (${p.slug})...`);

    // Check if an image exists in public/assets/products/${slug}.png
    const localImagePath = path.join(process.cwd(), "public", "assets", "products", `${p.slug}.png`);
    let imageAsset: any = null;

    if (fs.existsSync(localImagePath)) {
      try {
        console.log(`  📸 Uploading image for ${p.slug} to Sanity asset pipeline...`);
        const imageBuffer = fs.readFileSync(localImagePath);
        const uploaded = await client.assets.upload("image", imageBuffer, {
          filename: `${p.slug}.png`,
          contentType: "image/png",
        });
        imageAsset = {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: uploaded._id,
          },
          alt: `${p.title} - Premium Cattle Feed Ingredient by Manav Canvassing`,
        };
        console.log(`  ✅ Image uploaded: ${uploaded._id}`);
      } catch (uploadErr: any) {
        console.warn(`  ⚠️ Could not upload image to Sanity:`, uploadErr.message || uploadErr);
      }
    } else {
      console.log(`  ℹ️ No local image found at ${localImagePath}, using fallback URL`);
    }

    const doc: any = {
      _id: p.id,
      _type: "product",
      title: p.title,
      slug: {
        _type: "slug",
        current: p.slug,
      },
      category: p.category,
      order: p.order,
      featured: p.featured,
      shortDescription: p.shortDescription,
      description: p.description,
      tags: p.tags,
      appearance: p.appearance,
      packaging: p.packaging,
      shelfLife: p.shelfLife,
      storageInstructions: p.storageInstructions,
      applications: p.applications,
      specifications: p.specifications.map((s, idx) => ({
        _key: `spec-${idx}`,
        key: s.key,
        value: s.value,
        note: s.note,
      })),
      benefits: p.benefits.map((b, idx) => ({
        _key: `benefit-${idx}`,
        title: b.title,
        description: b.description,
      })),
      comparisonTable: p.comparisonTable.map((c, idx) => ({
        _key: `comp-${idx}`,
        parameter: c.parameter,
        thisProduct: c.thisProduct,
        traditional: c.traditional,
      })),
      imageUrl: `/assets/products/${p.slug}.png`,
      alt: `${p.title} - Cattle Feed Ingredient`,
      seo: {
        _type: "seo",
        metaTitle: p.seo.metaTitle,
        metaDescription: p.seo.metaDescription,
        keywords: p.seo.keywords,
        canonicalUrl: `https://manavcanvassers.com/products/${p.slug}`,
        ogTitle: p.seo.metaTitle,
        ogDescription: p.seo.metaDescription,
        twitterTitle: p.seo.metaTitle,
        twitterDescription: p.seo.metaDescription,
        twitterCard: "summary_large_image",
        noIndex: false,
        noFollow: false,
      },
    };

    if (imageAsset) {
      doc.image = imageAsset;
    }

    try {
      await client.createOrReplace(doc);
      console.log(`  ✅ Successfully published: ${p.title}`);
    } catch (createErr: any) {
      console.error(`  ❌ Error publishing ${p.title}:`, createErr.message || createErr);
    }
  }

  console.log("\n🎉 Finished Sanity migration! All 21 products populated with rich schema details.");
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});

