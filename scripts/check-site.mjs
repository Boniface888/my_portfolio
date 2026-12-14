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
  for (const [, value] of html.matchAll(/\s(?:href|src)=["']([^"']+)["']/g)) {
    if (!value.startsWith("/") && !value.startsWith(origin + "/")) continue;
    const url = new URL(value, origin);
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
