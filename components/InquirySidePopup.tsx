"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { SiteSettingsData } from "@/app/actions/sanity";

const POPUP_REOPEN_INTERVAL_MS = 2 * 60 * 1000; // Re-open every 2 minutes on the site

interface InquirySidePopupProps {
  siteSettings?: SiteSettingsData;
}

export default function InquirySidePopup({ siteSettings }: InquirySidePopupProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);

  const isStudioRoute = pathname?.startsWith("/studio");

  // Re-open the inquiry popup every 2 minutes after dismissal while the user stays on the site
  useEffect(() => {
    if (isStudioRoute || isOpen) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, POPUP_REOPEN_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [isOpen, isStudioRoute]);

  // Allow dismissing with Escape key for keyboard accessibility
  useEffect(() => {
    if (!isOpen || isStudioRoute) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isStudioRoute]);

  if (isStudioRoute) {
    return null;
  }

  const companyName = siteSettings?.companyName || "Manav Canvassing";
  const tagline = siteSettings?.tagline || "Live Stock Feed Solutions";
  const email = siteSettings?.email || "manavcanvassers@gmail.com";
  const cleanWhatsapp = (siteSettings?.whatsappNumber || "919642174768").replace(/\D/g, "") || "919642174768";
  const whatsappText = encodeURIComponent(
    `Hello ${companyName}, I would like to enquire about livestock feed rates, product availability, and bulk dispatch.`
  );

  const contacts = siteSettings?.contacts?.length
    ? siteSettings.contacts
    : siteSettings?.brokers || [];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="inquiry-side-popup"
            aria-label="Trade inquiry quick contact panel"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed right-0 bottom-24 sm:bottom-28 z-40 w-[min(340px,calc(100vw-0.75rem))] max-h-[calc(100dvh-8rem)] overflow-y-auto no-scrollbar rounded-l-2xl bg-white shadow-2xl"
          >
            {/* Brand Header Banner */}
            <div className="bg-[#0B251B] text-white px-4 py-3.5 relative">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close inquiry popup"
                className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A96B]"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  close
                </span>
              </button>

              <div className="flex items-center gap-1.5 text-[#C8A96B] text-[10px] font-bold uppercase tracking-[0.14em] mb-1 pr-7">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" aria-hidden="true" />
                {companyName} • Trade Desk
              </div>
              <h2 className="font-serif text-base sm:text-lg font-bold leading-snug pr-7">
                Have a Feed Requirement?
              </h2>
              <p className="text-stone-300 text-[11px] leading-relaxed mt-1">
                Enquire today for live mandi rates, bulk contracts &amp; {tagline.toLowerCase()}.
              </p>
            </div>

            {/* Popup Body: Contact, Email, WhatsApp & Connect */}
            <div className="p-4 space-y-3">
              {/* Direct Contacts */}
              {contacts.length > 0 && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#735B25] mb-1.5">
                    Call Our Sourcing Desk
                  </p>
                  <div className="space-y-1.5">
                    {contacts.map((contact) => {
                      const primaryPhone =
                        contact.contactNumbers?.[0] || contact.phones?.[0];
                      if (!primaryPhone) return null;

                      return (
                        <a
                          key={contact.name}
                          href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
                          aria-label={`Call ${contact.name} at ${primaryPhone}`}
                          className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-stone-100/80 hover:bg-emerald-50 transition-colors group focus-visible:outline-2 focus-visible:outline-[#735B25]"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#0B251B] truncate">
                              {contact.name}
                            </p>
                            {contact.role && (
                              <p className="text-[10px] text-stone-500 truncate">
                                {contact.role}
                              </p>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1B4D3E] group-hover:text-[#735B25] shrink-0">
                            <span className="material-symbols-outlined text-xs" aria-hidden="true">
                              call
                            </span>
                            {primaryPhone}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Direct Email */}
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(`Trade Inquiry - ${companyName}`)}`}
                aria-label={`Email ${companyName} at ${email}`}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-stone-100/80 hover:bg-stone-200/70 transition-colors group focus-visible:outline-2 focus-visible:outline-[#735B25]"
              >
                <span className="w-7 h-7 rounded-full bg-[#0B251B]/10 text-[#0B251B] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    mail
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-stone-500">
                    Email Inquiry / RFQ
                  </p>
                  <p className="text-xs font-bold text-[#0B251B] group-hover:text-[#735B25] truncate transition-colors">
                    {email}
                  </p>
                </div>
              </a>

              {/* WhatsApp & Connect Actions */}
              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <a
                  href={`https://wa.me/${cleanWhatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat on WhatsApp with ${companyName}`}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1fb855] text-white text-xs font-bold px-3 py-2.5 rounded-lg transition-colors shadow-xs focus-visible:outline-2 focus-visible:outline-[#0B251B]"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492l4.574-1.463A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-2.25 0-4.336-.661-6.094-1.797l-.437-.262-2.715.868.869-2.715-.262-.437A9.697 9.697 0 012.25 12c0-5.376 4.374-9.75 9.75-9.75S21.75 6.624 21.75 12s-4.374 9.75-9.75 9.75z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>

                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#0B251B] hover:bg-[#173B2C] text-white text-xs font-bold px-3 py-2.5 rounded-lg transition-colors shadow-xs focus-visible:outline-2 focus-visible:outline-[#735B25]"
                >
                  <span>Connect Now</span>
                  <span className="material-symbols-outlined text-xs" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Docked Side Tab to Re-Open Manually When Dismissed */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="inquiry-side-tab"
            type="button"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open inquiry popup"
            className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-[#0B251B] hover:bg-[#173B2C] text-white rounded-l-xl px-2.5 py-3 shadow-lg flex flex-col items-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A96B]"
          >
            <span className="material-symbols-outlined text-base text-[#C8A96B]" aria-hidden="true">
              support_agent
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest [writing-mode:vertical-rl] rotate-180">
              Enquire Now
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
