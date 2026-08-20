import { Link } from "react-router-dom";
import { siteConfig, getWhatsAppUrl } from "@/lib/config";

export function Footer() {
  if (!siteConfig.features.footer) return null;
  const { business, footer: footerConfig } = siteConfig;

  return (
    <footer className="bg-surface-container-highest w-full mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-4 md:px-16 py-12 max-w-7xl mx-auto">
        <div className="flex flex-col gap-3 md:col-span-1">
          <span className="font-bold text-2xl text-on-surface" style={{ fontFamily: "Space Grotesk" }}>{business.name}</span>
          <p className="text-base text-on-surface-variant mt-2 max-w-xs">{business.description}</p>
          <p className="text-xs text-on-surface-variant">{business.address.landmark}<br />{business.address.line2}</p>
        </div>

        {footerConfig.quickLinks.enabled && (
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-on-surface mb-2">{footerConfig.quickLinks.heading}</h4>
            {footerConfig.quickLinks.links.map((link) => (
              <Link key={link.href} to={link.href} className="text-on-surface-variant hover:text-secondary transition-colors text-base">{link.label}</Link>
            ))}
          </div>
        )}

        {footerConfig.support.enabled && (
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-on-surface mb-2">{footerConfig.support.heading}</h4>
            {footerConfig.support.links.map((link) => {
              const href = link.href === "__whatsapp__" ? getWhatsAppUrl() : link.href;
              if (link.external) {
                return (
                  <a key={link.label} href={href} target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-secondary transition-colors text-base flex items-center gap-1">
                    {link.icon && <span className="material-symbols-outlined text-sm" aria-hidden="true">{link.icon}</span>}
                    {link.label}
                  </a>
                );
              }
              return <Link key={link.href} to={href} className="text-on-surface-variant hover:text-secondary transition-colors text-base">{link.label}</Link>;
            })}
          </div>
        )}

        {footerConfig.workingHours.enabled && (
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-on-surface mb-2">{footerConfig.workingHours.heading}</h4>
            {business.workingHours.map((entry) => (
              <p key={entry.day} className={`text-base ${entry.highlight ? "text-primary" : "text-on-surface-variant"}`}>
                {entry.day}: {entry.time}
              </p>
            ))}
          </div>
        )}

        {footerConfig.copyright.enabled && (
          <div className="md:col-span-4 mt-6 pt-4 border-t border-outline-variant/30 text-center md:text-left">
            <p className="text-base text-on-surface-variant">&copy; {new Date().getFullYear()} {business.name} Chintamani. All rights reserved.</p>
          </div>
        )}
      </div>
    </footer>
  );
}
