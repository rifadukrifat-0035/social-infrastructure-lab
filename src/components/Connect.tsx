import { site } from "@/config/site";
import { Lang, t, local } from "@/lib/i18n";
import { read } from "@/lib/content";
import { Section, Card, PageHeader } from "./ui";
import { pending } from "./Core";
export function Connect({ l, join }: { l: Lang; join: boolean }) {
  const email = <a href={"mailto:" + site.pi.email}>{site.pi.email}</a>;
  if (!join)
    return (
      <>
        <PageHeader>{t(l, "Contact", "যোগাযোগ")}</PageHeader>
        <Section title={t(l, "Lab office", "ল্যাব অফিস")}>
          <address>
            {site.department}
            <br />
            {site.university}
            <br />
            {site.address}
          </address>
          <p>{email}</p>
          <p>
            <a href={site.universityUrl}>
              {t(l, "University website", "বিশ্ববিদ্যালয়ের ওয়েবসাইট")}
            </a>
          </p>
        </Section>
        <Section
          title={t(
            l,
            "Partners and collaborators",
            "সহযোগী প্রতিষ্ঠান ও গবেষক",
          )}
        >
          <p>{pending(l)}</p>
        </Section>
      </>
    );
  const positions = read("positions");
  return (
    <>
      <PageHeader>{t(l, "Join Us", "যোগ দিন")}</PageHeader>
      <Section title={t(l, "Open positions", "বর্তমান সুযোগ")}>
        {positions.length ? (
          positions.map((p) => (
            <Card key={p.slug}>
              <h3>{local(l, p.title, p.titleBn)}</h3>
              <p>{local(l, p.body, p.bodyBn)}</p>
              {p.deadline && (
                <p>
                  {t(l, "Deadline", "শেষ তারিখ")} · {p.deadline}
                </p>
              )}
            </Card>
          ))
        ) : (
          <p>
            {t(
              l,
              "No open positions are currently listed.",
              "বর্তমানে কোনো শূন্যপদ তালিকাভুক্ত নেই।",
            )}
          </p>
        )}
      </Section>
      <Section title={t(l, "Who can apply", "কারা আবেদন করতে পারবেন")}>
        <p>{pending(l)}</p>
      </Section>
      <Section title={t(l, "How to apply", "আবেদন প্রক্রিয়া")}>
        <p>
          {t(
            l,
            "For application instructions, contact the lab office at",
            "আবেদন সংক্রান্ত নির্দেশনার জন্য ল্যাব অফিসে ইমেইল করুন",
          )}{" "}
          {email}.
        </p>
      </Section>
      <Section title={t(l, "Frequently asked questions", "সাধারণ প্রশ্ন")}>
        <p>{pending(l)}</p>
      </Section>
    </>
  );
}
