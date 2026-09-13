"use client";

import { useEffect } from "react";

// ✅ Baca dari environment variable (aman & fleksibel)
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || "";
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

export default function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!POSTHOG_KEY) return;
    let cancelled = false;
    const loadAnalytics = async () => {
      const { default: posthog } = await import("posthog-js");
      if (cancelled) return;
      posthog.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        person_profiles: "identified_only",
        capture_pageview: true,
        capture_pageleave: true,
      });
    };
    const idle = window.setTimeout(loadAnalytics, 4000);
    return () => {
      cancelled = true;
      window.clearTimeout(idle);
    };
  }, []);

  return children;
}