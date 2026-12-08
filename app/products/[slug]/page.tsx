import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getProductBySlugAction,
  getProductsAction,
  getSiteSettingsAction,
  fetchSanityProductMetadata,
} from "@/app/actions/sanity";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import JsonLd, { getProductSchema, getBreadcrumbSchema } from "@/components/JsonLd";
import { resolveProductImageSrc } from "@/data/products";

type Props = {
  params: Promise<{ slug: string }>;
};

// ─── Static Params ───────────────────────────────────────────
export async function generateStaticParams() {
  const products = await getProductsAction();
  return products.map((p) => ({ slug: p.slug }));
}

// ─── Metadata ────────────────────────────────────────────────
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return fetchSanityProductMetadata(slug);
}

// ─── Page Component ──────────────────────────────────────────
export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const [product, siteSettings, allProductsList] = await Promise.all([
    getProductBySlugAction(slug),
    getSiteSettingsAction(),
    getProductsAction(),
  ]);

  if (!product) {
    notFound();
  }

  const whatsappNumber = siteSettings.whatsappNumber.replace(/\D/g, "") || "919642174768";

  const whatsappMessage = encodeURIComponent(
    `Hi, I am interested in sourcing ${product.title} from Manav Canvassing. Please share current rates, availability, and dispatch options.`
  );

  const breadcrumbs = [
    { name: "Home", url: "https://manavcanvassers.com" },
    { name: "Products", url: "https://manavcanvassers.com/products" },
    { name: product.title, url: `https://manavcanvassers.com/products/${product.slug}` },
  ];

  const productSchema = getProductSchema({
    title: product.title,
    slug: product.slug,
    description: product.description,
    category: product.category,
    image: product.imageUrl,
    specifications: product.specifications,
  });

  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);

  const imageSrc = resolveProductImageSrc(product.imageUrl, product.slug);

  // Filter related products (same category or featured, excluding current)
  const relatedProducts = allProductsList
    .filter((p) => p.slug !== product.slug && (p.category === product.category || p.featured))
    .slice(0, 4);

  return (
    <div className="w-full font-sans antialiased selection:bg-secondary-container selection:text-on-secondary-container bg-background min-h-screen flex flex-col">
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema} />

      <Header siteSettings={siteSettings} />

      <main id="main-content" className="flex-grow pt-20 sm:pt-24 pb-16">
        {/* ─── Breadcrumb Navigation ─────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 md:px-8 mb-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-stone-500">
            <Link href="/" className="hover:text-[#0B251B] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className="hover:text-[#0B251B] transition-colors">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0B251B] font-medium">{product.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-stone-900 font-semibold" aria-current="page">
              {product.title}
            </span>
          </nav>
        </div>

        {/* ─── Main Hero & Overview Section ──────────────────────── */}
        <section className="max-w-6xl mx-auto px-4 md:px-8 mb-12">
          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">

            {/* Left: Product Image */}
            <div className="lg:col-span-5 relative bg-gradient-to-b from-stone-50 to-stone-100 min-h-[380px] lg:min-h-[520px] flex items-center justify-center p-6">
              <div className="relative w-full h-full min-h-[350px]">
                <Image
                  src={imageSrc}
                  alt={product.alt || `${product.title} - Livestock & Cattle Feed Ingredient`}
                  fill
                  priority
                  className="object-contain p-2"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                <span className="bg-[#0B251B]/95 text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded backdrop-blur-sm shadow-sm">
                  {product.category}
                </span>
                {product.featured && (
                  <span className="bg-[#C8A96B] text-[#121E19] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded shadow-sm">
                    Featured Commodity
                  </span>
                )}
              </div>
            </div>

            {/* Right: Overview & Primary CTAs */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-[0.14em] mb-2">
                  <span className="w-5 h-[2px] bg-[#735B25]" />
                  MANAV CANVASSING • SOURCING & BROKERAGE
                </div>

                <h1 className="text-[#0B251B] font-serif text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
                  {product.title}
                </h1>

                {product.shortDescription && (
                  <p className="text-[#1B4D3E] font-medium text-sm sm:text-base leading-relaxed mb-4 bg-emerald-50/60 p-3.5 rounded-lg border border-emerald-100">
                    {product.shortDescription}
                  </p>
                )}

                <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Tags */}
                {product.tags && product.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-stone-100 text-stone-700 text-xs font-medium px-3 py-1 rounded-full border border-stone-200/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Quick Snapshot Specs Preview */}
                {product.specifications && product.specifications.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6">
                    {product.specifications.slice(0, 3).map((spec, i) => (
                      <div
                        key={spec.key || i}
                        className="bg-stone-50 rounded-lg p-2.5 border border-stone-200/70"
                      >
                        <div className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
                          {spec.key}
                        </div>
                        <div className="text-sm font-bold text-[#0B251B] mt-0.5">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Inquiry & CTAs */}
              <div className="pt-6 border-t border-stone-100">
                <p className="text-xs text-stone-500 mb-3 font-medium">
                  Connect with our APMC Vadodara desk for live mandi prices, bag specifications, and dispatch logistics:
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white font-bold text-sm px-6 py-3.5 rounded-lg transition-colors shadow-sm"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492l4.574-1.463A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-2.25 0-4.336-.661-6.094-1.797l-.437-.262-2.715.868.869-2.715-.262-.437A9.697 9.697 0 012.25 12c0-5.376 4.374-9.75 9.75-9.75S21.75 6.624 21.75 12s-4.374 9.75-9.75 9.75z" />
                    </svg>
                    Enquire on WhatsApp
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-[#0B251B] hover:bg-[#173B2C] text-white font-bold text-sm px-6 py-3.5 rounded-lg transition-colors shadow-sm"
                  >
                    <span
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    Contact Sourcing Desk
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ─── Nutritional Specifications Table (3-Column) ───────── */}
        {product.specifications && product.specifications.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 md:px-8 mb-12">
            <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-wider mb-2">
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  lab_research
                </span>
                LAB TESTED QUALITY PARAMETERS
              </div>
              <h2 className="text-[#0B251B] font-serif text-2xl font-bold mb-4">
                The Nutritional Specifications of {product.title}
              </h2>
              <p className="text-stone-600 text-sm mb-6 leading-relaxed">
                Standard quality parameters brokered by Manav Canvassing. Custom laboratory specifications, protein guarantees, and moisture limits are available upon request for specific feed formulations.
              </p>

              <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] text-stone-400 mb-2 font-medium">
                <span>Swipe table</span>
                <span className="material-symbols-outlined text-xs" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
              <div className="border border-stone-200 rounded-xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead>
                      <tr className="bg-[#0B251B] text-white text-xs uppercase tracking-wider">
                        <th className="py-3.5 px-5 font-semibold w-1/4">Parameter</th>
                        <th className="py-3.5 px-5 font-semibold w-1/4">Value</th>
                        <th className="py-3.5 px-5 font-semibold w-1/2">Why It Matters in Feed Formulation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {product.specifications.map((spec, i) => (
                        <tr
                          key={spec.key || i}
                          className={i % 2 === 0 ? "bg-stone-50/60" : "bg-white"}
                        >
                          <td className="py-3.5 px-5 font-semibold text-stone-900">
                            {spec.key}
                          </td>
                          <td className="py-3.5 px-5 font-bold text-[#1B4D3E]">
                            {spec.value}
                          </td>
                          <td className="py-3.5 px-5 text-stone-600 text-xs sm:text-sm">
                            {spec.note || "Quality controlled to meet feed-grade standards"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ─── Key Benefits Grid ─────────────────────────────────── */}
        {product.benefits && product.benefits.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 md:px-8 mb-12">
            <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-wider mb-2">
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  verified
                </span>
                ADVANTAGES FOR FEED MILLERS & FARMERS
              </div>
              <h2 className="text-[#0B251B] font-serif text-2xl font-bold mb-6">
                Why Choose Our {product.title}?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.benefits.map((benefit, i) => (
                  <div
                    key={benefit.title || i}
                    className="p-5 rounded-xl border border-stone-200/80 bg-stone-50/50 hover:bg-emerald-50/30 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#0B251B] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <span
                          className="material-symbols-outlined text-base"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          check
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-stone-900 text-sm sm:text-base mb-1">
                          {benefit.title}
                        </h3>
                        <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ─── Comparison Table (vs Traditional Sources) ─────────── */}
        {product.comparisonTable && product.comparisonTable.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 md:px-8 mb-12">
            <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-wider mb-2">
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  compare_arrows
                </span>
                BENCHMARK COMPARISON
              </div>
              <h2 className="text-[#0B251B] font-serif text-2xl font-bold mb-4">
                Comparing {product.title} With Traditional Sources
              </h2>
              <p className="text-stone-600 text-sm mb-6 leading-relaxed">
                See how {product.title} delivers superior cost-efficiency, absorption, and overall herd performance compared to traditional feedstuffs.
              </p>

              <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] text-stone-400 mb-2 font-medium">
                <span>Swipe table</span>
                <span className="material-symbols-outlined text-xs" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
              <div className="border border-stone-200 rounded-xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead>
                      <tr className="bg-stone-100 text-stone-900 text-xs uppercase tracking-wider border-b border-stone-200">
                        <th className="py-3.5 px-5 font-bold w-1/4">Point of Difference</th>
                        <th className="py-3.5 px-5 font-bold text-[#0B251B] bg-emerald-50/70 w-3/8">
                          {product.title} (Manav Canvassing)
                        </th>
                        <th className="py-3.5 px-5 font-bold text-stone-600 w-3/8">
                          Traditional Alternative Sources
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {product.comparisonTable.map((row, i) => (
                        <tr
                          key={row.parameter || i}
                          className={i % 2 === 0 ? "bg-white" : "bg-stone-50/40"}
                        >
                          <td className="py-3.5 px-5 font-semibold text-stone-900 align-top">
                            {row.parameter}
                          </td>
                          <td className="py-3.5 px-5 font-medium text-[#1B4D3E] bg-emerald-50/30 text-xs sm:text-sm leading-relaxed align-top">
                            {row.thisProduct}
                          </td>
                          <td className="py-3.5 px-5 text-stone-600 text-xs sm:text-sm leading-relaxed align-top">
                            {row.traditional}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ─── Applications & Packaging Grid ─────────────────────── */}
        <section className="max-w-6xl mx-auto px-4 md:px-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Applications */}
            <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 sm:p-8">
              <h3 className="text-[#0B251B] font-serif text-xl font-bold mb-4 flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-lg text-[#735B25]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  pets
                </span>
                Applications & Feed Segments
              </h3>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-4">
                Widely incorporated across diverse livestock, poultry, and aquaculture nutrition programs:
              </p>
              {product.applications && product.applications.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="bg-emerald-50 text-[#1B4D3E] border border-emerald-200 font-semibold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1B4D3E]" />
                      {app}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-stone-500 text-xs">Dairy cattle, commercial feed mills, poultry, and livestock.</p>
              )}
            </div>

            {/* Packaging & Handling */}
            <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 sm:p-8">
              <h3 className="text-[#0B251B] font-serif text-xl font-bold mb-4 flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-lg text-[#735B25]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  inventory_2
                </span>
                Packaging & Storage Specifications
              </h3>
              <dl className="space-y-3 text-xs sm:text-sm">
                {product.appearance && (
                  <div>
                    <dt className="text-stone-500 font-medium">Appearance & Form:</dt>
                    <dd className="text-stone-900 font-semibold">{product.appearance}</dd>
                  </div>
                )}
                {product.packaging && (
                  <div>
                    <dt className="text-stone-500 font-medium">Available Packaging:</dt>
                    <dd className="text-stone-900 font-semibold">{product.packaging}</dd>
                  </div>
                )}
                {product.shelfLife && (
                  <div>
                    <dt className="text-stone-500 font-medium">Shelf Life:</dt>
                    <dd className="text-stone-900 font-semibold">{product.shelfLife}</dd>
                  </div>
                )}
                {product.storageInstructions && (
                  <div>
                    <dt className="text-stone-500 font-medium">Storage Instructions:</dt>
                    <dd className="text-stone-600">{product.storageInstructions}</dd>
                  </div>
                )}
              </dl>
            </div>

          </div>
        </section>

        {/* ─── Related Products ──────────────────────────────────── */}
        {relatedProducts.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 md:px-8 mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#735B25] font-bold">
                  EXPLORE THE CATALOG
                </span>
                <h2 className="text-[#0B251B] font-serif text-xl sm:text-2xl font-bold mt-1">
                  Complementary Feed Commodities
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-[#0B251B] hover:text-[#173B2C] flex items-center gap-1"
              >
                View All
                <span className="material-symbols-outlined text-sm font-bold" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((rel) => {
                const relImg = resolveProductImageSrc(rel.imageUrl, rel.slug);

                return (
                  <Link
                    key={rel.slug}
                    href={`/products/${rel.slug}`}
                    className="group bg-white rounded-xl border border-stone-200/90 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col"
                  >
                    <div className="relative h-44 bg-stone-50 overflow-hidden">
                      <Image
                        src={relImg}
                        alt={rel.alt || rel.title}
                        fill
                        className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#735B25] mb-1">
                        {rel.category}
                      </span>
                      <h3 className="font-serif font-bold text-stone-900 group-hover:text-[#0B251B] transition-colors mb-1.5 text-sm">
                        {rel.title}
                      </h3>
                      <p className="text-stone-500 text-xs line-clamp-2 leading-relaxed mb-3">
                        {rel.shortDescription || rel.description}
                      </p>
                      <span className="mt-auto text-xs font-bold text-[#1B4D3E] flex items-center gap-1 group-hover:gap-2 transition-all">
                        View Specifications
                        <span className="material-symbols-outlined text-xs font-bold" aria-hidden="true">
                          arrow_forward
                        </span>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* ─── Bottom CTA Banner ─────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="bg-[#0B251B] text-white rounded-2xl p-8 sm:p-10 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-widest text-[#C8A96B] font-bold mb-2 block">
                COMMODITY CONTRACTS & DISPATCH
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-3">
                Need Live Quotes For {product.title}?
              </h2>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed mb-6">
                Our brokerage desk in APMC Market, Vadodara provides daily spot rates, mill-gate dispatches, and multi-point truck freight scheduling across India.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white font-bold text-sm px-6 py-3.5 rounded-lg transition-colors shadow-sm"
                >
                  Instant Quote on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-100 text-[#0B251B] font-bold text-sm px-6 py-3.5 rounded-lg transition-colors shadow-sm"
                >
                  Contact Trade Desk
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer siteSettings={siteSettings} />
      <WhatsAppFAB whatsappNumber={siteSettings.whatsappNumber} />
    </div>
  );
}
