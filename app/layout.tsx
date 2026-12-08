import type { Metadata } from "next";
import { Manrope, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

import JsonLd, {
  getOrganizationSchema,
  getLocalBusinessSchema,
  getWebsiteSchema,
} from "@/components/JsonLd";

import { fetchSanityPageMetadata, getSiteSettingsAction } from "@/app/actions/sanity";
import InquirySidePopup from "@/components/InquirySidePopup";

export async function generateMetadata(): Promise<Metadata> {
  const [homeMeta, siteSettings] = await Promise.all([
    fetchSanityPageMetadata("home"),
    getSiteSettingsAction(),
  ]);
  const company = siteSettings.companyName || "Manav Canvassing";

  return {
    ...homeMeta,
    metadataBase: new URL("https://manavcanvassers.com"),
    title: {
      default: (homeMeta.title as string) || company,
      template: `%s | ${company}`,
    },
    authors: [{ name: company }],
    creator: company,
    icons: {
      icon: "/assets/logo/favicon-square.png",
      shortcut: "/assets/logo/favicon-square.png",
      apple: "/assets/logo/favicon-square.png",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteSettings = await getSiteSettingsAction();
  const orgSchema = getOrganizationSchema(siteSettings);
  const localBizSchema = getLocalBusinessSchema(siteSettings);
  const websiteSchema = getWebsiteSchema();

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${sourceSerif.variable} scroll-smooth antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/assets/logo/favicon-square.png" type="image/png" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <JsonLd data={orgSchema} />
        <JsonLd data={localBizSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-on-background antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#0B251B] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:shadow-lg focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        {children}
        <InquirySidePopup siteSettings={siteSettings} />
      </body>
    </html>
  );
}
