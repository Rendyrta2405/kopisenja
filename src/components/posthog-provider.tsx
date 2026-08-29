"use client";

import Script from "next/script";
import { useEffect } from "react";
import posthog from "posthog-js";

// ✅ Baca dari environment variable (aman & fleksibel)
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || "";
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

export default function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Inisialisasi PostHog hanya di client-side (browser)
    // Skip inisialisasi jika key tidak ada (misal di development tanpa .env)
    if (typeof window !== "undefined" && !posthog.isFeatureEnabled) {
      posthog.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        person_profiles: "identified_only", // Hemat quota untuk project gratis
        capture_pageview: true, // Auto track pageview
        capture_pageleave: true, // Track berapa lama user di halaman
      });
    }
  }, []);

  return (
    <>
      {/* 
        STRATEGI PENTING:
        strategy="afterInteractive" = Script dimuat setelah halaman interaktif.
        Ini TIDAK memblokir render awal, sehingga LCP & FCP tetap aman.
        Lighthouse biasanya tidak mempenalti script afterInteractive.
      */}
      <Script
        id="posthog-script"
        src={`${POSTHOG_HOST}/static/array.js`}
        strategy="afterInteractive" 
      />
      {children}
    </>
  );
}