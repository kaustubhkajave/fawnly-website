// Tells Bing (and other IndexNow engines) that pages changed. Run after a deploy is live:
//   npm run build && npm run indexnow            -> every URL in out/sitemap.xml
//   npm run indexnow -- https://getfawnly.com/blog/new-post/   -> just these URLs
import { readFileSync } from "node:fs";

const host = "getfawnly.com";
const key = "3615b4bdb7e039d835d635ef7b7b34ee"; // must match public/3615b4bdb7e039d835d635ef7b7b34ee.txt

const paths = process.argv.slice(2);
const urlList = paths.length
  ? paths.map((path) => new URL(path, "https://" + host).href)
  : [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: "https://" + host + "/" + key + ".txt", urlList }),
});

console.log("IndexNow " + response.status + " " + response.statusText + " for " + urlList.length + " URL(s)");
if (!response.ok) process.exitCode = 1;
