import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import ProcessProductRotator from "@/components/ProcessProductRotator";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import {
  getSiteSettingsAction,
  getTeamMembersAction,
  getProductsAction,
  fetchSanityPageMetadata,
} from "@/app/actions/sanity";

export async function generateMetadata(): Promise<Metadata> {
  return fetchSanityPageMetadata("about");
}

const breadcrumbs = [
  { name: "Home", url: "https://manavcanvassers.com" },
  { name: "About Us", url: "https://manavcanvassers.com/about" },
];

const SHOWCASE_SLUGS = [
  "maize-fibre",
  "gn-doc",
  "rapeseed-doc",
  "wheat-bran",
  "pellet-feed",
  "cottonseed-doc",
  "soya-hulls",
  "soya-doc",
];

export default async function AboutPage() {
  const [siteSettings, teamMembers, allProductsList] = await Promise.all([
    getSiteSettingsAction(),
    getTeamMembersAction(),
    getProductsAction(),
  ]);

  const showcaseMap = new Map(allProductsList.map((p) => [p.slug, p]));
  const preferredShowcase = SHOWCASE_SLUGS.map((slug) => showcaseMap.get(slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const rotatingProducts =
    preferredShowcase.length > 0 ? preferredShowcase : allProductsList.slice(0, 8);

  return (
    <div className="w-full font-sans antialiased selection:bg-secondary-container selection:text-on-secondary-container bg-white">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <Header siteSettings={siteSettings} />
      <main id="main-content">
        {/* Page Hero */}
        <section className="relative w-full h-auto max-h-screen pt-22 pb-10 sm:pt-24 sm:pb-12 flex items-center justify-center overflow-hidden bg-[#002518]">
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/company/crop_field.jpg"
              alt="Manav Canvassing Agricultural Sourcing and Livestock Feed Supply"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-[#002518]/75 mix-blend-multiply pointer-events-none" />
          </div>
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <h1 className="text-white font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-3 drop-shadow-md">
              About Manav Canvassing
            </h1>
            <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-2xl mx-auto drop-shadow-sm font-medium">
              Established in 2017 &bull; Over 15 Years of Market Experience
            </p>
          </div>
        </section>

        {/* Who We Are */}
        <section className="w-full h-auto py-8 sm:py-10 bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 md:px-12 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-[0.14em] mb-2">
                  <span className="w-5 h-[2px] bg-[#735B25]" />
                  WHO WE ARE
                </div>
                <h2 className="text-[#0B251B] font-serif text-xl sm:text-2xl lg:text-3xl font-bold leading-snug mb-3">
                  Established in 2017 in APMC Vadodara with 15+ Years of Feed Market Experience
                </h2>
                <div className="space-y-2.5 text-stone-600 text-xs sm:text-sm leading-relaxed">
                  <p>
                    Founded in <strong className="text-[#0B251B]">2017</strong> at APMC Market, Hathi Khana, Vadodara, <strong className="text-[#0B251B]">Manav Canvassing</strong> builds on <strong className="text-[#0B251B]">over 15 years of day-to-day trading experience</strong> in grain commodities and animal nutrition. We work as direct brokers connecting verified maize and rice processors, ethanol plants, oilseed crushers, and flour mills across India with feed manufacturers, dairy farms, and traders who need steady raw-material supply.
                  </p>
                  <p>
                    Under <strong className="text-[#0B251B]">Live Stock Feed Solutions</strong>, we broker 21 specialized feed commodities including Maize DDGS, Corn Gluten, Enrich Fibre (CSL), Rice DDGS, De-Oiled Rice Bran, Rice Oil Polish, Groundnut DOC, Rapeseed DOC, Cottonseed DOC, Wheat Bran, Soya Hulls, Soya DOC, and Compound Pellet Feed for dairy cattle, buffaloes, poultry, swine, goats, sheep, and horses.
                  </p>
                  <p>
                    Before closing any deal, we check each lot against practical buyer benchmarks such as crude protein, oil content, moisture limits, and dispatch schedules so your plant gets the grade it ordered.
                  </p>
                </div>

                {/* Key Milestones Bar */}
                <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-stone-200/80">
                  <div className="bg-stone-50 rounded-lg px-3 py-2.5 border border-stone-200/70">
                    <div className="text-base sm:text-lg font-serif font-bold text-[#0B251B]">Est. 2017</div>
                    <div className="text-[11px] text-stone-500 font-medium">APMC Vadodara Desk</div>
                  </div>
                  <div className="bg-stone-50 rounded-lg px-3 py-2.5 border border-stone-200/70">
                    <div className="text-base sm:text-lg font-serif font-bold text-[#0B251B]">15+ Years</div>
                    <div className="text-[11px] text-stone-500 font-medium">Market Experience</div>
                  </div>
                  <div className="bg-stone-50 rounded-lg px-3 py-2.5 border border-stone-200/70">
                    <div className="text-base sm:text-lg font-serif font-bold text-[#0B251B]">21+ Feeds</div>
                    <div className="text-[11px] text-stone-500 font-medium">Multi-Livestock Range</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div
                  className="absolute -top-2 -left-2 w-20 h-20 opacity-20 pointer-events-none z-0"
                  style={{
                    backgroundImage: "radial-gradient(#735B25 2px, transparent 2px)",
                    backgroundSize: "12px 12px",
                  }}
                />
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-lg border border-stone-200/80 aspect-[4/3] max-h-[300px] w-full mb-3">
                  <Image
                    src="/assets/aboutHomepage/img1.jpg"
                    alt="Manav Canvassing Operations and APMC Vadodara Market Facility"
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative z-10 bg-[#F8F9FA] border-l-4 border-[#735B25] p-3 rounded-r-lg shadow-xs">
                  <p className="text-[#0B251B] text-xs font-medium italic leading-relaxed">
                    &ldquo;Match the right feed commodity to the right buyer with clear daily pricing, verified lab specs, and reliable mill-gate delivery.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission & Our Vision */}
        <section className="w-full h-auto lg:max-h-screen py-8 sm:py-10 bg-[#FAFAF9] border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 md:px-12 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-[0.14em] mb-1">
                  <span className="w-5 h-[2px] bg-[#735B25]" />
                  OUR PURPOSE &amp; DIRECTION
                </div>
                <h2 className="text-[#0B251B] font-serif text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
                  Our Mission &amp; Vision
                </h2>
              </div>
              <p className="text-stone-600 text-xs sm:text-sm md:text-right md:whitespace-nowrap">
                How we handle daily trading, rate discovery, and dispatch coordination.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Our Mission */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/90 border-t-[3px] border-t-[#735B25] shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col">
                <div className="flex items-center justify-between gap-3 pb-3 mb-3.5 border-b border-stone-100">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#735B25] mb-0.5">
                      Purpose
                    </span>
                    <h3 className="text-[#0B251B] font-serif text-lg sm:text-xl font-bold leading-tight">
                      Our Mission
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#0B251B]/5 border border-[#0B251B]/10 text-[#0B251B] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                      track_changes
                    </span>
                  </div>
                </div>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                  To make bulk livestock feed buying straightforward by connecting vetted distillers, solvent plants, and grain millers with dairy farms, feed mills, and traders on honest rates, checked lab specs, and timely dispatches.
                </p>
              </div>

              {/* Our Vision */}
              <div className="bg-[#0B251B] text-white rounded-2xl p-5 sm:p-6 border border-[#173B2C] border-t-[3px] border-t-[#C8A96B] shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col">
                <div className="flex items-center justify-between gap-3 pb-3 mb-3.5 border-b border-white/10">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#C8A96B] mb-0.5">
                      Direction
                    </span>
                    <h3 className="text-white font-serif text-lg sm:text-xl font-bold leading-tight">
                      Our Vision
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                      visibility
                    </span>
                  </div>
                </div>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                  To be India&apos;s most dependable agricultural feed canvassing desk, supporting better herd health, steady dairy margins, and long-standing trust across every link of the feed supply chain.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="w-full h-auto lg:max-h-screen py-8 sm:py-10 bg-surface-container-low border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 md:px-12 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-[0.14em] mb-1">
                  <span className="w-5 h-[2px] bg-[#735B25]" />
                  OUR EXPERTISE
                </div>
                <h2 className="text-[#0B251B] font-serif text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
                  What We Do
                </h2>
              </div>
              <p className="text-stone-600 text-xs sm:text-sm md:text-right md:whitespace-nowrap">
                Direct feed brokerage, daily rate updates, and dispatch coordination.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  icon: "handshake",
                  title: "Livestock Feed Brokerage",
                  desc: "Connecting bulk buyers directly with verified processors across Gujarat and India at clear daily mandi rates.",
                },
                {
                  icon: "inventory_2",
                  title: "21 Feed Ingredients",
                  desc: "Year-round supply across maize co-products, rice extractions, oilseed DOCs, cakes, bran, and compound pellets.",
                },
                {
                  icon: "verified",
                  title: "Quality & Spec Matching",
                  desc: "Checking moisture, crude protein, oil, and fibre readings against each feed formulation requirement before dispatch.",
                },
                {
                  icon: "warehouse",
                  title: "Bulk Spot & Forward Contracts",
                  desc: "Handling single-truck spot deals as well as recurring monthly plant allocations for feed mills and dairy cooperatives.",
                },
                {
                  icon: "local_shipping",
                  title: "Mill-Gate Dispatch Coordination",
                  desc: "Coordinating truck and rail loading directly from origin mills so raw material stock stays on schedule.",
                },
                {
                  icon: "diversity_3",
                  title: "Long-Term Trade Partnerships",
                  desc: "Straightforward canvassing, clear payment terms, and reliable buyer-supplier coordination since 2017.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group bg-white p-5 rounded-xl shadow-xs border border-stone-200/90 hover:shadow-md hover:border-[#C8A96B]/70 transition-all hover:-translate-y-0.5 duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 pb-2.5 mb-3 border-b border-stone-100">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[11px] font-bold tracking-wider text-[#735B25]/80 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-[#0B251B] font-serif font-bold text-[15px] sm:text-base leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-[#0B251B]/5 border border-[#0B251B]/10 text-[#0B251B] group-hover:bg-[#0B251B] group-hover:text-[#C8A96B] group-hover:border-[#0B251B] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <span
                        className="material-symbols-outlined text-[17px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                    </div>
                  </div>
                  <p className="text-stone-600 text-xs sm:text-[13px] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How We Work / Process with Rotating Product Visuals */}
        <section className="w-full h-auto lg:max-h-screen py-8 sm:py-10 bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 md:px-12 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-5">
                <ProcessProductRotator products={rotatingProducts} />
              </div>

              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-[0.14em] mb-1.5">
                  <span className="w-5 h-[2px] bg-[#735B25]" />
                  PROCESS
                </div>
                <h2 className="text-[#0B251B] font-serif text-xl sm:text-2xl lg:text-3xl font-bold leading-tight mb-4">
                  Simple. Reliable. Connected.
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    {
                      step: "01",
                      title: "Share Your Requirement",
                      desc: "Tell us your target ingredient, lab specs, packing format, and tonnage needed.",
                    },
                    {
                      step: "02",
                      title: "Source & Compare Rates",
                      desc: "We check our 15+ year supplier network across India to bring live mill-gate quotes.",
                    },
                    {
                      step: "03",
                      title: "Coordinate Dispatch",
                      desc: "We follow through on sample approvals, loading schedules, and truck tracking.",
                    },
                    {
                      step: "04",
                      title: "Repeat Supply",
                      desc: "Scheduled rate updates and steady restocking so dairies and feed mills do not run short.",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-3 items-start bg-stone-50/70 p-3.5 rounded-xl border border-stone-200/80"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center font-bold text-xs shadow-xs">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="text-[#0B251B] font-bold text-sm mb-0.5">
                          {item.title}
                        </h3>
                        <p className="text-stone-600 text-xs leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership & Trade Desk Team */}
        {teamMembers && teamMembers.length > 0 && (
          <section className="w-full h-auto lg:max-h-screen py-8 sm:py-10 bg-gradient-to-b from-stone-50 via-white to-stone-50 border-b border-stone-200">
            <div className="max-w-6xl mx-auto px-4 md:px-8 w-full">
              <div className="text-center max-w-2xl mx-auto mb-5">
                <div className="inline-flex items-center gap-2 text-[#735B25] text-[11px] font-bold uppercase tracking-[0.14em] mb-1">
                  <span className="w-4 h-[2px] bg-[#735B25]" />
                  LEADERSHIP &amp; TRADE DESK
                  <span className="w-4 h-[2px] bg-[#735B25]" />
                </div>
                <h2 className="text-[#0B251B] font-serif text-xl sm:text-2xl lg:text-3xl font-bold leading-tight mb-1">
                  Meet Our Team
                </h2>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                  Over 15 years of combined market experience across APMC grain brokerage, quality checks, and pan-India dispatch coordination.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {teamMembers.map((member) => (
                  <div
                    key={member._id}
                    className="group relative h-[340px] sm:h-[360px] bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  >
                    {/* 58% Height Image Container */}
                    <div className="relative h-[58%] w-full bg-stone-100 overflow-hidden shrink-0">
                      {member.imageUrl ? (
                        <Image
                          src={member.imageUrl}
                          alt={`${member.name} - ${member.role} at Manav Canvassing`}
                          fill
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-emerald-900/10 text-[#0B251B] font-serif text-3xl font-bold">
                          {member.name.charAt(0)}
                        </div>
                      )}
                    </div>

                    {/* 42% Height Text Box */}
                    <div className="absolute inset-x-0 bottom-0 h-[42%] group-hover:h-full bg-white z-20 transition-all duration-500 ease-in-out p-3.5 sm:p-4 flex flex-col justify-between overflow-hidden shadow-[-4px_0_12px_rgba(0,0,0,0.06)] border-t border-stone-100 group-hover:border-t-0">
                      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar">
                        <div className="flex items-start justify-between gap-1 mb-0.5">
                          <h3 className="text-[#0B251B] font-bold text-sm sm:text-base leading-snug group-hover:text-[#735B25] transition-colors">
                            {member.name}
                          </h3>
                          <span className="material-symbols-outlined text-xs text-stone-400 group-hover:rotate-180 transition-transform duration-300 shrink-0 mt-0.5" aria-hidden="true">
                            keyboard_arrow_up
                          </span>
                        </div>

                        <p className="text-[#735B25] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider mb-1.5 leading-tight shrink-0">
                          {member.role}
                        </p>

                        {member.bio && (
                          <p className="text-stone-600 text-[11px] sm:text-xs leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                            {member.bio}
                          </p>
                        )}

                        {member.specialties && member.specialties.length > 0 && (
                          <div className="hidden group-hover:flex flex-wrap gap-1 mt-3 pt-2.5 border-t border-stone-100 transition-opacity duration-300">
                            {member.specialties.map((tag, idx) => (
                              <span
                                key={idx}
                                className="inline-block px-1.5 py-0.5 bg-stone-100 text-stone-600 text-[10px] font-medium rounded"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {(member.phone || member.email) && (
                        <div className="hidden group-hover:flex pt-3 mt-2 border-t border-stone-200 items-center gap-2 shrink-0 animate-in fade-in duration-300">
                          {member.phone && (
                            <a
                              href={`tel:${member.phone.replace(/\s+/g, "")}`}
                              className="flex-1 py-1.5 px-2.5 bg-[#0B251B] hover:bg-[#002518] text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                              title={`Call ${member.name}`}
                              aria-label={`Call ${member.name} at ${member.phone}`}
                            >
                              <span className="material-symbols-outlined text-xs" aria-hidden="true">call</span>
                              <span>Call</span>
                            </a>
                          )}
                          {member.email && (
                            <a
                              href={`mailto:${member.email}`}
                              className="flex-1 py-1.5 px-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 border border-stone-200 transition-colors"
                              title={`Email ${member.name}`}
                              aria-label={`Email ${member.name} at ${member.email}`}
                            >
                              <span className="material-symbols-outlined text-xs text-[#0B251B]" aria-hidden="true">mail</span>
                              <span>Email</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Quality Section */}
        <section className="w-full h-auto max-h-screen flex flex-col justify-center items-center py-8 sm:py-10 bg-[#002518] text-white text-center">
          <div className="max-w-4xl mx-auto px-4 md:px-12 w-full">
            <span className="material-symbols-outlined text-3xl text-secondary-fixed mb-2.5 block" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
              workspace_premium
            </span>
            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold leading-tight mb-2.5 text-white drop-shadow-sm">
              Quality Feed. Healthy Livestock. Better Tomorrow.
            </h2>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-2 max-w-2xl mx-auto">
              Quality feed is the foundation of healthy livestock and profitable dairy and livestock farms. At Manav Canvassing, better sourcing starts with checked ingredients, honest trading relationships, and clear specifications.
            </p>
            <p className="text-secondary-fixed font-medium text-xs sm:text-sm max-w-2xl mx-auto">
              Our focus remains consistent quality, dependable dispatch, and lasting value on every order.
            </p>
          </div>
        </section>
      </main>
      <Footer siteSettings={siteSettings} />
      <WhatsAppFAB whatsappNumber={siteSettings.whatsappNumber} />
    </div>
  );
}
