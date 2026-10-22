"use client";

import { useEffect } from "react";

// Tags App Store links with a campaign so App Store Connect splits installs by source.
// An explicit ?src= or ?utm_source= wins; otherwise the ad click IDs that TikTok and
// Meta append identify the platform. Direct visits keep the "download-page" default.
export function CampaignLinks() {
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    let source = params.get("src") || params.get("utm_source");
    if (!source && params.has("ttclid")) source = "tiktok";
    if (!source && params.has("fbclid")) source = "meta";
    source = (source || "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 40);
    if (!source) return;
    document.querySelectorAll<HTMLAnchorElement>(".download-cta").forEach((link) => {
      const url = new URL(link.href);
      url.searchParams.set("ct", source);
      link.href = url.toString();
    });
  }, []);
  return null;
}
