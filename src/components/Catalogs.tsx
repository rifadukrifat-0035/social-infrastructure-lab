"use client";
import { useState } from "react";
import Link from "next/link";
import type { Publication, Project } from "@/lib/content";
import { site } from "@/config/site";
import { Lang, href, t, local } from "@/lib/i18n";
import { Card, Badge } from "./ui";
function Filter({
  label,
  value,
  options,
  all,
  set,
}: {
  label: string;
  value: string;
  options: string[];
  all: string;
  set: (s: string) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => set(e.target.value)}>
        <option value="">{all}</option>
        {options.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
}
function unique(values: (string | null)[]) {
  return Array.from(new Set(values.filter((v): v is string => !!v))).sort();
}
export function Projects({ l, rows }: { l: Lang; rows: Project[] }) {
  const [status, setStatus] = useState(""),
    [theme, setTheme] = useState("");
  const unknown = t(l, "Unspecified", "অনির্দিষ্ট"),
    all = t(l, "All", "সব"),
    visible = rows.filter(
      (r) =>
        (!status || r.status === status) &&
        (!theme || (r.theme || unknown) === theme),
    );
  return (
    <>
      <div className="filters">
        <Filter
          label={t(l, "Status", "অবস্থা")}
          value={status}
          set={setStatus}
          options={["ongoing", "planned", "completed"]}
          all={all}
        />
        <Filter
          label={t(l, "Theme", "বিষয়")}
          value={theme}
          set={setTheme}
          options={unique(rows.map((r) => r.theme || unknown))}
          all={all}
        />
      </div>
      <div className="gridcards">
        {visible.map((r) => (
          <Card key={r.slug}>
            <Badge>{r.status}</Badge>
            <h2>
              <Link href={href(l, "research/" + r.slug)}>
                {local(l, r.title, r.titleBn)}
              </Link>
            </h2>
            {r.period && (
              <p>
                {r.period} ·{" "}
                {t(l, "Status needs verification", "অবস্থা যাচাই বাকি")}
              </p>
            )}
          </Card>
        ))}
      </div>
      {!visible.length &&
        t(l, "No matching projects.", "কোনো প্রকল্প পাওয়া যায়নি।")}
    </>
  );
}
function citation(r: Publication) {
  return [
    r.authors?.join(", "),
    r.year,
    r.title,
    r.venue,
    r.details,
    r.doi && "https://doi.org/" + r.doi,
  ]
    .filter(Boolean)
    .join(". ");
}
export function Publications({ l, rows }: { l: Lang; rows: Publication[] }) {
  const [query, search] = useState(""),
    [year, setYear] = useState(""),
    [type, setType] = useState(""),
    [q, setQ] = useState(""),
    [feedback, setFeedback] = useState("");
  const all = t(l, "All", "সব"),
    unknown = t(l, "Unknown", "অজানা"),
    surname = site.pi.name.split(" ").pop();
  const visible = rows.filter(
    (r) =>
      (!year || (r.year || unknown) === year) &&
      (!type || r.type === type) &&
      (!q || (r.quartile || unknown) === q) &&
      [r.title, r.venue, r.publisher, r.doi, site.pi.name, r.authors?.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const years = [
    ...unique(visible.map((r) => r.year)).reverse(),
    ...(visible.some((r) => !r.year) ? [unknown] : []),
  ];
  async function copy(r: Publication) {
    try {
      await navigator.clipboard.writeText(citation(r));
      setFeedback(t(l, "Copied", "কপি হয়েছে") + " · " + r.title);
    } catch {
      setFeedback(citation(r));
    }
  }
  return (
    <>
      <div className="filters">
        <label>
          {t(l, "Search publications", "প্রকাশনা খুঁজুন")}
          <input
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <Filter
          label={t(l, "Year", "সাল")}
          value={year}
          set={setYear}
          options={[...unique(rows.map((r) => r.year)).reverse(), unknown]}
          all={all}
        />
        <Filter
          label={t(l, "Type", "ধরন")}
          value={type}
          set={setType}
          options={unique(rows.map((r) => r.type))}
          all={all}
        />
        <Filter
          label={t(l, "Quartile", "কোয়ার্টাইল")}
          value={q}
          set={setQ}
          options={[...unique(rows.map((r) => r.quartile)), unknown]}
          all={all}
        />
      </div>
      <p role="status">
        {visible.length} {t(l, "records", "টি প্রকাশনা")}
      </p>
      <p role="status">{feedback}</p>
      {years.map((y) => (
        <section className="section" key={y}>
          <h2>{y === unknown ? t(l, "Year unknown", "সাল অজানা") : y}</h2>
          {visible
            .filter((r) => (r.year || unknown) === y)
            .map((r) => (
              <article className="entry" key={r.slug}>
                <p>
                  {r.type} {r.quartile && " · " + r.quartile}
                </p>
                <h3>{r.title}</h3>
                <p>
                  {r.authors ? (
                    r.authors.map((a, i) => (
                      <span key={i}>
                        {i ? ", " : ""}
                        {a === surname || a === site.pi.name ? (
                          <strong>{a}</strong>
                        ) : (
                          a
                        )}
                      </span>
                    ))
                  ) : (
                    <>
                      <strong>{site.pi.name}</strong> ·{" "}
                      {t(
                        l,
                        "Full author list pending",
                        "সম্পূর্ণ লেখকতালিকা যাচাই বাকি",
                      )}
                    </>
                  )}
                </p>
                <p>
                  {[r.venue, r.publisher, r.details]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <div className="actions">
                  {r.doi && (
                    <a href={"https://doi.org/" + r.doi}>DOI · {r.doi}</a>
                  )}
                  <button onClick={() => copy(r)}>
                    {t(l, "Copy citation", "সাইটেশন কপি করুন")}
                  </button>
                </div>
              </article>
            ))}
        </section>
      ))}
    </>
  );
}
