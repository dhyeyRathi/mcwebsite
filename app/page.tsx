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
      "Manav Canvassing is a Vadodara-based livestock feed broker connecting buyers and mills across India's agricultural feed market.",
  },
  {
    question: "What cattle feed products do you deal in?",
    answer:
      "We deal in 21 cattle and livestock feed ingredients including Maize DDGS, Maize DOC, Maize Fibre, Enrich Fibre (CSL), Maize Chuni, Corn Grit, Maize Oil Cake, Rice DDGS, Rice Oil Polish, De-Oiled Rice Bran, Rice Broken, Wheat Bran, GN DOC, Rapeseed DOC, Pellet Feed, Cottonseed DOC, Soya Hulls, and Soya DOC.",
  },
  {
    question: "Do you manufacture your own cattle feed?",
    answer:
      "We work as a cattle and livestock feed broker and sourcing partner, connecting buyers directly with verified mills, distillers, and extraction plants across India.",
  },
  {
    question: "Who can partner with or buy from Manav Canvassing?",
    answer:
      "Dairy farms, livestock operators, cattle feed factories, traders, distributors, wholesalers, and bulk commercial buyers can reach out for sourcing quotes.",
  },
  {
    question: "Do you handle bulk and commercial feed requirements?",
    answer:
      "Yes, we book bulk truckloads and monthly plant supplies with direct mill-gate loading across India.",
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
