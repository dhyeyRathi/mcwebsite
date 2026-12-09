import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import TestimonialsSection from "@/components/TestimonialsSection";
import Image from "next/image";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import {
  getTestimonialsAction,
  getSiteSettingsAction,
  fetchSanityPageMetadata,
} from "@/app/actions/sanity";

export async function generateMetadata(): Promise<Metadata> {
  return fetchSanityPageMetadata("customers");
}

const breadcrumbs = [
  { name: "Home", url: "https://manavcanvassers.com" },
  { name: "Who We Serve", url: "https://manavcanvassers.com/customers" },
];

export default async function CustomersPage() {
  const [testimonials, siteSettings] = await Promise.all([
    getTestimonialsAction(),
    getSiteSettingsAction(),
  ]);

  return (
    <div className="w-full font-sans antialiased selection:bg-secondary-container selection:text-on-secondary-container bg-white">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <Header siteSettings={siteSettings} />
      <main id="main-content">
        {/* Page Hero */}
        <section className="relative w-full h-auto max-h-screen pt-24 pb-12 sm:pt-28 sm:pb-16 flex items-center justify-center overflow-hidden bg-[#002518]">
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/hero/hero2.jpg"
              alt="Dairy Farms and Livestock Feed Operations Supply Chain"
              fill
              className="object-cover object-center opacity-40"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002518] to-transparent pointer-events-none" />
          </div>
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <h1 className="text-white font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
              Who We Serve Across India
            </h1>
            <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-2xl mx-auto drop-shadow-sm font-medium">
              Connecting Dairy Farms, Feed Mills, and Agro Traders With Quality Commodities
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="h-auto max-h-screen py-12 sm:py-14 bg-white border-b border-stone-200">
          <div className="max-w-4xl mx-auto px-4 md:px-12 w-full text-center">
            <div className="inline-flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-[0.14em] mb-4">
              <span className="w-5 h-[2px] bg-[#735B25]" />
              OUR NETWORK
              <span className="w-5 h-[2px] bg-[#735B25]" />
            </div>
            <h2 className="text-[#0B251B] font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-6">
              Strong Market Connections
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              The livestock feed trade depends on reliable links between millers, suppliers, traders, distributors, and farms. Manav Canvassing connects buyers and sellers across regions so every business can find dependable supply and fair daily rates.
            </p>
          </div>
        </section>

        {/* Customer Segments */}
        <section className="h-auto lg:max-h-screen py-10 sm:py-12 bg-surface-container-low border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 md:px-12 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {[
                { icon: "agriculture", title: "Dairy Businesses", desc: "Helping dairies source protein-rich cattle feed ingredients with steady quality and reliable supply." },
                { icon: "factory", title: "Feed Manufacturers", desc: "Supplying bulk raw materials, DDGS, and oilseed DOCs to compound feed mills with clear lab specs." },
                { icon: "handshake", title: "Feed Traders", desc: "Helping mandi and regional traders source active buying and selling lots across major producing hubs." },
                { icon: "local_shipping", title: "Distributors & Wholesalers", desc: "Handling bulk volumes with timely truck and rail dispatch from mills for smooth distribution." },
                { icon: "pets", title: "Livestock Businesses", desc: "Helping cattle, buffalo, poultry, pig, goat, and sheep farms source ingredients suited to their feed rations." },
                { icon: "store", title: "Commercial Buyers", desc: "Assisting large buyers with advance bookings, steady pricing, and regular bulk procurement." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-stone-200 hover:shadow-md transition-all hover:-translate-y-1 duration-300 group">
                  <div className="w-12 h-12 bg-primary-container text-on-primary-container rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="text-[#0B251B] font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials from Sanity */}
        <TestimonialsSection items={testimonials} />

      </main>
      <Footer siteSettings={siteSettings} />
      <WhatsAppFAB whatsappNumber={siteSettings.whatsappNumber} />
    </div>
  );
}
