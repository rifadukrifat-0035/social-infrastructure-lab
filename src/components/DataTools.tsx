"use client";
import dynamic from "next/dynamic";
import { Lang, t } from "@/lib/i18n";
import { Section, PageHeader } from "./ui";
const MapView = dynamic(() => import("./MapView"), { ssr: false });
export function DataTools({ l }: { l: Lang }) {
  const base =
    (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/data/pabna-sample.";
  return (
    <>
      <PageHeader>{t(l, "Data & Tools", "ডেটা ও টুলস")}</PageHeader>
      <Section
        title={t(l, "Pabna town sample map", "পাবনা শহরের নমুনা মানচিত্র")}
      >
        <p className="notice">
          {t(
            l,
            "SAMPLE DATA - replace with surveyed data",
            "নমুনা ডেটা — জরিপের তথ্য দিয়ে প্রতিস্থাপন করুন",
          )}
        </p>
        <p>
          {t(
            l,
            "The locations and names are synthetic.",
            "পয়েন্টগুলোর অবস্থান ও নাম কৃত্রিম।",
          )}
        </p>
        <MapView l={l} />
      </Section>
      <Section title={t(l, "Datasets", "ডেটাসেট")}>
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                {[
                  ["Dataset", "ডেটাসেট"],
                  ["Source / survey date", "উৎস / জরিপের তারিখ"],
                  ["License", "লাইসেন্স"],
                  ["Download", "ডাউনলোড"],
                ].map(([a, b]) => (
                  <th scope="col" key={a}>
                    {t(l, a, b)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  {t(l, "Pabna sample points", "পাবনার নমুনা পয়েন্ট")}
                </th>
                <td>{t(l, "Synthetic / no survey", "কৃত্রিম / জরিপ হয়নি")}</td>
                <td>CC0-1.0</td>
                <td>
                  <a download href={base + "geojson"}>
                    GeoJSON
                  </a>{" "}
                  ·{" "}
                  <a download href={base + "csv"}>
                    CSV
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
      <Section title={t(l, "Data & Methods", "ডেটা ও পদ্ধতি")}>
        <p>
          {t(
            l,
            "Add a WGS84 GeoJSON point collection and matching CSV to public/data/. Include name, category, source, survey_date and license. Record collection methods and permissions, then update the map source and download table.",
            "public/data/ ফোল্ডারে WGS84 স্থানাঙ্কের GeoJSON পয়েন্ট ও সমতুল্য CSV যোগ করুন। name, category, source, survey_date ও license লিখুন। সংগ্রহপদ্ধতি ও ব্যবহারের অনুমতি নথিভুক্ত করে মানচিত্রের উৎস ও ডাউনলোড টেবিল হালনাগাদ করুন।",
          )}
        </p>
      </Section>
    </>
  );
}
