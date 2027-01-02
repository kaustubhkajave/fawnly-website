import type { Metadata } from "next";
import { AppStoreButton } from "./components/AppStoreButton";
import { BlogArticleCard } from "./components/BlogArticleCard";
import { Activities, FAQ, Features, HeroScene, Plus, ScreenshotStory, Themes, WhatsNew } from "./components/HomeSections";
import { faqItems } from "./content/faqs";
import { blogPosts } from "./content/blogPosts";
import { APP_STORE_URL, CONTACT_EMAIL, DEVELOPER_URL, MIN_IOS } from "./content/site";

export const metadata: Metadata = {
  title: { absolute: "Fawnly — Calm Step Counter & Walking App for iPhone" },
  description: "Fawnly is a free step counter for iPhone with cute themes, widgets, and a daily goal. See your Apple Health steps and record walks. No ads, no account, no watch.",
  alternates: { canonical: "https://getfawnly.com/" },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://getfawnly.com/#organization",
        name: "Fawnly",
        url: "https://getfawnly.com/",
        logo: { "@type": "ImageObject", url: "https://getfawnly.com/images/app-icon.png", width: 1024, height: 1024 },
        email: CONTACT_EMAIL,
        description: "Fawnly makes a calm, local-first step tracker and walking app for iPhone.",
        founder: { "@type": "Person", name: "Kaustubh Kajave", url: DEVELOPER_URL },
        sameAs: [APP_STORE_URL, DEVELOPER_URL],
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL, url: "https://getfawnly.com/support/" },
      },
      { "@type": "WebSite", "@id": "https://getfawnly.com/#website", name: "Fawnly", url: "https://getfawnly.com/", description: metadata.description, inLanguage: "en", publisher: { "@id": "https://getfawnly.com/#organization" } },
      {
        "@type": "MobileApplication",
        "@id": "https://getfawnly.com/#app",
        name: "Fawnly",
        alternateName: "Fawnly: Step Tracker",
        image: "https://getfawnly.com/images/app-icon.png",
        publisher: { "@id": "https://getfawnly.com/#organization" },
        applicationCategory: "HealthApplication",
        applicationSubCategory: "Step counter and walking app",
        operatingSystem: `iOS ${MIN_IOS} or later`,
        availableOnDevice: "iPhone",
        downloadUrl: APP_STORE_URL,
        installUrl: APP_STORE_URL,
        sameAs: [APP_STORE_URL],
        isAccessibleForFree: true,
        privacyPolicy: "https://getfawnly.com/privacy/",
        url: "https://getfawnly.com/",
        description: metadata.description,
        featureList: ["Step counter", "Apple Health activity summary", "Outdoor walk recording", "Private GPS route history", "Home Screen step widgets", "Lock Screen step widgets", "Live Activities", "Daily step goal and reminders", "Miles or kilometres", "No account, ads, or cross-app tracking", "Week, Month, and Year history", "Themes and hero fonts", "Share cards", "Stats on your own photo"],
        screenshot: ["https://getfawnly.com/images/screens/latest/home-clay-trail.webp", "https://getfawnly.com/images/screens/latest/history-week.webp", "https://getfawnly.com/images/screens/latest/themes-illustrated.webp"],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: APP_STORE_URL, availability: "https://schema.org/InStock", category: "free", description: "Free download with an optional Fawnly Plus monthly or yearly subscription." },
      },
      { "@type": "FAQPage", "@id": "https://getfawnly.com/#faq", mainEntity: faqItems.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    ],
  };

  return (
    <>
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 className="hero-title">
                <span className="eyebrow">A free step counter for iPhone</span>
                <span className="display font-display">Walk gently.<br /><span className="serif">Track beautifully.</span></span>
              </h1>
              <p>Fawnly is a calm, cute step counter. See today’s steps from Apple Health, keep them on your Home Screen or Lock Screen, and record walks with a private route. No ads, no account, no watch needed.</p>
              <div className="hero-actions"><AppStoreButton /><a className="btn btn-ghost" href="#new">See what’s new <span aria-hidden="true">↓</span></a></div>
            </div>
            <HeroScene />
          </div>
        </section>

        <div className="wrap trust" aria-label="Fawnly highlights">
          <span>Apple Health, with permission</span><span>No account or cloud sync</span><span>No ads or cross-app tracking</span><span>GPS only when you record</span><span>Built for everyday walking</span>
        </div>

        <WhatsNew />
        <Features />
        <ScreenshotStory />
        <Activities />
        <Themes />

        <section className="section privacy-callout">
          <div className="wrap card privacy-card">
            <div className="eyebrow">Private by design</div>
            <h2 className="h2">Your movement stays<br />close to home.</h2>
            <p>Fawnly does not require an account and does not include Fawnly cloud sync. Apple Health activity, recorded sessions, precise routes, widget snapshots, and settings stay on your device. Location is requested only when you start an outdoor activity.</p>
            <div className="inline-links"><a href="/privacy/">Read the Privacy Policy ↗</a><a href="/support/">Visit Support ↗</a></div>
          </div>
        </section>

        <Plus />

        <section className="section">
          <div className="wrap">
            <div className="section-intro"><div><span className="eyebrow">The Fawnly blog</span><h2 className="h2">Practical guides.<br /><span className="serif">Gentler progress.</span></h2></div><a className="btn btn-ghost" href="/blog/">Explore the blog ↗</a></div>
            <div className="blog-grid">{blogPosts.slice(0, 3).map((post) => <BlogArticleCard key={post.slug} post={post} />)}</div>
          </div>
        </section>
        <FAQ />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
