import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import { getSiteSettingsAction } from "@/app/actions/sanity";

export const metadata = {
  title: "Page Not Found - 404 | Manav Canvassing",
  description: "The page you are looking for does not exist. Browse our cattle feed ingredients or contact our trade desk.",
  robots: {
    index: false,
    follow: true,
  },
};

export default async function NotFound() {
  const siteSettings = await getSiteSettingsAction();

  return (
    <div className="w-full font-sans antialiased bg-background min-h-screen flex flex-col justify-between">
      <Header siteSettings={siteSettings} />

      <main id="main-content" className="flex-grow flex items-center justify-center pt-28 pb-16 px-4">
        <div className="max-w-xl mx-auto text-center bg-white p-8 sm:p-12 rounded-2xl border border-stone-200/90 shadow-sm">
          <span className="material-symbols-outlined text-6xl text-[#735B25] mb-4 block" aria-hidden="true">
            travel_explore
          </span>
          <h1 className="text-[#0B251B] font-serif text-3xl sm:text-4xl font-bold mb-3">
            Page Not Found
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-8">
            The page you requested may have moved or no longer exists. Browse our cattle feed commodities or contact our sourcing desk directly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0B251B] hover:bg-[#173B2C] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-[#735B25]"
            >
              Return Home
            </Link>
            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-semibold px-6 py-3 rounded-md transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-[#735B25]"
            >
              View Products
            </Link>
          </div>
        </div>
      </main>

      <Footer siteSettings={siteSettings} />
      <WhatsAppFAB whatsappNumber={siteSettings.whatsappNumber} />
    </div>
  );
}

