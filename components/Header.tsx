"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import type { SiteSettingsData } from "@/app/actions/sanity";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products We Deal In", href: "/products" },
  { label: "Who We Serve", href: "/customers" },
  { label: "Contact", href: "/contact" },
];

interface HeaderProps {
  siteSettings?: SiteSettingsData;
}

export default function Header({ siteSettings }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const companyName = siteSettings?.companyName || "Manav Canvassing";
  const tagline = siteSettings?.tagline || "Live Stock Feed Solutions";

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.05)] transition-all duration-300"
    >
      <div className="flex justify-between items-center w-full px-4 md:px-16 py-2.5 md:py-3 max-w-7xl mx-auto">
        <Link href="/" aria-label="Manav Canvassing Home" className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#735B25] rounded-md">
          <Image
            src="/assets/logo/logo.png"
            alt="Manav Canvassing Logo"
            width={160}
            height={40}
            className="h-8 md:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            priority
          />
          <div className="flex flex-col">
            <span className="text-[#0B251B] font-serif font-bold text-base md:text-lg tracking-tight leading-none group-hover:text-[#735B25] transition-colors">
              {companyName}
            </span>
            <span className="text-[#735B25] text-[9px] md:text-[10px] font-semibold uppercase tracking-wider mt-0.5">
              {tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-semibold transition-colors duration-200 relative py-1 focus-visible:outline-2 focus-visible:outline-[#735B25] rounded ${
                  isActive
                    ? "text-[#735B25]"
                    : "text-stone-700 hover:text-[#0B251B]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#735B25] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action button */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-[#0B251B] hover:bg-[#173B2C] text-white text-xs md:text-sm font-semibold px-4 py-2 rounded-md transition-colors duration-200 shadow-sm focus-visible:outline-2 focus-visible:outline-[#735B25]"
          >
            Get Sourcing Quote
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-menu"
          className="lg:hidden text-[#0B251B] p-2 rounded-md focus-visible:outline-2 focus-visible:outline-[#735B25]"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <span
            className="material-symbols-outlined text-2xl"
            style={{ fontVariationSettings: "'FILL' 0" }}
            aria-hidden="true"
          >
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            role="region"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-stone-200 px-6 py-4 flex flex-col gap-3 shadow-lg overflow-hidden"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-semibold py-2 border-b border-stone-100 focus-visible:outline-2 focus-visible:outline-[#735B25] rounded ${
                    isActive ? "text-[#735B25]" : "text-stone-800"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center bg-[#0B251B] text-white text-base font-semibold px-6 py-3 rounded-md mt-2 focus-visible:outline-2 focus-visible:outline-[#735B25]"
            >
              Get Sourcing Quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
