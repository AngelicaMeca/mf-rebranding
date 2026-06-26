import { Mail, PenLine } from "lucide-react";
import type { StrapiAuthor } from "@/lib/strapi";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/** Tarjeta de autor mostrada al pie del artículo. */
export default function AuthorCard({ author }: { author: StrapiAuthor | null }) {
  if (!author) return null;

  return (
    <aside className="glass mt-14 rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-electric-600 text-xl font-bold text-canvas shadow-[0_0_24px_-6px_rgba(34,211,238,0.7)]">
          {initials(author.name) || <PenLine className="h-6 w-6" />}
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
            <PenLine className="h-3.5 w-3.5" />
            Escrito por
          </p>
          <p className="mt-1 text-lg font-bold text-white">{author.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            {author.description ?? "Parte del equipo de contenidos de MetricFlow."}
          </p>
          {author.email && (
            <a
              href={`mailto:${author.email}`}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 transition-colors hover:text-brand-200"
            >
              <Mail className="h-4 w-4" />
              {author.email}
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
