"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { allProducts, ProductItem, resolveProductImageSrc } from "@/data/products";
import type { SanityProductItem } from "@/app/actions/sanity";

export type { ProductItem, SanityProductItem };
export { allProducts };

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const CATEGORIES = [
  "All Products",
  "Maize or Corn Products",
  "Rice Products",
  "Other Products",
] as const;

interface ProductsSectionProps {
  limit?: number;
  showViewAll?: boolean;
  /** Products fetched from Sanity via Server Actions. Falls back to static data if not provided. */
  products?: SanityProductItem[];
}

export default function ProductsSection({
  limit,
  showViewAll = false,
  products,
}: ProductsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Products");

  // Normalise Sanity products to a common shape, guaranteeing a non-empty image source
  const normalised = products
    ? products.map((p) => {
        const imageSrc = resolveProductImageSrc(p.imageUrl, p.slug);

        return {
          id: p.slug,
          title: p.title,
          category: p.category,
          shortDescription: p.shortDescription,
          description: p.description,
          image: imageSrc,
          alt: p.alt || `${p.title} - Livestock & Cattle Feed Ingredient`,
          tags: p.tags || [],
          featured: p.featured,
          order: p.order ?? 100,
          specifications: p.specifications || [],
        };
      })
    : allProducts.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        shortDescription: p.shortDescription,
        description: p.description,
        image: resolveProductImageSrc(p.image, p.id),
        alt: p.alt,
        tags: p.tags,
        featured: p.featured,
        order: p.order ?? 100,
        specifications: p.specifications || [],
      }));

  // Filter by category when not limited
  const filtered =
    selectedCategory === "All Products"
      ? normalised
      : normalised.filter((p) => p.category === selectedCategory);

  const displayProducts = limit ? normalised.slice(0, limit) : filtered;

  return (
    <section
      id="products"
      className={`h-auto flex flex-col justify-center bg-[#FAFAF9] border-b border-stone-200 overflow-hidden ${
        limit ? "lg:max-h-screen py-8 sm:py-10" : "py-12 sm:py-14"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 w-full">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-[0.14em] mb-1">
              <span className="w-5 h-[2px] bg-[#735B25]" />
              FEED INGREDIENTS & AGRICULTURAL COMMODITIES
            </div>
            <h2 className="text-[#0B251B] font-serif text-2xl sm:text-3xl font-bold tracking-tight">
              Products We Deal In
            </h2>
          </div>
          <p className="text-stone-600 text-xs sm:text-sm max-w-md leading-relaxed">
            Direct brokerage across {normalised.length} livestock and cattle-feed commodities sourced from verified mills with lab-checked specifications.
          </p>
        </div>

        {/* Category Tabs (only on full listing page) */}
        {!limit && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8 border-b border-stone-200/80 sm:flex-wrap">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All Products"
                  ? normalised.length
                  : normalised.filter((p) => p.category === cat).length;

              const isSelected = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-bold px-4 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap ${
                    isSelected
                      ? "bg-[#0B251B] text-white shadow-xs"
                      : "bg-white text-stone-600 hover:bg-stone-100 hover:text-stone-900 border border-stone-200"
                  }`}
                  aria-pressed={isSelected}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-stone-100 text-stone-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Product Cards Grid */}
        <motion.div
          key={selectedCategory}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayProducts.map((product) => {
            const firstSpec = product.specifications && product.specifications[0];

            return (
              <motion.div
                key={product.id}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="group bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col h-full"
              >
                {/* Image Container */}
                <Link
                  href={`/products/${product.id}`}
                  className="h-52 sm:h-52 w-full overflow-hidden relative bg-gradient-to-b from-stone-50 to-stone-100/70 p-4 shrink-0 block"
                >
                  <Image
                    src={product.image}
                    alt={product.alt || product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-[#0B251B]/90 text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-sm shadow-xs">
                      {product.category}
                    </span>
                  </div>

                  {/* Featured Badge */}
                  {product.featured && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="bg-[#C8A96B] text-[#121E19] text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md shadow-xs">
                        High Demand
                      </span>
                    </div>
                  )}
                </Link>

                {/* Content Container */}
                <div className="p-5 flex flex-col flex-grow justify-between bg-white">
                  <div>
                    <Link href={`/products/${product.id}`}>
                      <h3 className="text-[#0B251B] font-serif text-lg font-bold leading-tight mb-2 group-hover:text-[#735B25] transition-colors">
                        {product.title}
                      </h3>
                    </Link>
                    <p className="text-stone-600 text-xs leading-relaxed line-clamp-2 mb-3">
                      {product.shortDescription || product.description}
                    </p>

                    {/* Quick Spec Badge */}
                    {firstSpec && (
                      <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-[#1B4D3E] text-[11px] font-semibold px-2.5 py-1 rounded border border-emerald-100 mb-3">
                        <span className="text-stone-500 font-normal">{firstSpec.key}:</span>
                        <span className="font-bold">{firstSpec.value}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between mt-auto">
                    <div className="flex flex-wrap gap-1">
                      {product.tags &&
                        product.tags.slice(0, 2).map((tag, i) => (
                          <span
                            key={i}
                            className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>

                    <Link
                      href={`/products/${product.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0B251B] group-hover:text-[#735B25] transition-colors"
                    >
                      Specifications
                      <span
                        className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform"
                        style={{ fontVariationSettings: "'FILL' 0" }}
                      >
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Explore All CTA for Homepage */}
        {showViewAll && (
          <div className="mt-7 sm:mt-8 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#0B251B] text-white hover:bg-[#133E2E] text-sm font-semibold px-6 py-3 rounded-xl shadow-sm hover:shadow transition-all group"
            >
              <span>Explore All {normalised.length} Products</span>
              <span
                className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform"
                style={{ fontVariationSettings: "'FILL' 0" }}
              >
                arrow_forward
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
