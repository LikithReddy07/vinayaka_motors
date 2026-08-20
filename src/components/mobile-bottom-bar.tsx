import { siteConfig, getWhatsAppUrl } from "@/lib/config";

export function MobileBottomBar() {
  if (!siteConfig.features.mobileBottomBar) return null;
  const { business } = siteConfig;
  const phoneHref = `tel:${business.phone[0].replace(/\s/g, "")}`;
  const mapsHref = `https://maps.google.com/?q=${business.mapsSearchQuery}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-surface border-t border-outline-variant shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-3 h-16">
        <a href={phoneHref} className="flex flex-col items-center justify-center gap-1 text-on-surface hover:text-primary transition-colors" aria-label="Call us">
          <span className="material-symbols-outlined text-xl" aria-hidden="true">call</span>
          <span className="text-[11px] font-medium">Call</span>
        </a>
        <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1 text-whatsapp" aria-label="Chat on WhatsApp">
          <span className="material-symbols-outlined text-xl" aria-hidden="true">chat</span>
          <span className="text-[11px] font-medium">WhatsApp</span>
        </a>
        <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1 text-on-surface hover:text-primary transition-colors" aria-label="Get directions">
          <span className="material-symbols-outlined text-xl" aria-hidden="true">directions</span>
          <span className="text-[11px] font-medium">Directions</span>
        </a>
      </div>
    </div>
  );
}
