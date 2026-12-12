"use client";

import { useEffect, useRef } from "react";
import { trackMetaEvent } from "@/lib/meta-pixel";

type ViewContentTrackerProps = {
  contentName: string;
  contentIds: string[];
  value: number;
};

/** Fires Meta ViewContent once per mount for product landings. */
export function ViewContentTracker({
  contentName,
  contentIds,
  value,
}: ViewContentTrackerProps) {
  const fired = useRef(false);
  const idsKey = contentIds.join(",");

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const ids = idsKey.split(",").filter(Boolean);
    const t = window.setTimeout(() => {
      trackMetaEvent("ViewContent", {
        content_name: contentName,
        content_ids: ids,
        content_type: "product",
        value,
        currency: "EUR",
      });
    }, 400);
    return () => window.clearTimeout(t);
  }, [contentName, idsKey, value]);

  return null;
}
