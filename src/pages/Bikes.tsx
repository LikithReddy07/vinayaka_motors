import { siteConfig, getEnabledBikes } from "@/lib/config";

const { bikes: bikesConfig } = siteConfig.pages;

export default function Bikes() {
  if (!bikesConfig.enabled) return null;
  const bikes = getEnabledBikes();

  return (
    <>
      <section className="bg-primary py-12">
        <div className="section-container">
          <h1 className="text-[28px] md:text-[48px] font-bold text-on-primary" style={{ fontFamily: "Space Grotesk" }}>{bikesConfig.heading}</h1>
          <p className="text-lg text-on-primary/80 mt-2 max-w-2xl">{bikesConfig.subtitle}</p>
        </div>
      </section>

      <div className="section-container py-12">

        {bikesConfig.filterBar.enabled && (
          <div className="flex flex-wrap gap-3 mb-6 p-4 bg-surface-container-lowest border border-surface-variant rounded">
            {bikesConfig.filterBar.filters.map((filter) => (
              <button key={filter.value} className={`px-4 py-2 text-sm font-semibold rounded transition-colors ${filter.value === "all" ? "bg-primary text-on-primary" : "border border-outline-variant text-on-surface hover:bg-surface-container-low"}`}>
                {filter.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bikes.map((bike) => (
            <article key={bike.id} className="card flex flex-col group overflow-hidden">
              <div className="relative aspect-[4/3] bg-surface-container overflow-hidden">
                <img src={bike.image} alt={bike.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-tertiary text-on-tertiary px-2 py-1 rounded text-xs font-semibold z-10">{bike.badge}</div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-semibold text-on-surface line-clamp-1" style={{ fontFamily: "Space Grotesk" }}>{bike.name}</h3>
                <p className="text-on-surface-variant text-xs mb-4">{bike.brand} &bull; {bike.type}</p>
                <div className="grid grid-cols-2 gap-2 mb-4 flex-1 content-start">
                  <div className="bg-surface p-2 rounded"><span className="block text-xs text-on-surface-variant">Mileage</span><span className="text-sm font-semibold text-on-surface">{bike.mileage}</span></div>
                  <div className="bg-surface p-2 rounded"><span className="block text-xs text-on-surface-variant">Engine</span><span className="text-sm font-semibold text-on-surface">{bike.engine}</span></div>
                </div>
                <div className="flex items-end justify-between mb-4">
                  <div><span className="block text-xs text-on-surface-variant">Starting from</span><span className="text-2xl font-bold text-primary" style={{ fontFamily: "Space Grotesk" }}>{bike.price}</span></div>
                  <div className="text-right"><span className="block text-xs text-secondary">EMI from</span><span className="text-sm font-semibold text-on-surface">{bike.emi}</span></div>
                </div>
                <button className="w-full btn-primary text-center">Enquire Now</button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {siteConfig.features.mobileBottomBar && <div className="h-16 md:hidden" />}
    </>
  );
}
