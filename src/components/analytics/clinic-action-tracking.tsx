"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      parameters: Record<string, string>,
    ) => void;
  }
}

type TreatmentName =
  | "skin"
  | "hair"
  | "prasavaraksha"
  | "panchakarma"
  | "womens_wellness"
  | "general";

const treatmentNames: TreatmentName[] = [
  "skin",
  "hair",
  "prasavaraksha",
  "panchakarma",
  "womens_wellness",
  "general",
];

function isTreatmentName(value: string): value is TreatmentName {
  return treatmentNames.some((name) => name === value);
}

function getTreatmentName(link: HTMLAnchorElement, pagePath: string): TreatmentName {
  const explicitName = link.dataset.treatmentName;
  if (explicitName && isTreatmentName(explicitName)) {
    return explicitName;
  }

  const value = `${pagePath} ${link.href} ${link.textContent ?? ""}`.toLowerCase();
  if (/prasavaraksha|postnatal/.test(value)) return "prasavaraksha";
  if (/panchakarma/.test(value)) return "panchakarma";
  if (/women|womens|women's/.test(value)) return "womens_wellness";
  if (/hair|scalp|dandruff/.test(value)) return "hair";
  if (/skin|acne/.test(value)) return "skin";
  return "general";
}

function getPageCategory(path: string) {
  if (path === "/") return "home";
  if (path.startsWith("/treatments/")) return "treatment";
  if (path.startsWith("/blog/") || path.startsWith("/ml/blog/")) return "blog";
  if (path.startsWith("/contact")) return "contact";
  return "other";
}

export function ClinicActionTracking() {
  useEffect(() => {
    function trackClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) {
        return;
      }

      const link = event.target.closest("a");
      if (!link) {
        return;
      }

      const href = link.getAttribute("href") ?? "";
      const pagePath = window.location.pathname;
      const eventParameters = {
        page_path: pagePath,
        button_position:
          link.dataset.trackPosition ??
          (link.closest("header") ? "header" : link.closest(".fixed") ? "floating" : "content"),
        page_category: getPageCategory(pagePath),
      };

      if (link.dataset.trackShare) {
        window.gtag?.("event", "article_share", {
          ...eventParameters,
          share_network: link.dataset.trackShare,
          article_title: document.title,
        });
      } else if (href.startsWith("https://wa.me/")) {
        window.gtag?.("event", "whatsapp_click", {
          ...eventParameters,
          treatment_name: getTreatmentName(link, pagePath),
        });
      } else if (href.startsWith("tel:")) {
        window.gtag?.("event", "phone_click", eventParameters);
      } else if (
        link.dataset.trackAction === "directions" ||
        /(?:google\.[a-z.]+\/(?:maps|url)|maps\.google|share\.google)/i.test(href)
      ) {
        window.gtag?.("event", "directions_click", eventParameters);
      }
    }

    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, []);

  return null;
}
