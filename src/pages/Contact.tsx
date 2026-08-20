import { siteConfig, getWhatsAppUrl } from "@/lib/config";

const { contact: contactConfig } = siteConfig.pages;
const { business } = siteConfig;

export default function Contact() {
  if (!contactConfig.enabled) return null;

  return (
    <>
      <div className="section-container py-12">
        {contactConfig.hero.enabled && (
          <section className="mb-12 md:w-2/3">
            <h1 className="text-[28px] md:text-[48px] font-bold text-on-surface" style={{ fontFamily: "Space Grotesk" }}>{contactConfig.hero.headline}</h1>
            <p className="text-lg text-on-surface-variant max-w-2xl mt-4">{contactConfig.hero.subtitle}</p>
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 flex flex-col gap-6">
            {contactConfig.map.enabled && (
              <div className="bg-surface rounded-xl border border-outline-variant shadow-sm overflow-hidden min-h-[350px] relative">
                <iframe src={business.mapEmbedUrl} width="100%" height="100%" className="absolute inset-0 border-0" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`${business.name} location`} />
              </div>
            )}
            {contactConfig.directions.enabled && (
              <div className="bg-surface rounded-xl border border-outline-variant p-6 shadow-sm">
                <h3 className="text-2xl font-semibold text-on-surface mb-4 flex items-center gap-2" style={{ fontFamily: "Space Grotesk" }}>
                  <span className="material-symbols-outlined text-primary icon-fill" aria-hidden="true">directions_car</span>
                  {contactConfig.directions.heading}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {contactConfig.directions.routes.map((route) => (
                    <div key={route.from} className="flex flex-col gap-2">
                      <h4 className="text-sm font-semibold text-on-surface">{route.from}</h4>
                      <p className="text-base text-on-surface-variant">{route.instructions}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {contactConfig.contactInfo.enabled && (
              <div className="bg-surface rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed/20 flex items-center justify-center text-primary shrink-0 mt-1">
                    <span className="material-symbols-outlined icon-fill" aria-hidden="true">location_on</span>
                  </div>
                  <div>
                    <h3 className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-1">Showroom Address</h3>
                    <p className="text-base text-on-surface font-medium">{business.address.line1}</p>
                    <p className="text-base text-on-surface-variant mt-1">{business.address.line2}<br />{business.address.line3}</p>
                    <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-surface-container-highest rounded-md text-xs text-on-surface w-fit">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">signpost</span>
                      Landmark: {business.address.landmark}
                    </div>
                  </div>
                </div>
                <hr className="border-outline-variant" />
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed/30 flex items-center justify-center text-secondary shrink-0 mt-1">
                    <span className="material-symbols-outlined icon-fill" aria-hidden="true">call</span>
                  </div>
                  <div>
                    <h3 className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-1">Direct Lines</h3>
                    {business.phone.map((phone) => (
                      <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="block text-base text-on-surface font-medium hover:text-primary transition-colors mt-1">{phone}</a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {contactConfig.whatsappCta.enabled && (
              <a href={getWhatsAppUrl("Hi Vinayaka Motors! I have an enquiry.")} target="_blank" rel="noopener noreferrer"
                className="bg-whatsapp hover:bg-[#1DA851] text-white rounded-xl p-6 shadow-sm transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-between group">
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wider opacity-90">Instant Support</span>
                  <span className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk" }}>Chat on WhatsApp</span>
                </div>
                <span className="material-symbols-outlined text-4xl group-hover:scale-110 transition-transform" aria-hidden="true">chat</span>
              </a>
            )}

            {contactConfig.workingHours.enabled && (
              <div className="bg-surface rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col">
                <h3 className="text-sm font-semibold text-on-surface-variant mb-4 flex items-center gap-2 uppercase tracking-wider">
                  <span className="material-symbols-outlined" aria-hidden="true">schedule</span>Working Hours
                </h3>
                <div className="flex flex-col">
                  {business.workingHours.map((entry, i) => (
                    <div key={entry.day} className={`flex justify-between py-3 ${i < business.workingHours.length - 1 ? "border-b border-outline-variant/50" : ""}`}>
                      <span className="text-base text-on-surface">{entry.day}</span>
                      <span className={`text-base font-medium ${entry.highlight ? "text-primary" : "text-on-surface"}`}>{entry.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {siteConfig.features.mobileBottomBar && <div className="h-16 md:hidden" />}
    </>
  );
}
