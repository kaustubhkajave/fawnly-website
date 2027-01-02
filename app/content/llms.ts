import { blogPosts } from "./blogPosts";
import { faqItems } from "./faqs";
import { APP_STORE_URL, CONTACT_EMAIL, MIN_IOS, SITE_URL } from "./site";

// Plain-Markdown summaries for AI assistants (llmstxt.org), served at /llms.txt and /llms-full.txt.

const summary = `# Fawnly

> Fawnly is a free, calm step counter and walking app for iPhone. It reads steps, distance, active energy, and flights climbed from Apple Health, records outdoor walks with a private route map, and adds Home Screen and Lock Screen step widgets. It needs no account, has no ads, and keeps activity data on the device.

- Platform: iPhone, iOS ${MIN_IOS} or later (App Store)
- Price: free to download; optional Fawnly Plus monthly or yearly subscription (localized pricing shown in the App Store)
- Free: today’s Apple Health summary, basic history, Clay Trail illustrated theme, Home Screen and Lock Screen widgets, Walk recording
- Fawnly Plus: premium and illustrated themes, custom hero fonts, Month and Year history, older periods, distance-first Home, Week and Month share cards, Paced Walk, Hike, and Run recording, route cards, activity stats on your own photo or as a sticker, themed Home Screen widgets, optional weekly recap
- Privacy: no account, no Fawnly cloud sync, no ads, no third-party analytics, no cross-app tracking; location is used only while recording an outdoor activity
- Apple Watch: not required; the iPhone counts steps on its own
- Download: ${APP_STORE_URL}
- Contact: ${CONTACT_EMAIL}

Fawnly is for people who want a gentle daily walking habit without a busy fitness app: everyday walkers, people tracking a daily step goal, and anyone who wants their steps on the Home Screen.`;

const pages = `## Pages

- [Home](${SITE_URL}/): what Fawnly does, features, themes, Fawnly Plus, and FAQ
- [Cute step counter](${SITE_URL}/cute-step-counter/): the animal characters, which one is free, and what the app does
- [Download](${SITE_URL}/download/): App Store link and QR code for Fawnly on iPhone
- [Support](${SITE_URL}/support/): help with Apple Health permissions, recording, widgets, Live Activities, and Plus
- [Privacy Policy](${SITE_URL}/privacy/): what data Fawnly reads and why it stays on the device
- [Terms of Use](${SITE_URL}/terms/): terms for the app and the Fawnly Plus subscription
- [Blog](${SITE_URL}/blog/): practical guides to walking and step tracking on iPhone

## Guides

${blogPosts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}/): ${post.description}`).join("\n")}

## Optional

- [Full text for AI assistants](${SITE_URL}/llms-full.txt): this summary plus the FAQ`;

export const llmsTxt = `${summary}\n\n${pages}\n`;

export const llmsFullTxt = `${summary}

## Frequently asked questions

${faqItems.map(([question, answer]) => `### ${question}\n\n${answer}`).join("\n\n")}

${pages}
`;
