# Fawnly marketing website

The official marketing site for Fawnly, a calm step tracker for iPhone.

## Setup

```bash
npm install
```

Current optimized app assets live in `public/images/`:

- `app-icon.png`
- `screens/latest/home-warm-green.webp`
- `screens/latest/history-month.webp`
- `screens/latest/settings.webp`
- `screens/latest/themes.webp`
- `screens/latest/share-card.webp`
- illustrated Home screens for Fawn Pond, Honeydew Meadow, Sheep Meadow, and Heart Bloom

The screenshots include their iPhone frames. If you replace them, keep the same transparent portrait format and paths or update `app/components/HomeSections.tsx`.

`PhoneMockup` serves resized copies (`-400w`, `-640w`, `-960w`) through `srcset`, and the favicons (`public/favicon.ico`, `public/apple-touch-icon.png`, `images/icon-192.png`, `images/app-icon-128.png`) are generated from `app-icon.png`. After replacing a screenshot or the icon, regenerate them:

```bash
npm run images
```

The default social sharing image is `public/images/og/fawnly-og.png` (1200×630). Pages that set their own `openGraph` metadata should spread `sharedOpenGraph` and include `defaultSocialImage` from `app/content/site.ts`, because Next.js replaces the layout’s `openGraph` object rather than merging it.

## Local development

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Build and deployment

```bash
npm run typecheck
npm run build
```

The project uses Next.js static export (`output: "export"`) and can be deployed to any static host. The generated output is in `out/`.

### GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys `out/` whenever changes are pushed to `main`. In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions** rather than **Deploy from a branch**.

The root custom domain is preserved by `public/CNAME`, and `public/.nojekyll` prevents GitHub Pages from applying Jekyll processing to the exported Next.js files.

## Adding blog posts

Blog metadata is defined in `app/content/blogPosts.ts` in newest-first order and feeds the homepage preview, blog index, static post routes, metadata, sitemap, and BlogPosting structured data. Add each post there, write its article in `app/blog/articles/` using `ArticleShell`, and map its slug to the article in the route switch in `app/blog/[slug]/page.tsx`. Give it three `related` slugs. Give each post a 1200×630 PNG `socialImage` in `public/images/blog/` (add it to `scripts/social-cards.mjs` and run `node scripts/social-cards.mjs`), and use trailing slashes in internal links (for example `/blog/`) so they don’t redirect.

## Notes

- Privacy, Support, and Terms reflect the July 22, 2026 source documents, with Android references removed on November 3, 2026 (no Android release), and widgets, Body Mass, map cards, camera and photos updated on December 27, 2026. Keep them synchronized with the app and store listing when behavior changes.
- Production URLs, canonical metadata, sitemap entries, and `public/CNAME` use `https://getfawnly.com`.
- App Store buttons use `appStoreLink(campaign)` from `app/content/site.ts`: no country in the URL, and a `ct` tag per page so App Store Connect shows which page brought an install. Each blog post has its own `campaign`.

## AI assistants and search

- `robots.txt` (`app/robots.ts`) explicitly allows AI search and answer crawlers (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Applebot-Extended, Bingbot, and others).
- `/llms.txt` and `/llms-full.txt` are generated from `app/content/llms.ts`, `faqs.ts`, and `blogPosts.ts`, so new posts and FAQ answers appear there automatically. Update the facts in `llms.ts` if pricing, platforms, or privacy behavior change.
- After a deploy is live, run `npm run indexnow` (after `npm run build`) to notify Bing, which feeds ChatGPT search. Pass full URLs to submit only some pages, e.g. `npm run indexnow -- https://getfawnly.com/blog/new-post/` (Git Bash rewrites bare `/paths` into Windows paths). The key file is in `public/`.
