"use server";

import type { Metadata } from "next";
import { client, isSanityConfigured } from "@/sanity/lib/client";
import {
  allProductsQuery,
  featuredProductsQuery,
  productBySlugQuery,
  allTestimonialsQuery,
  siteSettingsQuery,
  pageMetadataBySlugQuery,
  allPageMetadataQuery,
  allTeamMembersQuery,
} from "@/sanity/lib/queries";
import { allProducts } from "@/data/products";
import { testimonials as staticTestimonials, Testimonial } from "@/data/testimonials";

export interface TeamMember {
  _id: string;
  name: string;
  role: string;
  bio?: string;
  imageUrl?: string;
  specialties?: string[];
  phone?: string;
  email?: string;
  linkedin?: string;
  order?: number;
}

// ─── Types ───────────────────────────────────────────────────

export interface ProductBenefit {
  title: string;
  description: string;
}

export interface ProductComparison {
  parameter: string;
  thisProduct: string;
  traditional: string;
}

export interface ProductSpecification {
  key: string;
  value: string;
  note?: string;
}

export interface RelatedProductRef {
  _id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription?: string;
  imageUrl?: string;
  alt?: string;
  tags?: string[];
}

export interface SanityProductItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription?: string;
  description: string;
  imageUrl?: string;
  alt?: string;
  tags?: string[];
  featured?: boolean;
  order?: number;
  // Detail page fields
  longDescription?: Array<Record<string, unknown>>; // Portable Text blocks
  applications?: string[];
  benefits?: ProductBenefit[];
  comparisonTable?: ProductComparison[];
  relatedProducts?: RelatedProductRef[];
  appearance?: string;
  packaging?: string;
  shelfLife?: string;
  storageInstructions?: string;
  specifications?: ProductSpecification[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
    canonicalUrl?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImageUrl?: string;
    twitterTitle?: string;
    twitterDescription?: string;
    twitterImageUrl?: string;
    twitterCard?: "summary_large_image" | "summary";
    noIndex?: boolean;
    noFollow?: boolean;
  };
}

export interface PageSeoData {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImageUrl?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImageUrl?: string;
  twitterCard?: "summary_large_image" | "summary";
  noIndex?: boolean;
  noFollow?: boolean;
}

export interface PageMetadataDoc {
  _id: string;
  pageName: string;
  slug: string;
  path: string;
  seo?: PageSeoData;
}

export interface ContactPerson {
  name: string;
  role?: string;
  contactNumbers?: string[];
  phones: string[];
}

export interface SiteSettingsData {
  companyName: string;
  tagline: string;
  email: string;
  whatsappNumber: string;
  address: string;
  officeHours: string;
  contacts: ContactPerson[];
  /** Alias for backwards compatibility */
  brokers?: ContactPerson[];
  defaultSeo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
    canonicalUrl?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImageUrl?: string;
    twitterTitle?: string;
    twitterDescription?: string;
    twitterImageUrl?: string;
    twitterCard?: "summary_large_image" | "summary";
    noIndex?: boolean;
    noFollow?: boolean;
  };
}

const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
  companyName: "Manav Canvassing",
  tagline: "Live Stock Feed Solutions",
  email: "manavcanvassers@gmail.com",
  whatsappNumber: "919642174768",
  address: "F-02, Dalal Bhavan, APMC Market, Hathi Khana, Vadodara – 390006, Gujarat",
  officeHours: "Monday – Saturday: 9:00 AM – 7:30 PM",
  contacts: [
    {
      name: "Jay Maheshwari",
      role: "Sourcing & Brokerage",
      contactNumbers: ["+91 96421 74768", "+91 94260 03460"],
      phones: ["+91 96421 74768", "+91 94260 03460"],
    },
    {
      name: "Alpesh Maheshwari",
      role: "Logistics & Supply Desk",
      contactNumbers: ["+91 98253 75833", "+91 81417 08456"],
      phones: ["+91 98253 75833", "+91 81417 08456"],
    },
  ],
};

// ─── Sanity CMS Copy Normalizer ──────────────────────────────

const EM_DASH_COMMA_BEFORE_RE = /,\s*(?:\u2014|&mdash;)\s*/g;
const EM_DASH_COMMA_AFTER_RE = /\s*(?:\u2014|&mdash;)\s*,/g;
const EM_DASH_AFTER_PUNCT_RE = /([.!?])\s*(?:\u2014|&mdash;)\s*/g;
const EM_DASH_GENERAL_RE = /\s*(?:\u2014|&mdash;)\s*/g;

