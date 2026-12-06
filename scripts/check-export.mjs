// Check every local page, asset, and same-page anchor referenced by exported HTML.
import fs from "node:fs";
import path from "node:path";
const root = "out",
  base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const missing = new Set();
function scan(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) {
      scan(file);
      continue;
    }
    if (!file.endsWith(".html")) continue;
    const html = fs.readFileSync(file, "utf8");
    for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const link = match[1].replaceAll("&amp;", "&");
      if (link.startsWith("#")) {
        if (link.length > 1 && !html.includes('id="' + link.slice(1) + '"'))
          missing.add(file + " → " + link);
        continue;
      }
      const url = new URL(
        link,
        "https://local.invalid" + base + "/" + path.relative(root, file),
      );
      if (url.origin !== "https://local.invalid") continue;
      if (
        base &&
        !(url.pathname === base || url.pathname.startsWith(base + "/"))
      ) {
        missing.add(file + " → " + link);
        continue;
      }
      const target = path.join(
        root,
        decodeURIComponent(url.pathname.slice(base.length)),
      );
      if (
        !fs.existsSync(target) ||
        (fs.statSync(target).isDirectory() &&
          !fs.existsSync(path.join(target, "index.html")))
      )
        missing.add(file + " → " + link);
    }
  }
}
scan(root);
if (missing.size) throw Error([...missing].join("\n"));
console.log("Exported internal links and assets passed.");
