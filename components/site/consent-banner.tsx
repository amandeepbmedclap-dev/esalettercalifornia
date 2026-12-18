"use client";

import { useEffect, useState } from "react";
import { GA_MEASUREMENT_ID } from "@/lib/site";

const STORAGE_KEY = "esa-consent";
type Choice = "granted" | "denied";

/**
 * Consent Mode v2 banner. Analytics stays off until the visitor accepts.
 * GA4 (GA_MEASUREMENT_ID, overridable with NEXT_PUBLIC_GA_ID) loads only once consent is granted.
 */
export function ConsentBanner() {
  const [choice, setChoice] = useState<Choice | "unknown" | null>(null);
  const measurementId = GA_MEASUREMENT_ID;

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const next: Choice | "unknown" = saved === "granted" || saved === "denied" ? saved : "unknown";
    setChoice(next);
    if (next === "granted") loadAnalytics(measurementId);
  }, [measurementId]);

  const choose = (next: Choice) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    setChoice(next);
    if (next === "granted") loadAnalytics(measurementId);
  };

  if (choice !== "unknown") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[80] border-t border-black/10 bg-white px-5 py-4 sm:px-8">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-[#4D4D4D]">
          We use optional analytics to understand which guides help. Health information from an
          evaluation is never sent to analytics. You can refuse and keep using the site.
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="rounded-full border border-black/15 px-4 py-2 text-sm font-medium text-[#0A0A0A]"
          >
            Refuse
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="rounded-full bg-[#F9B649] px-4 py-2 text-sm font-medium text-[#0A0A0A]"
          >
            Allow analytics
          </button>
        </div>
      </div>
    </div>
  );
}

function loadAnalytics(measurementId: string | undefined) {
  if (!measurementId || document.getElementById("ga4-loader")) return;
  const script = document.createElement("script");
  script.id = "ga4-loader";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
  const inline = document.createElement("script");
  inline.id = "ga4-config";
  inline.text = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied' });
    gtag('js', new Date());
    gtag('config', ${JSON.stringify(measurementId)}, { anonymize_ip: true });
  `;
  document.head.appendChild(inline);
}
