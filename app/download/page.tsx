import type { Metadata } from "next";
import { PhoneMockup } from "../components/PhoneMockup";
import { defaultSocialImage, sharedOpenGraph } from "../content/site";
import { CampaignLinks } from "./CampaignLinks";

// Campaign link (pt = provider token): installs show up by `ct` in App Store Connect → App Analytics.
// CampaignLinks swaps `ct` for the page's ?src= value, e.g. /download/?src=tiktok-bio.
const appStoreUrl = "https://apps.apple.com/app/apple-store/id6783288513?pt=129073783&ct=download-page&mt=8";

const description = "Get Fawnly on the App Store. A calm step tracker for iPhone: Apple Health activity, outdoor walk recording, private routes, widgets, and themes.";

export const metadata: Metadata = {
  title: { absolute: "Download Fawnly for iPhone" },
  description,
  alternates: { canonical: "https://getfawnly.com/download/" },
  itunes: { appId: "6783288513" },
  openGraph: { ...sharedOpenGraph, title: "Download Fawnly for iPhone", description: "Walk gently. Track beautifully. A calm step tracker for iPhone.", url: "https://getfawnly.com/download/", images: [defaultSocialImage] },
  twitter: { card: "summary_large_image", title: "Download Fawnly for iPhone", description: "Walk gently. Track beautifully. A calm step tracker for iPhone.", images: [defaultSocialImage.url] },
};

const screens = [
  ["/images/screens/latest/home-clay-trail.webp", "Fawnly Home in the free Clay Trail theme, showing today’s steps and goal progress"],
  ["/images/screens/latest/home-woolly-skies.webp", "Fawnly Home in the Woolly Skies theme"],
  ["/images/screens/latest/themes-illustrated.webp", "Fawnly theme picker with illustrated themes"],
];

const steps = [
  ["See", "Your Apple Health steps, distance, and goal in one calm view."],
  ["Walk", "Record an outdoor walk with distance, pace, and a private route."],
  ["Glance", "Add a Home Screen widget to check your steps without opening the app."],
];

export default function Download() {
  return (
    <main className="page download-page"><div className="wrap">
      <section className="download-hero" aria-labelledby="download-title">
        <img className="download-icon" src="/images/app-icon.png" alt="Fawnly app icon" width={96} height={96} />
        <span className="eyebrow">Free on iPhone</span>
        <h1 id="download-title" className="display">Walk gently.<br />Track beautifully.</h1>
        <p>See your Apple Health activity, record outdoor walks, keep private routes, and add widgets—in a step tracker designed to feel calm.</p>
        <a className="btn btn-primary download-cta" href={appStoreUrl}>Download on the App Store <span aria-hidden="true">↗</span></a>
        <p className="download-note">Widgets and walk recording are free · No account needed · Fawnly Plus is optional</p>
        <div className="download-qr card">
          <img src="/images/download-qr.svg" alt="QR code linking to Fawnly on the App Store" width={116} height={116} />
          <p><strong>On a computer?</strong> Point your iPhone camera here to get Fawnly.</p>
        </div>
      </section>

      <section className="download-gallery" aria-label="Fawnly screenshots">
        {screens.map(([src, alt]) => <PhoneMockup key={src} src={src} alt={alt} sizes="(max-width: 850px) 30vw, 260px" />)}
      </section>

      <section className="download-steps card" aria-labelledby="download-steps-title">
        <h2 id="download-steps-title" className="h2">Your walks, gently tracked</h2>
        <ol>{steps.map(([title, body]) => <li key={title}><strong>{title}</strong><span>{body}</span></li>)}</ol>
        <a className="btn btn-primary download-cta" href={appStoreUrl}>Get Fawnly <span aria-hidden="true">↗</span></a>
      </section>
    </div><CampaignLinks /></main>
  );
}
