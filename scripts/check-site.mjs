import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const base = "/my_portfolio/";
const origin = "https://boniface888.github.io";
const pages = readdirSync("dist", { recursive: true }).filter(p => p.endsWith(".html"));
if (!pages.includes("index.html")) throw Error("Missing homepage");
const errors = [];
for (const page of pages) {
  const html = readFileSync(join("dist", page), "utf8");
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(page + " lacks a title");
  const links = Array.from(html.matchAll(/\s(?:href|src)=["']([^"']+)["']/g), m => m[1]);
  const preview = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!preview?.startsWith(origin + base)) errors.push(page + " lacks a local social image URL");
  else links.push(preview);
  for (const value of links) {
    const url = new URL(value, origin + base + page.replaceAll("\\", "/"));
    if (url.origin !== origin) continue;
    const path = decodeURIComponent(url.pathname);
    const file = join("dist", path.slice(base.length));
    if (!path.startsWith(base) || !existsSync(file) ||
        (statSync(file).isDirectory() && !existsSync(join(file, "index.html")))) {
      errors.push(page + " links to " + path);
    }
  }
}
if (errors.length) throw Error(errors.join("\n"));
console.log("Checked " + pages.length + " pages");
