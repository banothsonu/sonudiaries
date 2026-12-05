import Link from "next/link";
import { formatDate, type JournalMeta, type ProjectMeta } from "@/lib/content";

export function ProjectList({ projects }: { projects: ProjectMeta[] }) {
  return (
    <ul className="border-t border-ink">
      {projects.map((project, i) => (
        <li key={project.slug} className="border-b border-line">
          <Link
            href={`/projects/${project.slug}`}
            className="group grid gap-3 py-8 sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:gap-8"
          >
            <span className="text-sm text-stone tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="block font-serif text-3xl tracking-tight transition-[font-style] group-hover:italic sm:text-4xl">
                {project.title}
              </span>
              <span className="mt-2 block max-w-xl leading-relaxed text-stone">{project.summary}</span>
            </span>
            <span className="flex flex-wrap gap-2 sm:justify-end">
              {project.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-stone">
                  {tag}
                </span>
              ))}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function JournalList({ entries }: { entries: JournalMeta[] }) {
  return (
    <ul className="border-t border-ink">
      {entries.map((entry) => (
        <li key={entry.slug} className="border-b border-line">
          <Link
            href={`/journal/${entry.slug}`}
            className="group grid gap-2 py-7 sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <time dateTime={entry.date} className="text-sm text-stone tabular-nums">
              {formatDate(entry.date)}
            </time>
            <span>
              <span className="block font-serif text-2xl tracking-tight group-hover:italic sm:text-3xl">
                {entry.title}
              </span>
              <span className="mt-2 block max-w-2xl leading-relaxed text-stone">{entry.summary}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
