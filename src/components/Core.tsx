import Link from "next/link";
import { site } from "@/config/site";
import { Lang, t, href, local } from "@/lib/i18n";
import { read } from "@/lib/content";
import { Card, Section, PageHeader, Button } from "./ui";
const pi = site.pi;
export function pending(l: Lang) {
  return t(
    l,
    "Placeholder — awaiting lab content.",
    "স্থানধারক — ল্যাবের তথ্য সংযোজন বাকি।",
  );
}
export function List({ rows }: { rows: string[] }) {
  return (
    <ul className="items">
      {rows.map((v) => (
        <li key={v}>{v}</li>
      ))}
    </ul>
  );
}
export function Home({ l }: { l: Lang }) {
  const news = read("news")
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 3);
  return (
    <>
      <header className="hero">
        <p className="eyebrow">{site.department}</p>
        <h1>{site.labName}</h1>
        <p>
          {t(l, "Tagline", "ট্যাগলাইন")} · {site.tagline || pending(l)}
        </p>
        <div className="actions">
          <Button to={href(l, "research")}>{t(l, "Research", "গবেষণা")}</Button>
          <Link href={href(l, "join-us")}>{t(l, "Join Us", "যোগ দিন")} →</Link>
        </div>
      </header>
      <Section title={t(l, "Research themes", "গবেষণার ক্ষেত্র")}>
        <div className="gridcards">
          {[1, 2, 3].map((n) => (
            <Card key={n}>
              <h3>
                {t(l, "Theme", "বিষয়")} {n}
              </h3>
              <p>{pending(l)}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section title={t(l, "Featured projects", "নির্বাচিত প্রকল্প")}>
        <div className="gridcards">
          {read("projects")
            .slice(0, 3)
            .map((v) => (
              <Card key={v.slug}>
                <Link href={href(l, "research/" + v.slug)}>
                  {local(l, v.title, v.titleBn)}
                </Link>
              </Card>
            ))}
        </div>
      </Section>
      <Section title={t(l, "Latest news", "সাম্প্রতিক সংবাদ")}>
        {news.length
          ? news.map((v) => (
              <p key={v.slug}>
                <Link href={href(l, "news/" + v.slug)}>
                  {local(l, v.title, v.titleBn)}
                </Link>
              </p>
            ))
          : t(l, "No posts yet.", "এখনো কোনো সংবাদ নেই।")}
      </Section>
      <Section title={t(l, "Principal investigator", "প্রধান গবেষক")}>
        <Card>
          <h3>
            <Link href={href(l, "people/" + pi.slug)}>{pi.name}</Link>
          </h3>
          <p>
            {pi.designation} · {site.department}
          </p>
        </Card>
      </Section>
    </>
  );
}
export function About({ l }: { l: Lang }) {
  return (
    <>
      <PageHeader>{t(l, "About the lab", "ল্যাব পরিচিতি")}</PageHeader>
      <Section
        title={t(l, "What is social infrastructure?", "সামাজিক অবকাঠামো কী?")}
      >
        <p>
          {t(
            l,
            "Social infrastructure includes the facilities and networks that support social life, from schools and health centres to community facilities and public spaces.",
            "বিদ্যালয়, স্বাস্থ্যকেন্দ্র, কমিউনিটি সেন্টার ও জনপরিসরসহ যেসব প্রতিষ্ঠান, স্থান ও নেটওয়ার্ক সামাজিক জীবনকে সহায়তা করে, সেগুলো সামাজিক অবকাঠামোর অংশ।",
          )}
        </p>
      </Section>
      <Section title={site.department}>
        <p>
          {site.university} · {site.address}
        </p>
      </Section>
      {[
        ["Mission", "লক্ষ্য"],
        ["Vision", "রূপকল্প"],
        ["Objectives", "উদ্দেশ্য"],
      ].map(([a, b]) => (
        <Section key={a} title={t(l, a, b)}>
          <p>{pending(l)}</p>
        </Section>
      ))}
    </>
  );
}
function Portrait({
  l,
  name,
  photo,
}: {
  l: Lang;
  name: string;
  photo: string | null;
}) {
  if (photo)
    return (
      <img
        className="avatar"
        alt={name}
        src={
          photo.startsWith("/")
            ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + photo
            : photo
        }
      />
    );
  return (
    <span
      role="img"
      className="avatar"
      aria-label={t(l, "Photo placeholder for ", "ছবির স্থানধারক · ") + name}
    >
      {name
        .split(" ")
        .map((word) => word[0])
        .slice(-2)
        .join("")}
    </span>
  );
}
export function People({ l, slug }: { l: Lang; slug?: string }) {
  const people = read("people");
  const groupLabels = {
    pi: t(l, "Principal investigator", "প্রধান গবেষক"),
    member: t(l, "Members", "সদস্য"),
    alumni: t(l, "Alumni", "প্রাক্তন সদস্য"),
  };
  const person = people.find((p) => p.slug === slug);
  if (!person)
    return (
      <>
        <PageHeader>{t(l, "People", "গবেষক")}</PageHeader>
        {(Object.keys(groupLabels) as (keyof typeof groupLabels)[]).map((k) => (
          <Section key={k} title={groupLabels[k]}>
            <div className="gridcards">
              {people
                .filter((p) => p.group === k)
                .map((p) => (
                  <Card key={p.slug}>
                    <Portrait
                      l={l}
                      name={k === "pi" ? pi.name : p.title}
                      photo={p.photo}
                    />
                    <h3>
                      <Link href={href(l, "people/" + p.slug)}>
                        {k === "pi" ? pi.name : p.title}
                      </Link>
                    </h3>
                    <p>
                      {k === "pi" ? pi.designation : p.role}{" "}
                      {k !== "pi" &&
                        p.needsVerification &&
                        t(l, "(role to be confirmed)", "(পদবি যাচাই বাকি)")}
                    </p>
                  </Card>
                ))}
            </div>
            {!people.some((p) => p.group === k) &&
              t(l, "No profiles listed.", "কোনো প্রোফাইল তালিকাভুক্ত নেই।")}
          </Section>
        ))}
      </>
    );
  const isPI = person.group === "pi",
    name = isPI ? pi.name : person.title;
  return (
    <>
      <PageHeader>{name}</PageHeader>
      <div className="profile">
        <Portrait l={l} name={name} photo={person.photo} />
        <div>
          <p>
            {isPI ? pi.credentials : person.role}
            {!isPI &&
              person.needsVerification &&
              t(l, " (role to be confirmed)", " (পদবি যাচাই বাকি)")}
          </p>
          <p>
            {isPI
              ? pi.designation + " · " + site.department
              : local(l, person.body, person.bodyBn)}
          </p>
        </div>
      </div>
      {isPI && <p>{pi.profile.bio}</p>}
      <Section title={t(l, "Research interests", "গবেষণার আগ্রহ")}>
        <List rows={isPI ? pi.profile.interests : person.interests} />
      </Section>
      {isPI ? (
        <>
          {[
            [t(l, "Education", "শিক্ষা"), pi.profile.education],
            [t(l, "Experience", "কর্মজীবন"), pi.profile.experience],
            [t(l, "Awards", "পুরস্কার"), pi.profile.awards],
            [t(l, "Courses taught", "পাঠদান"), pi.profile.courses],
            [
              t(l, "Thesis supervision", "থিসিস তত্ত্বাবধান"),
              pi.profile.theses,
            ],
          ].map(([label, rows]) => (
            <Section title={label as string} key={label as string}>
              <List rows={rows as string[]} />
            </Section>
          ))}
          {(["ongoing", "completed"] as const).map((s) => (
            <Section
              key={s}
              title={
                s === "ongoing"
                  ? t(
                      l,
                      "Active projects · status to verify",
                      "চলমান প্রকল্প · অবস্থা যাচাই বাকি",
                    )
                  : t(l, "Previous projects", "পূর্ববর্তী প্রকল্প")
              }
            >
              <ul className="items">
                {read("projects")
                  .filter((v) => v.status === s)
                  .map((v) => (
                    <li key={v.slug}>
                      <Link href={href(l, "research/" + v.slug)}>
                        {v.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </Section>
          ))}
          <Section title={t(l, "Publications", "প্রকাশনা")}>
            <Link href={href(l, "publications")}>
              {t(l, "Browse publications", "প্রকাশনা দেখুন")}
            </Link>
          </Section>
        </>
      ) : null}
      {Object.values(
        isPI
          ? {
              Scholar: pi.scholar,
              ResearchGate: pi.researchgate,
              ORCID: pi.orcid,
              LinkedIn: pi.linkedin,
            }
          : person.links,
      ).some(Boolean) && (
        <Section title={t(l, "Profile links", "প্রোফাইল লিংক")}>
          <div className="actions">
            {Object.entries(
              isPI
                ? {
                    Scholar: pi.scholar,
                    ResearchGate: pi.researchgate,
                    ORCID: pi.orcid,
                    LinkedIn: pi.linkedin,
                  }
                : person.links,
            )
              .filter(([, url]) => url)
              .map(([label, url]) => (
                <a key={label} href={url}>
                  {label}
                </a>
              ))}
          </div>
        </Section>
      )}
    </>
  );
}
