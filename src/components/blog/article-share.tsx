"use client";

import { useState } from "react";

export type ArticleShareLocale = "en" | "ml";

type ArticleShareProps = {
  url: string;
  title: string;
  locale: ArticleShareLocale;
};

const labels = {
  en: {
    heading: "Share this article",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    native: "Share",
  },
  ml: {
    heading: "ഈ ലേഖനം പങ്കിടുക",
    whatsapp: "വാട്സ്ആപ്പ്",
    facebook: "Facebook",
    native: "പങ്കിടുക",
  },
} as const;

export function ArticleShare({ url, title, locale }: ArticleShareProps) {
  const [shareStatus, setShareStatus] = useState("");
  const t = labels[locale];
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  async function shareNative() {
    setShareStatus("");

    if (!navigator.share) {
      setShareStatus(locale === "ml" ? "നാടിവ് ഷെയർ ലഭ്യമല്ല" : "Native sharing is not available");
      return;
    }

    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      setShareStatus(locale === "ml" ? "പങ്കിടാൻ കഴിഞ്ഞില്ല" : "The article could not be shared");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 print:hidden">
      <span className="mr-1 text-sm font-semibold text-[#58665c]">{t.heading}</span>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        data-track-share="whatsapp"
        className="inline-flex min-h-11 items-center rounded-full border border-[#cbd8ca] px-4 text-sm font-semibold text-[#214d3a] transition-colors hover:border-[#214d3a] hover:bg-[#edf2eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214d3a]"
      >
        {t.whatsapp}
      </a>
      <a
        href={facebookUrl}
        target="_blank"
        rel="noreferrer"
        data-track-share="facebook"
        className="inline-flex min-h-11 items-center rounded-full border border-[#cbd8ca] px-4 text-sm font-semibold text-[#214d3a] transition-colors hover:border-[#214d3a] hover:bg-[#edf2eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214d3a]"
      >
        {t.facebook}
      </a>
      {typeof navigator !== "undefined" && "share" in navigator ? (
        <button
          type="button"
          onClick={shareNative}
          data-track-share="native"
          className="inline-flex min-h-11 items-center rounded-full border border-[#cbd8ca] px-4 text-sm font-semibold text-[#214d3a] transition-colors hover:border-[#214d3a] hover:bg-[#edf2eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214d3a]"
        >
          {t.native}
        </button>
      ) : null}
      {shareStatus ? <span className="text-sm text-[#58665c]" role="status">{shareStatus}</span> : null}
    </div>
  );
}
