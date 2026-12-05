import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// Content lives in /content/<collection>/<slug>.mdx (or .md).
// Files are read synchronously so every page is prerendered at build time.

const CONTENT_DIR = path.join(process.cwd(), "content");

export type ProjectMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO yyyy-mm-dd
  role?: string;
  tags: string[];
  link?: string;
  cover?: string; // optional image path, e.g. /images/projects/vitafit.jpg
  coverAlt?: string;
  featured: boolean;
  draft: boolean;
};

export type JournalMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  draft: boolean;
  readingTime: number; // minutes
};

export type Entry<T> = { meta: T; body: string };

type Collection = "projects" | "journal";

function toISODate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && value) return value.slice(0, 10);
  return "1970-01-01";
}

function toStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.map(String) : [];
}

function readCollection(collection: Collection) {
  const dir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file) && !file.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      return { slug: file.replace(/\.mdx?$/, ""), data, body: content };
    });
}

// Drafts are visible in `next dev` but excluded from production builds.
const showDrafts = process.env.NODE_ENV !== "production";

function byNewest<T extends { meta: { date: string } }>(a: T, b: T) {
  return b.meta.date.localeCompare(a.meta.date);
}

export function getProjects(): Entry<ProjectMeta>[] {
  return readCollection("projects")
    .map(({ slug, data, body }) => ({
      body,
      meta: {
        slug,
        title: String(data.title ?? slug),
        summary: String(data.summary ?? ""),
        date: toISODate(data.date),
        role: data.role ? String(data.role) : undefined,
        tags: toStringArray(data.tags),
        link: data.link ? String(data.link) : undefined,
        cover: data.cover ? String(data.cover) : undefined,
        coverAlt: data.coverAlt ? String(data.coverAlt) : undefined,
        featured: Boolean(data.featured),
        draft: Boolean(data.draft),
      },
    }))
    .filter((entry) => showDrafts || !entry.meta.draft)
    .sort(byNewest);
}

export function getJournal(): Entry<JournalMeta>[] {
  return readCollection("journal")
    .map(({ slug, data, body }) => ({
      body,
      meta: {
        slug,
        title: String(data.title ?? slug),
        summary: String(data.summary ?? ""),
        date: toISODate(data.date),
        tags: toStringArray(data.tags),
        draft: Boolean(data.draft),
        readingTime: Math.max(1, Math.round(body.split(/\s+/).length / 220)),
      },
    }))
    .filter((entry) => showDrafts || !entry.meta.draft)
    .sort(byNewest);
}

export function getProject(slug: string) {
  return getProjects().find((entry) => entry.meta.slug === slug);
}

export function getJournalEntry(slug: string) {
  return getJournal().find((entry) => entry.meta.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
