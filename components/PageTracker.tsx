"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function PageTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !pathname || lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;
    void fetch("/api/analytics/pageview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        referrer: document.referrer ? new URL(document.referrer).origin : null,
        userAgent: navigator.userAgent,
      }),
      keepalive: true,
    }).catch(() => {
      // Analytics should not interfere with navigation.
    });
  }, [pathname]);

  return null;
}
