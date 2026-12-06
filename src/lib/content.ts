import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
const base = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string(),
  titleBn: z.string().optional(),
  body: z.string().nullable().default(null),
  bodyBn: z.string().optional(),
  needsVerification: z.boolean(),
});
const nullable = z.string().nullable();
const schemas = {
  people: base.extend({
    group: z.enum(["pi", "member", "alumni"]),
    role: nullable,
    interests: z.array(z.string()),
    links: z.record(z.string().url()),
    photo: z.string().nullable().default(null),
  }),
  projects: base.extend({
    status: z.enum(["ongoing", "planned", "completed"]),
    theme: nullable,
    funder: nullable,
    period: nullable,
  }),
  publications: base.extend({
    year: nullable,
    type: z.enum(["Journal article", "Book chapter"]),
    authors: z.array(z.string()).nullable(),
    venue: nullable,
    quartile: nullable,
    doi: nullable,
    publisher: nullable,
    details: nullable,
  }),
  news: base.extend({
    category: z.enum(["news", "event", "award", "publication"]),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .nullable(),
  }),
  positions: base.extend({ deadline: nullable }),
};
type Collections = typeof schemas;
export function read<K extends keyof Collections>(
  kind: K,
): z.infer<Collections[K]>[] {
  const directory = path.join(process.cwd(), "content", kind);
  const values = fs
    .readdirSync(directory)
    .sort()
    .flatMap((file) => {
      const source = fs.readFileSync(path.join(directory, file), "utf8");
      if (file.endsWith(".json")) return JSON.parse(source);
      if (!file.endsWith(".md")) return [];
      const { data, content } = matter(source);
      return [{ ...data, body: content.trim() || null }];
    });
  const records = z.array(schemas[kind]).parse(values) as z.infer<
    Collections[K]
  >[];
  if (new Set(records.map((r) => r.slug)).size !== records.length)
    throw Error("Duplicate slug in " + kind);
  return records;
}
export type Project = z.infer<typeof schemas.projects>;
export type Publication = z.infer<typeof schemas.publications>;
