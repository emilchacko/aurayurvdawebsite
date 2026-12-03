import { siteConfig } from "@/config/site";
import { getWhatsAppUrl } from "@/lib/site";

export function StickyCta() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d8ded4] bg-[#faf9f5]/95 shadow-[0_-8px_24px_rgba(29,48,38,0.12)] backdrop-blur-md md:hidden print:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-3 gap-2 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
          <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} data-track-position="floating" className="flex min-h-11 items-center justify-center rounded-full border border-[#cbd4c9] bg-white text-xs font-semibold text-[#214d3a]">
            Call clinic
          </a>
          <a href={getWhatsAppUrl(`Hello, I would like to enquire about ${siteConfig.businessName} services.`)} data-track-position="floating" data-treatment-name="general" target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-center rounded-full bg-[#214d3a] text-xs font-semibold text-white">
            WhatsApp
          </a>
          <a href={siteConfig.googleMapsBusinessUrl} data-track-position="floating" target="_blank" rel="noreferrer" aria-label={`Visit ${siteConfig.businessName} on Google Maps`} className="flex min-h-11 items-center justify-center rounded-full border border-[#cbd4c9] bg-white text-xs font-semibold text-[#214d3a]">
            Visit us
          </a>
        </div>
      </div>
      <a
        href={getWhatsAppUrl(`Hello, I would like to enquire about ${siteConfig.businessName} services.`)}
        data-track-position="floating"
        data-treatment-name="general"
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat with ${siteConfig.businessName} on WhatsApp`}
        className="fixed bottom-6 right-6 z-30 hidden min-h-12 items-center justify-center rounded-full bg-[#214d3a] px-5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#183b2c] md:inline-flex print:hidden"
      >
        WhatsApp us
      </a>
    </>
  );
}
