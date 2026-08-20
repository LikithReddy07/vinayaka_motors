import { Link } from "react-router-dom";
import { siteConfig, getStatValue, interpolateStats } from "@/lib/config";

const { about: aboutConfig } = siteConfig.pages;

export default function About() {
  if (!aboutConfig.enabled) return null;

  return (
    <>
      {aboutConfig.hero.enabled && (
        <section className="bg-primary py-12">
          <div className="section-container"><div className="max-w-3xl">
            <h1 className="text-[28px] md:text-[48px] font-bold text-on-primary mb-4" style={{ fontFamily: "Space Grotesk" }}>{aboutConfig.hero.headline}</h1>
            <p className="text-lg text-on-primary/80">{interpolateStats(aboutConfig.hero.subtitle)}</p>
          </div></div>
        </section>
      )}

      {aboutConfig.story.enabled && (
        <section className="py-12">
          <div className="section-container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[32px] font-bold text-on-surface mb-4" style={{ fontFamily: "Space Grotesk" }}>{aboutConfig.story.heading}</h2>
              <div className="space-y-4 text-base text-on-surface-variant">
                {aboutConfig.story.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
            <div className="bg-surface-container border border-outline-variant rounded p-8">
              <div className="grid grid-cols-2 gap-6">
                {aboutConfig.story.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <span className={`text-[48px] font-bold block ${stat.color === "primary" ? "text-primary" : "text-secondary"}`} style={{ fontFamily: "Space Grotesk" }}>{getStatValue(stat.statsKey)}</span>
                    <span className="text-sm font-semibold text-on-surface-variant">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {aboutConfig.values.enabled && (
        <section className="py-12 bg-surface-container-low">
          <div className="section-container">
            <h2 className="text-[32px] font-bold text-on-surface text-center mb-12" style={{ fontFamily: "Space Grotesk" }}>{aboutConfig.values.heading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {aboutConfig.values.items.map((v) => (
                <div key={v.title} className="bg-surface-container-lowest border border-outline-variant/50 p-8 rounded text-center">
                  <span className="material-symbols-outlined text-5xl text-primary mb-4" aria-hidden="true">{v.icon}</span>
                  <h3 className="text-2xl font-semibold text-on-surface mb-2" style={{ fontFamily: "Space Grotesk" }}>{v.title}</h3>
                  <p className="text-base text-on-surface-variant">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {aboutConfig.vocPartnership.enabled && (
        <section className="py-12">
          <div className="section-container">
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-8 flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-shrink-0"><div className="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center"><span className="material-symbols-outlined text-4xl text-primary" aria-hidden="true">smartphone</span></div></div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-on-surface mb-2" style={{ fontFamily: "Space Grotesk" }}>{aboutConfig.vocPartnership.heading}</h3>
                <p className="text-base text-on-surface-variant mb-4">{aboutConfig.vocPartnership.description}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {aboutConfig.ctaBanner.enabled && (
        <section className="bg-primary py-12">
          <div className="section-container text-center">
            <h2 className="text-[32px] font-bold text-on-primary mb-4" style={{ fontFamily: "Space Grotesk" }}>{aboutConfig.ctaBanner.headline}</h2>
            <p className="text-lg text-on-primary/80 max-w-xl mx-auto mb-8">{aboutConfig.ctaBanner.subtitle}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to={aboutConfig.ctaBanner.primaryCta.href} className="bg-surface text-primary font-semibold text-sm px-8 py-4 rounded shadow-sm hover:shadow-md transition-all">{aboutConfig.ctaBanner.primaryCta.label}</Link>
              <Link to={aboutConfig.ctaBanner.secondaryCta.href} className="border-2 border-on-primary text-on-primary font-semibold text-sm px-8 py-4 rounded hover:bg-on-primary/10 transition-colors">{aboutConfig.ctaBanner.secondaryCta.label}</Link>
            </div>
          </div>
        </section>
      )}

      {siteConfig.features.mobileBottomBar && <div className="h-16 md:hidden" />}
    </>
  );
}
