export type Lang = "en" | "bn";
export const navigation = {
  "": ["Home", "প্রচ্ছদ"],
  about: ["About", "পরিচিতি"],
  research: ["Research", "গবেষণা"],
  publications: ["Publications", "প্রকাশনা"],
  people: ["People", "গবেষক"],
  "data-tools": ["Data & Tools", "ডেটা ও টুলস"],
  news: ["News & Events", "সংবাদ ও অনুষ্ঠান"],
  "join-us": ["Join Us", "যোগ দিন"],
  contact: ["Contact", "যোগাযোগ"],
};
export function t(l: Lang, en: string, bn: string) {
  return l === "bn" ? bn : en;
}
export function href(l: Lang, slug = "") {
  return (l === "bn" ? "/bn" : "") + "/" + (slug ? slug + "/" : "");
}
export function title(l: Lang, slug: string) {
  const entry = navigation[slug as keyof typeof navigation];
  return entry?.[l === "bn" ? 1 : 0] || slug;
}
export function local(l: Lang, en: string | null, bn?: string) {
  return (l === "bn" && bn) || en;
}
