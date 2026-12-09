"use client";

import { useState, useId } from "react";
import { allProducts } from "@/data/products";

interface EnquiryProductOption {
  title: string;
  category: string;
}

interface ContactEnquiryFormProps {
  whatsappNumber?: string;
  email?: string;
  products?: EnquiryProductOption[];
}

export default function ContactEnquiryForm({
  whatsappNumber = "919642174768",
  email = "manavcanvassers@gmail.com",
  products,
}: ContactEnquiryFormProps) {
  const productOptions: EnquiryProductOption[] =
    products && products.length > 0
      ? products
      : allProducts.map((p) => ({ title: p.title, category: p.category }));

  const groupedProducts = productOptions.reduce<Record<string, string[]>>((acc, item) => {
    const cat = item.category || "Feed Commodities";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item.title);
    return acc;
  }, {});
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    product: "",
    quantity: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const cleanWhatsApp = whatsappNumber.replace(/\D/g, "") || "919642174768";
  const statusId = useId();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    setStatus("submitting");

    const text = encodeURIComponent(
      `Hello Manav Canvassing,\n\nI would like to enquire about livestock feed sourcing:\n` +
      `• Name / Company: ${formData.name}\n` +
      `• Phone: ${formData.phone}\n` +
      `• Product: ${formData.product || "General Feed Enquiry"}\n` +
      `• Quantity: ${formData.quantity || "To be discussed"}\n` +
      (formData.message ? `• Specifications: ${formData.message}\n` : "")
    );

    setTimeout(() => {
      setStatus("success");
      window.open(`https://wa.me/${cleanWhatsApp}?text=${text}`, "_blank");
    }, 400);
  };

  return (
    <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-stone-200/80 shadow-lg relative h-fit">
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none z-0"
        style={{
          backgroundImage: "radial-gradient(#002518 2px, transparent 2px)",
          backgroundSize: "16px 16px",
        }}
        aria-hidden="true"
      />

      <h3 className="text-[#0B251B] font-serif text-2xl font-bold mb-1.5 relative z-10">
        Send an Enquiry
      </h3>
      <p className="text-stone-600 text-sm mb-6 relative z-10">
        Share your requirement below and our Vadodara brokerage desk will follow up with today&apos;s rates and loading terms.
      </p>

      {/* Screen reader live notification */}
      <div
        id={statusId}
        aria-live="polite"
        className="sr-only"
      >
        {status === "submitting" && "Submitting your enquiry, opening WhatsApp..."}
        {status === "success" && "Enquiry prepared and WhatsApp conversation launched."}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="enquiry-name"
              className="text-xs font-bold text-stone-700 uppercase tracking-wide flex items-center gap-1"
            >
              Name / Company <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              id="enquiry-name"
              required
              aria-required="true"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-white border border-stone-300 rounded-md px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#735B25] focus:border-transparent transition-all"
              placeholder="Your business name"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="enquiry-phone"
              className="text-xs font-bold text-stone-700 uppercase tracking-wide flex items-center gap-1"
            >
              Phone Number <span className="text-red-700">*</span>
            </label>
            <input
              type="tel"
              id="enquiry-phone"
              required
              aria-required="true"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-white border border-stone-300 rounded-md px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#735B25] focus:border-transparent transition-all"
              placeholder="+91 00000 00000"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-product"
            className="text-xs font-bold text-stone-700 uppercase tracking-wide"
          >
            Product Required
          </label>
          <select
            id="enquiry-product"
            value={formData.product}
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
            className="w-full bg-white border border-stone-300 rounded-md px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#735B25] focus:border-transparent transition-all"
          >
            <option value="">Select a product...</option>
            {Object.entries(groupedProducts).map(([category, titles]) => (
              <optgroup key={category} label={category}>
                {titles.map((title) => (
                  <option key={title} value={title}>
                    {title}
                  </option>
                ))}
              </optgroup>
            ))}
            <option value="Other Agricultural Commodity">Other Agricultural Commodity</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-quantity"
            className="text-xs font-bold text-stone-700 uppercase tracking-wide"
          >
            Approximate Quantity (MT)
          </label>
          <input
            type="text"
            id="enquiry-quantity"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            className="w-full bg-white border border-stone-300 rounded-md px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#735B25] focus:border-transparent transition-all"
            placeholder="e.g. 50 MT"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-message"
            className="text-xs font-bold text-stone-700 uppercase tracking-wide"
          >
            Additional Specifications
          </label>
          <textarea
            id="enquiry-message"
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-white border border-stone-300 rounded-md px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#735B25] focus:border-transparent transition-all resize-none"
            placeholder="Any specific requirements regarding protein, moisture, packaging, or delivery location?"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full bg-[#0B251B] text-white font-bold text-sm px-6 py-3.5 rounded-md hover:bg-[#173B2C] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-[#735B25] transition-all duration-300 mt-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
        >
          {status === "submitting" ? (
            <span>Connecting to Trade Desk...</span>
          ) : status === "success" ? (
            <span>Enquiry Sent! Ready on WhatsApp</span>
          ) : (
            <span>Submit Sourcing Enquiry</span>
          )}
        </button>

        {email && (
          <p className="text-center text-xs text-stone-500 pt-1">
            Prefer email? Send trade specs to{" "}
            <a
              href={`mailto:${email}`}
              className="font-semibold text-[#0B251B] hover:text-[#735B25] underline"
            >
              {email}
            </a>
          </p>
        )}
      </form>
    </div>
  );
}

