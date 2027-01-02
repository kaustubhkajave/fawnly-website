import type { Metadata } from "next";
import { AppStoreButton } from "../components/AppStoreButton";
import { PhoneMockup } from "../components/PhoneMockup";
import { MIN_IOS, SITE_URL, sharedOpenGraph } from "../content/site";
import { themes } from "../content/themes";

const CAMPAIGN = "cute-step-counter";
const title = "Cute Step Counter App for iPhone, Free to Download";
const description = "Count your steps with a clay fawn, a sleepy cat, or a mouse in a toadstool hat. Fawnly is a cute, free step counter for iPhone with no ads and no account.";
const canonical = SITE_URL + "/cute-step-counter/";
const socialImage = { url: "/images/blog/cute-step-counter-og.png", width: 1200, height: 630, type: "image/png", alt: "Fawnly, a cute step counter for iPhone, with four of its animal characters" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { ...sharedOpenGraph, title, description, url: canonical, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage.url] },
};

const faqs = [
  ["Is Fawnly really free?", <>Yes. It’s free to download, and counting your steps, the clay fawn, a daily goal, recent history, walk recording, and the Home Screen and Lock Screen widgets all stay free. Fawnly Plus is an optional subscription that adds the other illustrated characters, longer history, and more.</>],
  ["Which character is free?", <>The clay fawn in Clay Trail. The Lock Screen widget’s fawn is free too. The other characters come with Fawnly Plus.</>],
  ["Does it have ads?", <>No. There are no ads, with or without Plus, and you don’t need an account.</>],
  ["Do I need an Apple Watch?", <>No. Your <a href="/blog/how-to-track-steps-on-iphone-without-apple-watch/">iPhone counts steps on its own</a> while you carry it, and Fawnly reads them from Apple Health. If you wear a watch, those steps are included.</>],
  ["Do the characters react to my steps?", <>On the Lock Screen, yes: the fawn starts the day asleep, walks as your steps add up, and reaches a flag at your goal. On the Home tab, each character has its own gentle movement. It stays still if you use Reduce Motion or Low Power Mode.</>],
  ["Will it work on my iPhone?", <>Fawnly needs iOS {MIN_IOS} or later. The widgets need iOS 17 or later.</>],
] as const;

export default function CuteStepCounter() {
  return (
    <main className="page cute-page"><div className="wrap">
      <section className="cute-hero">
        <div>
          <span className="eyebrow">Free for iPhone</span>
          <h1 className="display">A cute step counter for iPhone.</h1>
          <p>Fawnly counts your steps with a small clay fawn for company. It’s free, with no ads and no account, and you don’t need an Apple Watch.</p>
          <AppStoreButton campaign={CAMPAIGN} />
        </div>
        <div className="cute-phones">
          <PhoneMockup priority sizes="(max-width: 850px) 50vw, 270px" src="/images/screens/latest/home-clay-trail.webp" alt="Fawnly’s free Clay Trail theme: a clay fawn beside 8,240 steps, goal progress, and a weekly chart with clay bars" />
          <PhoneMockup priority sizes="(max-width: 850px) 40vw, 220px" src="/images/screens/latest/home-woolly-skies.webp" alt="Fawnly’s Woolly Skies theme: a fluffy Highland calf on a cloud beside 8,240 steps" />
        </div>
      </section>

      <section className="cute-section" aria-labelledby="characters">
        <div className="section-intro">
          <h2 id="characters" className="h2">Pick who you walk with.</h2>
          <p>Each one lives in its own theme, with matching chart bars, and moves gently while you check your steps. The clay fawn is free. The others come with Fawnly Plus.</p>
        </div>
        <ul className="cute-grid">
          {themes.map(({ file, name, character, about }) => (
            <li key={file}>
              <img src={`/images/themes/${file}.webp`} width={400} height={364} loading="lazy" decoding="async" alt={`${character} in Fawnly’s ${name} theme`} />
              <h3>{character}</h3>
              <p>{about}</p>
              <span>{name}{file === "clay-trail" ? <em>Free</em> : null}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="cute-section cute-lock" aria-labelledby="lock-screen">
        <div>
          <h2 id="lock-screen" className="h2">A fawn that walks when you do.</h2>
          <p>Add the free Lock Screen widget and the fawn starts your day asleep. It gets up as your steps add up, and reaches the flag when you meet your goal. Here’s <a href="/blog/how-to-show-steps-on-iphone-lock-screen/">how to set it up</a>.</p>
        </div>
        <div>
          <img src="/images/lock/asleep.webp" width={800} height={420} loading="lazy" decoding="async" alt="Lock Screen widget at 320 steps, with the fawn asleep" />
          <img src="/images/lock/goal.webp" width={800} height={420} loading="lazy" decoding="async" alt="Lock Screen widget at 10,240 steps, with the fawn sitting by the goal flag" />
        </div>
      </section>

      <section className="cute-section cute-facts" aria-labelledby="still-a-step-counter">
        <h2 id="still-a-step-counter" className="h2">Cute, and still a proper step counter.</h2>
        <dl>
          <div><dt>Counts all day</dt><dd>Your steps come from Apple Health, so there’s nothing to start or stop.</dd></div>
          <div><dt>Your own goal</dt><dd>Set a daily step goal that suits you, change it any time, or turn it off.</dd></div>
          <div><dt>Records walks</dt><dd>See distance, pace, and your route on a map. Walk recording is free.</dd></div>
          <div><dt>Keeps it private</dt><dd>Your activity stays on your iPhone. No account, no ads, and no tracking across apps.</dd></div>
        </dl>
      </section>

      <section className="cute-section faq-grid" aria-labelledby="cute-faq">
        <h2 id="cute-faq" className="h2">Good to know</h2>
        <div className="faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <aside className="blog-cta blog-cta-final" aria-label="Download Fawnly">
        <div><h2>Take a fawn for a walk.</h2><p>Free on the App Store. Connect Apple Health and today’s steps are already there.</p></div>
        <AppStoreButton campaign={CAMPAIGN} />
      </aside>
    </div></main>
  );
}
