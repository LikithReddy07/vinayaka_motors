import { siteConfig, getEnabledServicePackages } from "@/lib/config";

const { service: serviceConfig } = siteConfig.pages;

export default function Service() {
  if (!serviceConfig.enabled) return null;
  const packages = getEnabledServicePackages();

  return (
    <>
      {serviceConfig.hero.enabled && (
        <section className="bg-primary w-full py-12 px-4 md:px-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_100%_0%,#ffffff_0%,transparent_50%)]" />
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6 relative z-10">
            <div className="w-full md:w-1/2 text-on-primary space-y-4">
              <h1 className="text-[28px] md:text-[48px] leading-tight font-bold text-on-primary whitespace-pre-line" style={{ fontFamily: "Space Grotesk" }}>{serviceConfig.hero.headline}</h1>
              <p className="text-lg text-on-primary/80 max-w-lg">{serviceConfig.hero.subtitle}</p>
              <a href={serviceConfig.hero.ctaHref} className="inline-block bg-surface text-primary font-semibold text-sm px-8 py-4 rounded shadow-sm hover:shadow-md hover:bg-surface-bright transition-all">{serviceConfig.hero.ctaLabel}</a>
            </div>
            <div className="w-full md:w-1/2 mt-8 md:mt-0">
              <div className="aspect-[4/3] rounded overflow-hidden shadow-lg">
                <img src={serviceConfig.hero.image} alt="Service bay" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>
      )}

      {serviceConfig.packages.enabled && packages.length > 0 && (
        <section className="py-12 px-4 md:px-16 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[32px] font-bold text-on-surface" style={{ fontFamily: "Space Grotesk" }}>{serviceConfig.packages.heading}</h2>
            <p className="text-base text-on-surface-variant max-w-2xl mx-auto mt-2">{serviceConfig.packages.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.id} className={`bg-surface-container-lowest p-6 rounded service-card-hover flex flex-col ${pkg.highlighted ? "border-2 border-primary relative transform md:-translate-y-4 shadow-md" : "border border-surface-variant"}`}>
                {pkg.highlighted && <div className="absolute top-0 right-0 bg-primary text-on-primary text-xs font-semibold px-3 py-1 rounded-bl rounded-tr">Most Popular</div>}
                <div className="mb-4">
                  <span className={`material-symbols-outlined text-4xl mb-2 ${pkg.highlighted ? "text-primary" : "text-on-surface-variant"}`} aria-hidden="true">{pkg.icon}</span>
                  <h3 className="text-2xl font-semibold text-on-surface" style={{ fontFamily: "Space Grotesk" }}>{pkg.name}</h3>
                  <p className="text-base text-on-surface-variant mt-2">{pkg.description}</p>
                </div>
                <ul className="space-y-3 text-base text-on-surface mb-8 flex-grow">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary text-sm mt-1" aria-hidden="true">check_circle</span>{f}
                    </li>
                  ))}
                </ul>
                <a href="#book-service" className={`block w-full text-center text-sm font-semibold py-3 rounded transition-colors ${pkg.highlighted ? "bg-primary text-on-primary hover:bg-primary-container" : "border-2 border-secondary text-secondary hover:bg-secondary hover:text-on-secondary"}`}>
                  Select {pkg.name}
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {serviceConfig.bookingForm.enabled && (
        <section id="book-service" className="py-12 px-4 md:px-16 max-w-4xl mx-auto">
          <div className="bg-surface-container-lowest border border-outline-variant p-8 rounded shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />
            <h2 className="text-[32px] font-bold text-on-surface mb-2" style={{ fontFamily: "Space Grotesk" }}>{serviceConfig.bookingForm.heading}</h2>
            <p className="text-base text-on-surface-variant mb-8">{serviceConfig.bookingForm.subtitle}</p>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-on-surface">Full Name</label>
                  <input type="text" id="name" name="name" placeholder="Your full name" required className="w-full bg-surface border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-0 py-2 text-base text-on-surface transition-colors" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-on-surface">Phone Number</label>
                  <input type="tel" id="phone" name="phone" placeholder={siteConfig.business.phone[0]} required className="w-full bg-surface border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-0 py-2 text-base text-on-surface transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="model" className="text-sm font-semibold text-on-surface">Bike Model</label>
                  <input type="text" id="model" name="model" placeholder="e.g. Honda Activa 6G" required className="w-full bg-surface border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-0 py-2 text-base text-on-surface transition-colors" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="date" className="text-sm font-semibold text-on-surface">Preferred Date</label>
                  <input type="date" id="date" name="date" required className="w-full bg-surface border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-0 py-2 text-base text-on-surface transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="package" className="text-sm font-semibold text-on-surface">Service Package</label>
                <select id="package" name="package" className="w-full bg-surface border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-0 py-2 text-base text-on-surface transition-colors">
                  {serviceConfig.bookingForm.packageOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full md:w-auto btn-primary px-8 py-4">Submit Booking Request</button>
              </div>
            </form>
          </div>
        </section>
      )}

      {siteConfig.features.mobileBottomBar && <div className="h-16 md:hidden" />}
    </>
  );
}