const SANITY_COPY_REPLACEMENTS: Array<[RegExp, string]> = [
  [/made sourcing cattle feed ingredients effortless\.\s*Their brokerage network is unmatched,?\s*/gi, "made buying cattle feed ingredients straightforward. With their mill network, "],
  [/bridges that gap perfectly,?\s*/gi, "helps us maintain steady supply with "],
  [/The gold standard of plant protein,? solvent-extracted soybean meal for all livestock species\./g, "High-protein solvent-extracted soybean meal suited for all livestock rations."],
  [/is the internationally recognized gold standard of plant protein in animal nutrition\./g, "is a widely trusted high-protein plant meal in commercial animal nutrition."],
  [/Gold Standard Amino Acid Profile/g, "Balanced Amino Acid Profile"],
  [/^Gold Standard$/g, "Core Protein"],
  [/Unmatched balance of essential amino acids/g, "Well-balanced essential amino acids"],
  [/delivers unmatched palatability/g, "offers high feed palatability"],
  [/\bCost-[Ee]ffectiveness\b/g, "Ration Value"],
  [/\bCost-[Ee]ffective\b/g, "Economical"],
  [/\bcost-effective\b/g, "economical"],
  [/\bseamlessly\b/gi, "smoothly"],
  [/\bStreamlining\b/g, "Coordinating"],
  [/\bstreamlining\b/g, "coordinating"],
  [/\bspearheads\b/g, "leads"],
];

function cleanSanityText(text: string): string {
  let out = text;

  if (out.includes("\u2014") || out.includes("&mdash;")) {
    out = out
      .replace(EM_DASH_COMMA_BEFORE_RE, ", ")
      .replace(EM_DASH_COMMA_AFTER_RE, ", ")
      .replace(EM_DASH_AFTER_PUNCT_RE, "$1 ")
      .replace(EM_DASH_GENERAL_RE, ", ")
      .replace(/^\s*,\s*|\s*,\s*$/g, "");
  }

  for (const [pattern, replacement] of SANITY_COPY_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }

  return out;
}

function stripEmDashes<T>(value: T): T {
  if (typeof value === "string") {
    return cleanSanityText(value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => stripEmDashes(item)) as T;
  }
  if (value !== null && typeof value === "object") {
    const cleaned: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      cleaned[key] = stripEmDashes(val);
    }
    return cleaned as T;
  }
  return value;
}

// ─── Server Actions ──────────────────────────────────────────

/**
 * Server Action: Fetches all products from Sanity CMS with static data fallback.
 */
export async function getProductsAction(): Promise<SanityProductItem[]> {
  if (isSanityConfigured()) {
    try {
      const data = await client.fetch<SanityProductItem[]>(
        allProductsQuery,
        {},
        { next: { revalidate: 60, tags: ["product"] } }
      );
      if (data && data.length > 0) {
        return stripEmDashes(data);
      }
    } catch (err) {
      console.warn("Failed fetching products from Sanity action, falling back to static:", err);
    }
  }

  // Fallback to static products
  return allProducts.map((p) => ({
    _id: `static-${p.id}`,
    title: p.title,
    slug: p.id,
    category: p.category,
    shortDescription: p.shortDescription,
    description: p.description,
    imageUrl: p.image,
    alt: p.alt,
    tags: p.tags,
    featured: p.featured,
    order: p.order,
    specifications: p.specifications,
    applications: p.applications,
    appearance: p.appearance,
    packaging: p.packaging,
    shelfLife: p.shelfLife,
    storageInstructions: p.storageInstructions,
  }));
}

/**
 * Server Action: Fetches featured products from Sanity CMS.
 */
export async function getFeaturedProductsAction(): Promise<SanityProductItem[]> {
  if (isSanityConfigured()) {
    try {
      const data = await client.fetch<SanityProductItem[]>(
        featuredProductsQuery,
        {},
        { next: { revalidate: 60, tags: ["product"] } }
      );
      if (data && data.length > 0) {
        return stripEmDashes(data);
      }
    } catch (err) {
      console.warn("Failed fetching featured products from Sanity action:", err);
    }
  }

  const all = await getProductsAction();
  return all.filter((p) => p.featured);
}

/**
 * Server Action: Fetches a single product by slug from Sanity CMS with static fallback.
 */
