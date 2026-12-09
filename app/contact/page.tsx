import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import Image from "next/image";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import ContactEnquiryForm from "@/components/ContactEnquiryForm";
import {
  getSiteSettingsAction,
  getProductsAction,
  fetchSanityPageMetadata,
} from "@/app/actions/sanity";

export async function generateMetadata(): Promise<Metadata> {
  return fetchSanityPageMetadata("contact");
}

const breadcrumbs = [
  { name: "Home", url: "https://manavcanvassers.com" },
  { name: "Contact", url: "https://manavcanvassers.com/contact" },
];

export default async function ContactPage() {
  const [siteSettings, products] = await Promise.all([
    getSiteSettingsAction(),
    getProductsAction(),
  ]);

  const whatsappNumber = siteSettings.whatsappNumber.replace(/\D/g, "") || "919642174768";
  const email = siteSettings.email || "manavcanvassers@gmail.com";
  const contacts = siteSettings.contacts?.length ? siteSettings.contacts : [];
  const address =
    siteSettings.address ||
    "F-02, Dalal Bhavan, APMC Market, Hathi Khana, Vadodara – 390006, Gujarat, India";

  return (
    <div className="w-full font-sans antialiased selection:bg-secondary-container selection:text-on-secondary-container bg-white flex flex-col min-h-screen">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <Header siteSettings={siteSettings} />
      
      <main id="main-content" className="flex-grow">
        {/* Page Hero */}
        <section className="relative w-full h-auto max-h-screen pt-24 pb-12 sm:pt-28 sm:pb-14 flex items-center justify-center overflow-hidden bg-[#002518]">
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/hero/hero4.jpg"
              alt="Contact Manav Canvassing Sourcing Desk"
              fill
              className="object-cover object-center opacity-40"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002518] to-transparent pointer-events-none" />
          </div>
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <h1 className="text-white font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
              Contact & Sourcing Desk
            </h1>
            <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-2xl mx-auto drop-shadow-sm font-medium">
              Direct Commodity Brokerage &bull; APMC Market, Vadodara
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="h-auto py-10 sm:py-14 bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 md:px-12 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
              {/* Left Col - Dynamic Contact Information */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-[#735B25] text-xs font-bold uppercase tracking-[0.14em] mb-2.5">
                    <span className="w-5 h-[2px] bg-[#735B25]" />
                    GET IN TOUCH
                  </div>
                  <h2 className="text-[#0B251B] font-serif text-2xl sm:text-3xl font-bold leading-tight mb-3">
                    Looking for cattle-feed ingredients or a reliable sourcing partner?
                  </h2>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    Looking for Maize DDGS, Maize DOC, Rice DDGS, Wheat Bran, or oil cakes? Reach our Vadodara desk directly by phone, WhatsApp, or email for current rates and lot availability.
                  </p>
                </div>

                {/* Direct Trade Desk Numbers */}
                <div className="bg-stone-50/80 border border-stone-200/90 rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center gap-2.5 mb-1">
                    <span className="material-symbols-outlined text-lg text-[#735B25]" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                      contact_phone
                    </span>
                    <h3 className="text-[#0B251B] font-bold text-base sm:text-lg">Contacts &amp; Direct Numbers</h3>
                  </div>
                  <p className="text-stone-500 text-xs mb-3.5">Speak directly with our team members for real-time market rates and lots:</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {contacts.map((contact) => {
                      const numbers =
                        contact.contactNumbers?.length
                          ? contact.contactNumbers
                          : contact.phones?.length
                          ? contact.phones
                          : [];
                      return (
                        <div
                          key={contact.name}
                          className="bg-white p-3.5 rounded-xl border border-stone-200/90 flex flex-col justify-between"
                        >
                          <div className="mb-2.5">
                            <h4 className="font-bold text-[#0B251B] text-sm sm:text-base leading-snug">{contact.name}</h4>
                            {contact.role && (
                              <span className="inline-block mt-1 text-[10px] font-semibold text-[#735B25] bg-[#735B25]/10 px-2 py-0.5 rounded">
                                {contact.role}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-col gap-1.5">
                            {numbers.map((phone) => (
                              <a
                                key={phone}
                                href={`tel:${phone.replace(/\s+/g, "")}`}
                                aria-label={`Call ${contact.name} at ${phone}`}
                                className="inline-flex items-center gap-1.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-stone-800 transition-colors group focus-visible:outline-2 focus-visible:outline-[#735B25]"
                              >
                                <span className="material-symbols-outlined text-xs text-[#735B25] group-hover:scale-110 transition-transform" aria-hidden="true">
                                  phone_in_talk
                                </span>
                                <span>{phone}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* WhatsApp + Official Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Single Official WhatsApp Number */}
                  <div className="bg-stone-50/80 border border-stone-200/90 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="w-7 h-7 bg-[#25D366]/15 text-[#25D366] rounded-full flex items-center justify-center shrink-0">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492l4.574-1.463A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-2.25 0-4.336-.661-6.094-1.797l-.437-.262-2.715.868.869-2.715-.262-.437A9.697 9.697 0 012.25 12c0-5.376 4.374-9.75 9.75-9.75S21.75 6.624 21.75 12s-4.374 9.75-9.75 9.75z" />
                          </svg>
                        </span>
                        <h3 className="text-[#0B251B] font-bold text-sm sm:text-base">WhatsApp Desk</h3>
                      </div>
                      <p className="text-stone-500 text-xs leading-relaxed mb-3">
                        Price sheets and instant trade quotes on our official line.
                      </p>
                    </div>
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=Hello%20Manav%20Canvassing,%20I%20would%20like%20to%20enquire%20about%20livestock%20feed%20ingredients.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Chat with Manav Canvassing on WhatsApp at +${whatsappNumber}`}
                      className="inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1fa851] text-white font-bold text-xs px-3.5 py-2.5 rounded-lg transition-colors shadow-xs focus-visible:outline-2 focus-visible:outline-[#735B25]"
                    >
                      <span>+{whatsappNumber}</span>
                    </a>
                  </div>

                  {/* Official Email */}
                  <div className="bg-stone-50/80 border border-stone-200/90 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="w-7 h-7 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                            mail
                          </span>
                        </span>
                        <h3 className="text-[#0B251B] font-bold text-sm sm:text-base">Official Email</h3>
                      </div>
                      <p className="text-stone-500 text-xs leading-relaxed mb-3">
                        Send trade enquiries, specifications, and RFQs anytime.
                      </p>
                    </div>
                    <a
                      href={`mailto:${email}`}
                      aria-label={`Send email to ${email}`}
                      className="text-[#0B251B] hover:text-[#735B25] font-bold text-xs sm:text-sm break-all underline underline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#735B25]"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                {/* Registered Office Address */}
                <div className="bg-stone-50/80 border border-stone-200/90 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5">
                  <div className="flex-shrink-0 w-9 h-9 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center shadow-xs mt-0.5">
                    <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                      location_on
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[#0B251B] font-bold text-sm sm:text-base mb-1">APMC Market Registered Office</h3>
                    <address className="not-italic text-stone-600 text-xs sm:text-sm leading-relaxed">
                      {address}
                    </address>
                    <p className="text-stone-500 text-xs mt-1 font-medium">Operating Hours: {siteSettings.officeHours}</p>
                  </div>
                </div>
              </div>

              {/* Right Col - Interactive Form */}
              <div className="lg:col-span-6 lg:sticky lg:top-24">
                <ContactEnquiryForm
                  whatsappNumber={whatsappNumber}
                  email={email}
                  products={products.map((p) => ({
                    title: p.title,
                    category: p.category,
                  }))}
                />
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
