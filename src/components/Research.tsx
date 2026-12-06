import Link from "next/link";
import { Lang, t, local, href } from "@/lib/i18n";
import { read } from "@/lib/content";
import { Section, PageHeader, Badge, Card } from "./ui";
import { Publications, Projects } from "./Catalogs";
export function Research({
  l,
  k,
  slug,
}: {
  l: Lang;
  k: string;
  slug?: string;
}) {
  if (k === "publications")
    return (
      <>
        <PageHeader>{t(l, "Publications", "প্রকাশনা")}</PageHeader>
        <Publications l={l} rows={read("publications")} />
      </>
    );
  if (k === "research") {
    const rows = read("projects"),
      r = rows.find((v) => v.slug === slug);
    return r ? (
      <>
        <PageHeader>{local(l, r.title, r.titleBn)}</PageHeader>
        <Section title={t(l, "Project details", "প্রকল্পের বিবরণ")}>
          <Badge>{r.status}</Badge>
          {r.period && (
            <p>
              {r.period} ·{" "}
              {t(
                l,
                "Current status needs verification",
                "বর্তমান অবস্থা যাচাই বাকি",
              )}
            </p>
          )}
          <p>{r.funder}</p>
          <p>
            {local(l, r.body, r.bodyBn) ||
              t(l, "Project summary pending.", "প্রকল্পের সারাংশ সংযোজন বাকি।")}
          </p>
        </Section>
      </>
    ) : (
      <>
        <PageHeader>{t(l, "Research projects", "গবেষণা প্রকল্প")}</PageHeader>
        <Projects l={l} rows={rows} />
      </>
    );
  }
  const posts = read("news").sort((a, b) =>
      (b.date || "").localeCompare(a.date || ""),
    ),
    post = posts.find((v) => v.slug === slug);
  return post ? (
    <>
      <PageHeader>{local(l, post.title, post.titleBn)}</PageHeader>
      <Badge>{post.category}</Badge>
      <p>{post.date}</p>
      <p>{local(l, post.body, post.bodyBn)}</p>
    </>
  ) : (
    <>
      <PageHeader>{t(l, "News & Events", "সংবাদ ও অনুষ্ঠান")}</PageHeader>
      {posts.map((v) => (
        <Card key={v.slug}>
          <Badge>{v.category}</Badge>
          <h2>
            <Link href={href(l, "news/" + v.slug)}>
              {local(l, v.title, v.titleBn)}
            </Link>
          </h2>
          <p>{v.date}</p>
        </Card>
      ))}
    </>
  );
}