export async function getProductBySlugAction(
  slug: string
): Promise<SanityProductItem | null> {
  if (isSanityConfigured()) {
    try {
      const product = await client.fetch<SanityProductItem>(
        productBySlugQuery,
        { slug },
        { next: { revalidate: 60, tags: ["product"] } }
      );
      if (product) return stripEmDashes(product);
    } catch (err) {
      console.warn(`Failed fetching product "${slug}" from Sanity action:`, err);
    }
  }

  const staticProduct = allProducts.find((p) => p.id === slug);
  if (!staticProduct) return null;

  return {
    _id: `static-${staticProduct.id}`,
    title: staticProduct.title,
    slug: staticProduct.id,
    category: staticProduct.category,
    shortDescription: staticProduct.shortDescription,
    description: staticProduct.description,
    imageUrl: staticProduct.image,
    alt: staticProduct.alt,
    tags: staticProduct.tags,
    featured: staticProduct.featured,
    order: staticProduct.order,
    specifications: staticProduct.specifications,
    applications: staticProduct.applications,
    appearance: staticProduct.appearance,
    packaging: staticProduct.packaging,
    shelfLife: staticProduct.shelfLife,
    storageInstructions: staticProduct.storageInstructions,
  };
}

/**
 * Server Action: Fetches testimonials from Sanity CMS with static fallback.
 */
export async function getTestimonialsAction(): Promise<Testimonial[]> {
  if (isSanityConfigured()) {
    try {
      const data = await client.fetch<
        Array<{
          _id: string;
          name: string;
          role: string;
          company?: string;
          quote: string;
          rating?: number;
          avatarUrl?: string;
        }>
      >(
        allTestimonialsQuery,
        {},
        { next: { revalidate: 3600, tags: ["testimonial"] } }
      );

      if (data && data.length > 0) {
        return stripEmDashes(
          data.map((t) => ({
            id: t._id,
            name: t.name,
            role: t.company ? `${t.role}, ${t.company}` : t.role,
            quote: t.quote,
          }))
        );
      }
    } catch (err) {
      console.warn("Failed fetching testimonials from Sanity action:", err);
    }
  }

  return staticTestimonials;
}

/**
 * Server Action: Fetches site settings (singleton) from Sanity CMS.
 */
export async function getSiteSettingsAction(): Promise<SiteSettingsData> {
  if (isSanityConfigured()) {
    try {
      const settings = await client.fetch<SiteSettingsData>(
        siteSettingsQuery,
        {},
        { next: { revalidate: 3600, tags: ["settings"] } }
      );
      if (settings && settings.companyName) {
        const rawContacts: ContactPerson[] =
          settings.contacts?.length
            ? settings.contacts
            : settings.brokers?.length
              ? settings.brokers
              : DEFAULT_SITE_SETTINGS.contacts;

        const contactsList: ContactPerson[] = rawContacts.map((c) => {
          const numbers =
            Array.isArray(c.contactNumbers) && c.contactNumbers.length > 0
              ? c.contactNumbers
              : Array.isArray(c.phones) && c.phones.length > 0
                ? c.phones
                : [];
          return {
            name: c.name || "Contact",
            role: c.role || "",
            contactNumbers: numbers,
            phones: numbers,
          };
        });

        return stripEmDashes({
          companyName: settings.companyName || DEFAULT_SITE_SETTINGS.companyName,
          tagline: settings.tagline || DEFAULT_SITE_SETTINGS.tagline,
          email: settings.email || DEFAULT_SITE_SETTINGS.email,
          whatsappNumber: settings.whatsappNumber || DEFAULT_SITE_SETTINGS.whatsappNumber,
          address: settings.address || DEFAULT_SITE_SETTINGS.address,
          officeHours: settings.officeHours || DEFAULT_SITE_SETTINGS.officeHours,
          contacts: contactsList,
          brokers: contactsList,
          defaultSeo: settings.defaultSeo,
        });
      }
    } catch (err) {
      console.warn("Failed fetching site settings from Sanity action:", err);
    }
  }

  return DEFAULT_SITE_SETTINGS;
}

/**
 * Server Action: Fetches all frontend datasets in parallel.
 */
export async function getAllFrontendDataAction() {
  const [products, testimonials, siteSettings] = await Promise.all([
    getProductsAction(),
    getTestimonialsAction(),
    getSiteSettingsAction(),
  ]);

  return {
    products,
    testimonials,
    siteSettings,
  };
}

/**
 * Server Action: Fetches page metadata & SEO document for a specific route slug from Sanity metadata document.
 */
export async function getPageMetadataAction(
  slug: string
): Promise<PageSeoData | null> {
  if (isSanityConfigured()) {
    try {
      const data = await client.fetch<(PageSeoData & { seo?: PageSeoData }) | null>(
        pageMetadataBySlugQuery,
        { slug },
        { next: { revalidate: 60, tags: ["metadata", "pageMetadata", "settings"] } }
      );
      if (data) {
        return stripEmDashes(data.seo ? data.seo : data);
      }
    } catch (err) {
      console.warn(`Failed fetching page metadata for "${slug}":`, err);
    }
  }
  return null;
}

