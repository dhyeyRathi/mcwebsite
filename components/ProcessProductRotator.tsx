"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { SanityProductItem } from "@/app/actions/sanity";
import { resolveProductImageSrc } from "@/data/products";

const ROTATION_INTERVAL_MS = 3500;

interface ProcessProductRotatorProps {
  products: SanityProductItem[];
}

export default function ProcessProductRotator({ products }: ProcessProductRotatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const items = products.length > 0 ? products : [];

  useEffect(() => {
    if (isPaused || shouldReduceMotion || items.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, ROTATION_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion, items.length]);

  if (items.length === 0) {
    return (
      <div className="relative h-[280px] sm:h-[340px] rounded-2xl overflow-hidden shadow-xl border border-stone-200/80">
        <Image
          src="/assets/company/grains_display.jpg"
          alt="Quality feed grains and raw cattle feed materials"
          fill
          className="object-cover object-center"
        />
      </div>
    );
  }

  const current = items[activeIndex % items.length];
  const imgSrc = resolveProductImageSrc(current.imageUrl, current.slug);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % items.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Feed commodities rotating preview"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative h-[300px] sm:h-[350px] rounded-2xl overflow-hidden shadow-lg border border-stone-200/90 bg-gradient-to-b from-stone-50 to-stone-100 group"
    >
      {/* Top Category Pill */}
      <div className="absolute top-3 left-3 z-20">
        <span className="bg-[#0B251B]/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-sm shadow-xs">
          {current.category}
        </span>
      </div>

      {/* Prev / Next Controls */}
      {items.length > 1 && (
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous product image"
            className="w-7 h-7 rounded-full bg-white/90 hover:bg-white text-[#0B251B] border border-stone-200 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next product image"
            className="w-7 h-7 rounded-full bg-white/90 hover:bg-white text-[#0B251B] border border-stone-200 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      )}

      {/* Animated Product Image */}
      <Link href={`/products/${current.slug}`} className="block relative w-full h-full p-5 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="relative w-full h-full"
          >
            <Image
              src={imgSrc}
              alt={current.alt || `${current.title} - Live Stock Feed Solutions`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </Link>

      {/* Bottom Info & Dots Bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 bg-white/95 backdrop-blur-sm border-t border-stone-200/80 px-4 py-2.5 flex items-center justify-between gap-3">
        <Link
          href={`/products/${current.slug}`}
          className="min-w-0 flex items-center gap-1.5 group/link"
        >
          <span className="text-xs sm:text-sm font-serif font-bold text-[#0B251B] group-hover/link:text-[#735B25] transition-colors truncate">
            {current.title}
          </span>
          <span
            className="material-symbols-outlined text-xs text-[#735B25] shrink-0 group-hover/link:translate-x-0.5 transition-transform"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </Link>

        <div className="flex items-center gap-1 shrink-0" role="tablist" aria-label="Product slide indicators">
          {items.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show ${item.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-5 bg-[#0B251B]"
                  : "w-1.5 bg-stone-300 hover:bg-stone-400"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
