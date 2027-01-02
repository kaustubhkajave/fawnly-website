export const SITE_URL = "https://getfawnly.com";

export const defaultSocialImage = {
  url: "/images/og/fawnly-og.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Fawnly, a calm step tracker for iPhone, showing today’s steps and weekly progress",
};

// A page that sets its own `openGraph` replaces the layout's entirely, so spread this in.
export const sharedOpenGraph = { siteName: "Fawnly", locale: "en_US", type: "website" } as const;

export const APP_STORE_URL = "https://apps.apple.com/app/fawnly-step-tracker/id6783288513";
export const DEVELOPER_URL = "https://apps.apple.com/developer/kaustubh-kajave/id6783288515";
export const CONTACT_EMAIL = "fawnlyapp@outlook.com";
export const MIN_IOS = "16.4";

// Campaign link (pt = provider token). Installs show up by `ct` in App Store Connect → App Analytics → Campaigns.
// No country in the path: a /in/ or /us/ link sends everyone else to the wrong storefront.
export const appStoreLink = (campaign: string) =>
  `https://apps.apple.com/app/apple-store/id6783288513?pt=129073783&ct=${campaign}&mt=8`;