/**
 * Server Action: Fetches all page metadata from the Sanity metadata document.
 */
export async function getAllPageMetadataAction(): Promise<PageMetadataDoc[]> {
  if (isSanityConfigured()) {
    try {
      const data = await client.fetch<PageMetadataDoc[]>(
        allPageMetadataQuery,
        {},
        { next: { revalidate: 60, tags: ["metadata", "pageMetadata", "settings"] } }
      );
      if (data) return stripEmDashes(data);
    } catch (err) {
      console.warn("Failed fetching all page metadata:", err);
    }
  }
  return [];
}

const fallbackTeamMembers: TeamMember[] = [
  {
    _id: "team-jay-maheshwari",
    name: "Jay Maheshwari",
    role: "Founder & Chief Broker",
    bio: "Over 15 years in agricultural commodity markets, handling bulk feed contracts, APMC mandi connections, and direct buyer brokerage across India.",
    specialties: ["APMC Trading", "DDGS & DOC Sourcing", "Bulk Contracts"],
    phone: "+91 96421 74768",
    email: "manavcanvassers@gmail.com",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80",
    order: 1,
  },
  {
    _id: "team-alpesh-maheshwari",
    name: "Alpesh Maheshwari",
    role: "Head of Logistics & Supply",
    bio: "Manages daily dispatch schedules, truck and rail freight coordination, and mill-gate delivery follow-ups so orders arrive on schedule.",
    specialties: ["Freight Operations", "Supply Scheduling", "Dispatch Tracking"],
    phone: "+91 98253 75833",
    email: "manavcanvassers@gmail.com",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80",
    order: 2,
  },
  {
    _id: "team-rameshwar-patel",
    name: "Rameshwar Patel",
    role: "Quality Control & Mill Relations",
    bio: "Checks incoming and dispatched lots of Maize DDGS, Rice DDGS, and oil cakes against moisture, protein, and aflatoxin specs required by feed plants.",
    specialties: ["Feed Quality Testing", "Lab Spec Review", "Mill Partnerships"],
    phone: "+91 94260 03460",
    email: "manavcanvassers@gmail.com",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&auto=format&fit=crop&q=80",
    order: 3,
  },
  {
    _id: "team-pooja-shah",
    name: "Pooja Shah",
    role: "Market Desk & Crop Tracking",
    bio: "Tracks daily mandi prices, seasonal crop arrival trends, and regional grain shifts so buyers can plan purchasing windows well.",
    specialties: ["Rate Tracking", "Crop Trend Analysis", "Contract Support"],
    phone: "+91 90881 11940",
    email: "manavcanvassers@gmail.com",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80",
    order: 4,
  },
];

/**
 * Server Action: Fetches all team members from Sanity CMS,
 * ordered by display order. Falls back to static team members.
 */
export async function getTeamMembersAction(): Promise<TeamMember[]> {
  if (isSanityConfigured()) {
    try {
      const data = await client.fetch<TeamMember[]>(
        allTeamMembersQuery,
        {},
        {
          next: {
            revalidate: 60,
            tags: ["team"],
          },
        }
      );
      if (Array.isArray(data) && data.length > 0) {
        return stripEmDashes(data);
      }
    } catch (err) {
      console.warn("Sanity getTeamMembersAction error, falling back:", err);
    }
  }
  return fallbackTeamMembers;
}

// ─── Universal Reusable Sanity Metadata APIs ─────────────────

/**
 * Universal Reusable Metadata API for Pages:
 * Fetches 100% of metadata directly from Sanity CMS (metadata document for slug),
 * falling back to Sanity siteSettings.defaultSeo if any property is not explicitly set in the page document.
 */
