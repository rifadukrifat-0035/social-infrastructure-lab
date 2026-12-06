import type { Metadata } from "next";
import { site } from "@/config/site";
import { Lang, href, local, title } from "./i18n";
import { read } from "./content";
export const base =
  (
    process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://rifadukrifat-0035.github.io"
  ).replace(/\/$/, "") +
  (process.env.NEXT_PUBLIC_BASE_PATH ?? "/social-infrastructure-lab");
export function metadata(l: Lang, path: string[] = []): Metadata {
  const [k, slug] = path,
    route = path.join("/");
  let label = k ? title(l, k) : site.labName;
  if (slug) {
    const record =
      k === "people"
        ? read("people").find((v) => v.slug === slug)
        : k === "news"
          ? read("news").find((v) => v.slug === slug)
          : read("projects").find((v) => v.slug === slug);
    if (record)
      label =
        k === "people" && slug === site.pi.slug
          ? site.pi.name
          : local(l, record.title, record.titleBn) || label;
  }
  const name = k ? label + " | " + site.labName : label,
    canonical = base + href(l, route);
  const description = [label, site.department, site.university].join(" · ");
  return {
    title: name,
    description,
    alternates: {
      canonical,
      languages: { en: base + href("en", route), bn: base + href("bn", route) },
    },
    openGraph: {
      title: name,
      description,
      url: canonical,
      type: "website",
      siteName: site.labName,
      locale: l === "bn" ? "bn_BD" : "en_US",
    },
    icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/favicon.svg" },
  };
}
export function Structured({ person = false }: { person?: boolean }) {
  const org = {
    "@type": "Organization",
    "@id": base + "/#organization",
    name: site.labName,
    url: base + "/",
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: site.university,
    },
  };
  const obj = person
    ? {
        "@type": "Person",
        name: site.pi.name,
        jobTitle: site.pi.designation,
        url: base + href("en", "people/" + site.pi.slug),
        affiliation: org,
      }
    : org;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...obj,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
