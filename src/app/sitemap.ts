import type { MetadataRoute } from "next";
import { paths } from "@/lib/routes";
import { base } from "@/lib/seo";
import { href } from "@/lib/i18n";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...paths().map((p) => p.path.join("/"))].flatMap((path) =>
    (["en", "bn"] as const).map((l) => ({ url: base + href(l, path) })),
  );
}
