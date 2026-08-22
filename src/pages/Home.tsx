import { Link } from "react-router-dom";
import { siteConfig, getFeaturedBikes, getStatValue, interpolateStats } from "@/lib/config";

const { home } = siteConfig.pages;

export default function Home() {
  const featuredBikes = getFeaturedBikes();

  return (
    <>
      {home.hero.enabled && (
        <header className="relative w-full min-h-[550px] md:min-h-[650px] flex items-center overflow-hidden bg-surface">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-0 w-[50%] h-full bg-[radial-gradient(ellipse_at_70%_50%,rgba(185,28,28,0.03)_0%,transparent_60%)]" />
          </div>
          <div className="relative z-10 w-full section-container grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-16 md:py-20">
            <div className="flex flex-col gap-6">
              <h1 className="text-[28px] md:text-[48px] leading-tight font-bold text-on-surface" style={{ fontFamily: "Space Grotesk" }}>
                {home.hero.headline}{" "}
                <span className="text-primary-container">{home.hero.headlineAccent}</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-xl">{interpolateStats(home.hero.subtitle)}</p>
              <div className="flex flex-wrap gap-4 mt-4">
                {home.hero.primaryCta.enabled && (
                  <Link to={home.hero.primaryCta.href} className="btn-primary flex items-center gap-2">
                    {home.hero.primaryCta.label}
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">arrow_forward</span>
                  </Link>
                )}
                {home.hero.secondaryCta.enabled && (
                  <Link to={home.hero.secondaryCta.href} className="btn-secondary">{home.hero.secondaryCta.label}</Link>
                )}
              </div>
            </div>
            <div className="flex items-center justify-center">
              <img src="/vinayaka_motors/bike.svg" alt="Sport motorcycle" className="w-full max-w-xs md:max-w-lg h-auto opacity-90 animate-bike-float" draggable={false} />
            </div>
          </div>
        </header>
      )}

      {home.trustBar.enabled && (
        <section className="bg-surface border-y border-outline-variant py-12">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-outline-variant">
              {home.trustBar.items.map((item) => (
                <div key={item.statsKey} className="flex flex-col items-center gap-2 py-4 md:py-0">
                  <span className="material-symbols-outlined text-4xl text-secondary-container" aria-hidden="true">{item.icon}</span>
                  <h3 className="text-2xl font-bold text-on-surface" style={{ fontFamily: "Space Grotesk" }}>{getStatValue(item.statsKey)}</h3>
                  <p className="text-base text-on-surface-variant">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {home.featuredBikes.enabled && featuredBikes.length > 0 && (
        <section className="py-20 bg-background">
          <div className="section-container">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-[32px] font-bold text-on-surface" style={{ fontFamily: "Space Grotesk" }}>{home.featuredBikes.heading}</h2>
                <p className="text-base text-on-surface-variant mt-2">{home.featuredBikes.subtitle}</p>
              </div>
              <Link to={home.featuredBikes.viewAllHref} className="hidden md:flex items-center gap-2 text-primary text-sm font-semibold hover:underline">
                {home.featuredBikes.viewAllLabel}
                <span className="material-symbols-outlined text-sm" aria-hidden="true">arrow_forward</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBikes.map((bike) => (
                <article key={bike.id} className="card flex flex-col group overflow-hidden">
                  <div className="relative h-64 bg-surface-container-low overflow-hidden">
                    <img src={bike.image} alt={bike.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 bg-tertiary text-on-tertiary text-xs font-medium px-3 py-1 rounded">{bike.badge}</div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-semibold text-on-surface mb-1" style={{ fontFamily: "Space Grotesk" }}>{bike.name}</h3>
                    <p className="text-on-surface-variant text-xs mb-4">{bike.brand} &bull; {bike.type}</p>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="bg-surface p-2 rounded"><span className="block text-xs text-on-surface-variant">Mileage</span><span className="text-sm font-semibold text-on-surface">{bike.mileage}</span></div>
                      <div className="bg-surface p-2 rounded"><span className="block text-xs text-on-surface-variant">Engine</span><span className="text-sm font-semibold text-on-surface">{bike.engine}</span></div>
                    </div>
                    <div className="flex items-end justify-between mb-4">
                      <div><span className="block text-xs text-on-surface-variant">Starting from</span><span className="text-2xl font-bold text-primary" style={{ fontFamily: "Space Grotesk" }}>{bike.price}</span></div>
                      <div className="text-right"><span className="block text-xs text-secondary">EMI from</span><span className="text-sm font-semibold text-on-surface">{bike.emi}</span></div>
                    </div>
                    <Link to="/bikes" className="mt-auto w-full btn-primary text-center block">Enquire Now</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {home.serviceCta.enabled && (
        <section className="bg-primary w-full py-12 overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_100%_0%,#ffffff_0%,transparent_50%)]" />
          <div className="section-container flex flex-col md:flex-row items-center gap-6 relative z-10">
            <div className="w-full md:w-1/2 space-y-4">
              <h2 className="text-[32px] font-bold text-on-primary" style={{ fontFamily: "Space Grotesk" }}>{home.serviceCta.headline}</h2>
              <p className="text-lg text-on-primary/80 max-w-lg">{home.serviceCta.subtitle}</p>
              <Link to={home.serviceCta.ctaHref} className="inline-block bg-surface text-primary font-semibold text-sm px-8 py-4 rounded shadow-sm hover:shadow-md hover:bg-surface-bright transition-all">
                {home.serviceCta.ctaLabel}
              </Link>
            </div>
            <div className="w-full md:w-1/2 mt-8 md:mt-0">
              <div className="aspect-[4/3] rounded overflow-hidden shadow-lg">
                <img src={home.serviceCta.image} alt="Service bay at Vinayaka Motors" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>
      )}

      {home.whyChooseUs.enabled && (
        <section className="py-12 bg-surface-container-low">
          <div className="section-container">
            <h2 className="text-[32px] font-bold text-on-surface text-center mb-12" style={{ fontFamily: "Space Grotesk" }}>{home.whyChooseUs.heading}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {home.whyChooseUs.items.map((item) => (
                <div key={item.title} className="bg-surface-container-lowest border border-outline-variant/50 p-6 rounded flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                  <span className="material-symbols-outlined text-4xl text-primary mb-3" aria-hidden="true">{item.icon}</span>
                  <h4 className="text-sm font-semibold text-on-surface mb-1">{item.title}</h4>
                  <p className="text-xs text-on-surface-variant">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {siteConfig.features.mobileBottomBar && <div className="h-16 md:hidden" />}
    </>
  );
}