export async function fetchSanityPageMetadata(slug: string): Promise<Metadata> {
  const [pageSeo, siteSettings] = await Promise.all([
    getPageMetadataAction(slug),
    getSiteSettingsAction(),
  ]);

  const defaultTitle =
    siteSettings.defaultSeo?.metaTitle ||
    `${siteSettings.companyName} - ${siteSettings.tagline || "Live Stock Feed Solutions"}`;
  const defaultDesc =
    siteSettings.defaultSeo?.metaDescription ||
    siteSettings.tagline ||
    "";
  const defaultKeywords = siteSettings.defaultSeo?.keywords || [];
  const defaultPath = slug === "home" ? "" : `/${slug}`;
  const defaultUrl = `https://manavcanvassers.com${defaultPath}`;

  const title = pageSeo?.metaTitle || defaultTitle;
  const description = pageSeo?.metaDescription || defaultDesc;
  const keywords =
    pageSeo?.keywords && pageSeo.keywords.length > 0
      ? pageSeo.keywords
      : defaultKeywords;
  const canonical =
    pageSeo?.canonicalUrl ||
    siteSettings.defaultSeo?.canonicalUrl ||
    defaultUrl;

  const ogTitle = pageSeo?.ogTitle || title;
  const ogDescription = pageSeo?.ogDescription || description;
  const ogImage =
    pageSeo?.ogImageUrl ||
    siteSettings.defaultSeo?.ogImageUrl ||
    "/assets/company/grains_display.jpg";

  const twitterTitle = pageSeo?.twitterTitle || ogTitle;
  const twitterDescription = pageSeo?.twitterDescription || ogDescription;
  const twitterImage = pageSeo?.twitterImageUrl || ogImage;
  const twitterCard = pageSeo?.twitterCard || "summary_large_image";

  const shouldIndex = !(pageSeo?.noIndex === true);
  const shouldFollow = !(pageSeo?.noFollow === true);

  return {
    metadataBase: new URL("https://manavcanvassers.com"),
    title,
    description,
    keywords,
    robots: {
      index: shouldIndex,
      follow: shouldFollow,
      googleBot: {
        index: shouldIndex,
        follow: shouldFollow,
      },
    },
    alternates: {
      canonical,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: siteSettings.companyName || "Manav Canvassing",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
      type: "website",
    },
    twitter: {
      card: twitterCard,
      title: twitterTitle,
      description: twitterDescription,
      images: [twitterImage],
    },
  };
}

/**
 * Universal Reusable Metadata API for Individual Products:
 * Fetches 100% of metadata directly from Sanity CMS for an individual product,
 * using the product document's `seo` fields, falling back to product fields & siteSettings.
 */
export async function fetchSanityProductMetadata(slug: string): Promise<Metadata> {
  const [product, siteSettings] = await Promise.all([
    getProductBySlugAction(slug),
    getSiteSettingsAction(),
  ]);

  if (!product) {
    return {
      title: "Product Not Found | Manav Canvassing",
    };
  }

  const title =
    product.seo?.metaTitle ||
    `${product.title} - Livestock & Cattle Feed Ingredient | ${siteSettings.companyName || "Manav Canvassing"}`;
  const description = product.seo?.metaDescription || product.description;
  const keywords =
    product.seo?.keywords && product.seo.keywords.length > 0
      ? product.seo.keywords
      : product.tags || [];
  const canonical =
    product.seo?.canonicalUrl ||
    `https://manavcanvassers.com/products/${product.slug}`;

  const ogTitle = product.seo?.ogTitle || title;
  const ogDescription = product.seo?.ogDescription || description;
  const ogImage =
    product.seo?.ogImageUrl ||
    product.imageUrl ||
    "/assets/company/grains_display.jpg";

  const twitterTitle = product.seo?.twitterTitle || ogTitle;
  const twitterDescription = product.seo?.twitterDescription || ogDescription;
  const twitterImage = product.seo?.twitterImageUrl || ogImage;
  const twitterCard = product.seo?.twitterCard || "summary_large_image";

  const shouldIndex = !(product.seo?.noIndex === true);
  const shouldFollow = !(product.seo?.noFollow === true);

  return {
    metadataBase: new URL("https://manavcanvassers.com"),
    title,
    description,
    keywords,
    robots: {
      index: shouldIndex,
      follow: shouldFollow,
      googleBot: {
        index: shouldIndex,
        follow: shouldFollow,
      },
    },
    alternates: {
      canonical,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: siteSettings.companyName || "Manav Canvassing",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: product.alt || ogTitle,
        },
      ],
      type: "website",
    },
    twitter: {
      card: twitterCard,
      title: twitterTitle,
      description: twitterDescription,
      images: [twitterImage],
    },
  };
}

/**
 * Reusable metadata builder: delegates to fetchSanityPageMetadata.
 */
export async function constructPageMetadata(
  slug: string,
  fallback?: {
    title?: string;
    description?: string;
    path?: string;
    keywords?: string[];
    ogImage?: string;
  }
): Promise<Metadata> {
  const meta = await fetchSanityPageMetadata(slug);
  if (!fallback) return meta;

  return {
    ...meta,
    title: meta.title || fallback.title,
    description: meta.description || fallback.description,
    keywords:
      meta.keywords && (meta.keywords as string[]).length > 0
        ? meta.keywords
        : fallback.keywords,
  };
}
