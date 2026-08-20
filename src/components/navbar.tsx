import { useState } from "react";
import { Link } from "react-router-dom";
import { siteConfig, getEnabledNavLinks } from "@/lib/config";

export function Navbar() {
  if (!siteConfig.features.navbar) return null;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = getEnabledNavLinks();
  const { ctaButton } = siteConfig.navigation;
  const { name } = siteConfig.business;

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface border-b border-outline-variant shadow-sm">
      <div className="hidden md:flex justify-between items-center px-16 max-w-7xl mx-auto h-20 w-full">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-12 w-12 bg-primary-container rounded-full flex items-center justify-center">
            <span className="text-on-primary font-bold text-xl" style={{ fontFamily: "Space Grotesk" }}>V</span>
          </div>
          <span className="font-bold text-2xl text-primary" style={{ fontFamily: "Space Grotesk" }}>{name}</span>
        </Link>
        <div className="flex items-center gap-6 text-base">
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href} className="text-on-surface-variant hover:text-primary transition-colors duration-200">
              {link.label}
            </Link>
          ))}
        </div>
        {ctaButton.enabled && (
          <Link to={ctaButton.href} className="btn-primary">{ctaButton.label}</Link>
        )}
      </div>

      <div className="flex md:hidden justify-between items-center px-4 h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 bg-primary-container rounded-full flex items-center justify-center">
            <span className="text-on-primary font-bold text-sm" style={{ fontFamily: "Space Grotesk" }}>V</span>
          </div>
          <span className="font-bold text-lg text-primary" style={{ fontFamily: "Space Grotesk" }}>{name}</span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-on-surface p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <span className="material-symbols-outlined text-2xl">{mobileMenuOpen ? "close" : "menu"}</span>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href} className="block py-3 px-4 text-on-surface hover:bg-surface-container-low rounded transition-colors" onClick={() => setMobileMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          {ctaButton.enabled && (
            <Link to={ctaButton.href} className="block mt-4 btn-primary text-center" onClick={() => setMobileMenuOpen(false)}>
              {ctaButton.label}
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
