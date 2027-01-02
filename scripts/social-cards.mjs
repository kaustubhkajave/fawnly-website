// Draws the 1200×630 social cards for blog posts with headless Chrome.
// Usage: node scripts/social-cards.mjs [name ...]
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const images = path.resolve("public/images");
const file = (name) => pathToFileURL(path.join(images, name)).href;

// name: [title, subtitle, picture]; a list of pictures becomes a grid, a picture in lock/ is drawn as a wide card, anything else as a phone.
const cards = {
  "fitness-app-steps": ["Fitness app not<br>tracking steps?", "Six fixes for iPhone<br>without an Apple Watch.", "screens/latest/home-clay-trail-640w.webp"],
  "iphone-step-accuracy": ["How accurate are<br>iPhone steps?", "What a study measured,<br>and how to test yours.", "screens/latest/history-week-640w.webp"],
  "iphone-steps-when-dead": ["Does a dead iPhone<br>count steps?", "Dead, off, locked, or in<br>Airplane Mode.", "screens/latest/home-moonlit-ridge-640w.webp"],
  "iphone-lock-screen-steps": ["Steps on your<br>Lock Screen", "Add a free iPhone<br>widget in a minute.", "lock/walking.webp"],
  "cute-step-counter": ["A cute step<br>counter for iPhone", "Free, with no ads<br>and no account.", ["clay-trail", "catnap-moon", "toadstool-stroll", "bubble-drift"].map((name) => `themes/${name}.webp`)],
};

const html = ([title, subtitle, picture]) => `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@800&family=Manrope:wght@500;600;700&display=block" rel="stylesheet">
<style>
  body { margin: 0; width: 1200px; height: 630px; overflow: hidden; position: relative; background: #f7f4ec; color: #122c22; font-family: Manrope }
  body > * { position: absolute }
  .big { left: 680px; top: 40px; width: 640px; height: 640px; border-radius: 50%; background: #dfeae1 }
  .small { left: 570px; top: 510px; width: 380px; height: 380px; border-radius: 50%; background: #e8eee4 }
  .brand { left: 72px; top: 64px; display: flex; align-items: center; gap: 19px; font: 800 38px "Bricolage Grotesque"; letter-spacing: -.03em }
  .brand img { width: 76px; border-radius: 18px }
  .eyebrow { left: 72px; top: 184px; color: #0f7b61; font-size: 18px; font-weight: 700; letter-spacing: .13em }
  h1 { left: 72px; top: 222px; margin: 0; font: 800 70px/1.02 "Bricolage Grotesque"; letter-spacing: -.045em; white-space: nowrap }
  p { left: 72px; top: 386px; margin: 0; color: #5b6e65; font-size: 28px; line-height: 1.33; font-weight: 500 }
  .site { left: 72px; top: 560px; color: #5b6e65; font-size: 20px; font-weight: 600 }
  .phone { left: 836px; top: 66px; width: 288px; filter: drop-shadow(0 24px 40px #123a2040) }
  .lock { left: 640px; top: 180px; width: 515px; border-radius: 30px; box-shadow: 0 24px 50px #123a2040 }
  .tiles { left: 690px; top: 75px; display: grid; grid-template-columns: 224px 224px; gap: 16px }
  .tiles img { width: 224px; height: 232px; object-fit: cover; border-radius: 30px }
</style>
<div class="big"></div><div class="small"></div>
<div class="brand"><img src="${file("app-icon.png")}">Fawnly</div>
<div class="eyebrow">THE IPHONE WALKING GUIDE</div><h1>${title}</h1><p>${subtitle}</p><div class="site">getfawnly.com</div>
${Array.isArray(picture) ? `<div class="tiles">${picture.map((name) => `<img src="${file(name)}">`).join("")}</div>` : `<img class="${picture.startsWith("lock/") ? "lock" : "phone"}" src="${file(picture)}">`}`;

const only = process.argv.slice(2);
const tmp = mkdtempSync(path.join(os.tmpdir(), "cards-"));
for (const [name, card] of Object.entries(cards)) {
  if (only.length && !only.includes(name)) continue;
  const page = path.join(tmp, name + ".html"), shot = path.join(tmp, name + ".png");
  writeFileSync(page, html(card));
  await new Promise((resolve) => spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--virtual-time-budget=6000", `--user-data-dir=${path.join(tmp, "profile")}`, "--window-size=1200,630", `--screenshot=${shot}`,
    pathToFileURL(page).href], { stdio: "ignore" }).on("exit", resolve));
  if (!existsSync(shot)) throw new Error("Chrome did not draw " + name);
  await sharp(shot).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(path.join(images, "blog", name + "-og.png"));
  console.log(name);
}
