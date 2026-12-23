"use client";

import * as React from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
} from "@/components/ui/cookie-banner";

function readAnalyticsConsent(): boolean {
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { level?: string };
    return parsed.level === "all";
  } catch {
    return false;
  }
}

export function AnalyticsWithConsent({ enabled }: { enabled: boolean }) {
  const [allowed, setAllowed] = React.useState(false);

  React.useEffect(() => {
    if (!enabled) return;

    const sync = () => setAllowed(readAnalyticsConsent());
    sync();

    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [enabled]);

  if (!enabled || !allowed) return null;

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default AnalyticsWithConsent;
