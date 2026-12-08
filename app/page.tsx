import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CompanySection from "@/components/CompanySection";
import ProductsSection from "@/components/ProductsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import JsonLd, { getFAQSchema } from "@/components/JsonLd";
import { getAllFrontendDataAction, fetchSanityPageMetadata } from "@/app/actions/sanity";

export async function generateMetadata(): Promise<Metadata> {
  return fetchSanityPageMetadata("home");
}

const homeFaqs = [
  {
    question: "What does Manav Canvassing do?",
    answer:
      "Manav Canvassing is a Vadodara-based livestock-feed broker and sourcing partner connecting buyers and suppliers across the agricultural feed market throughout India.",
  },
  {
    question: "What cattle feed products do you deal in?",
    answer:
      "We deal in a wide range of cattle-feed ingredients and agricultural commodities including Maize DDGS, Maize DOC, Maize Fibre, Enrich Fibre (CSL), Maize Chuni, Corn Grit, Maize Oil Cake, Rice DDGS, Rice Oil Polish, De-Oiled Rice Bran, Rice Broken, Wheat Bran, GN DOC, Rapeseed DOC, Pellet Feed, Cottonseed DOC, Soya Hulls, and Soya DOC.",
  },
  {
    question: "Do you manufacture your own cattle feed?",
    answer:
      "Manav Canvassing operates primarily as a specialized livestock-feed broker and sourcing intermediary. We connect commercial buyers with verified producers, millers, and processing plants across India.",
  },
  {
    question: "Who can partner with or buy from Manav Canvassing?",
    answer:
      "Dairy businesses, commercial livestock farms, cattle-feed manufacturing mills, traders, distributors, wholesalers, and institutional buyers can contact us for their bulk sourcing requirements.",
  },
  {
    question: "Do you handle bulk and commercial feed requirements?",
    answer:
      "Yes, we specialize in B2B bulk commodity contracts with coordinated mill-gate dispatch and multi-point truck or rail freight logistics.",
  },
  {
    question: "Where is Manav Canvassing located?",
    answer:
      "Our central trade desk is located at F-02, Dalal Bhavan, APMC Market, Hathi Khana, Vadodara – 390006, Gujarat, India.",
  },
];

export default async function Home() {
  const { products, testimonials, siteSettings } = await getAllFrontendDataAction();

  return (
    <div className="w-full font-sans antialiased selection:bg-secondary-container selection:text-on-secondary-container">
      <JsonLd data={getFAQSchema(homeFaqs)} />
      <Header siteSettings={siteSettings} />
      <main id="main-content">
        <Hero />
        <CompanySection />
        <ProductsSection limit={3} showViewAll products={products} />
        <TestimonialsSection items={testimonials} />
        <Footer siteSettings={siteSettings} />
      </main>
      <WhatsAppFAB whatsappNumber={siteSettings.whatsappNumber} />
    </div>
  );
}
