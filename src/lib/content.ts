import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const ProjectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  detail: z.string().optional(),
  role: z.string(),
  year: z.string(),
  status: z.enum(["active", "shipped", "archived"]),
  featured: z.boolean().default(false),
  order: z.number(),
  tags: z.array(z.string()).default([]),
  links: z
    .object({ repo: z.url().optional(), site: z.url().optional() })
    .default({}),
  /** Base path of a pre-sized image: `${cover}-640.avif` etc. (see scripts/optimize-images.mjs) */
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  tone: z.enum(["sky", "mint", "lilac", "peach", "butter"]).default("sky"),
});

export type Project = z.infer<typeof ProjectSchema> & { slug: string; body: string };

const DIR = path.join(process.cwd(), "content", "projects");

export function getProjects(): Project[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(readFileSync(path.join(DIR, file), "utf8"));
      const parsed = ProjectSchema.safeParse(data);
      if (!parsed.success) {
        throw new Error(`Invalid frontmatter in content/projects/${file}:\n${z.prettifyError(parsed.error)}`);
      }
      if (parsed.data.cover && !parsed.data.coverAlt) {
        throw new Error(`content/projects/${file}: "cover" needs "coverAlt"`);
      }
      return { ...parsed.data, slug: file.replace(/\.mdx$/, ""), body: content.trim() };
    })
    .filter((p) => p.status !== "archived")
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order);
}
