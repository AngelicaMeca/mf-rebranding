"use client";

import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import type { Article, StrapiCategory } from "@/lib/strapi";
import ArticleCard from "./ArticleCard";

/**
 * Listado de artículos con filtro por categoría (cliente).
 * Recibe los datos ya resueltos en el servidor para evitar fetches en cliente.
 */
export default function BlogList({
  articles,
  categories,
}: {
  articles: Article[];
  categories: StrapiCategory[];
}) {
  const [active, setActive] = useState<string>("all");

  const filtered = useMemo(() => {
    if (active === "all") return articles;
    return articles.filter((a) => a.category?.slug === active);
  }, [active, articles]);

  const filters = [{ name: "Todas", slug: "all" }, ...categories];

  return (
    <div>
      {/* Filtros de categoría */}
      <div className="mb-12 flex flex-wrap gap-2.5">
        {filters.map((cat) => {
          const isActive = active === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActive(cat.slug)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "border-brand-400/60 bg-brand-400/15 text-brand-200"
                  : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200"
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="glass flex flex-col items-center justify-center rounded-3xl px-6 py-20 text-center">
          <SearchX className="mb-4 h-10 w-10 text-slate-500" />
          <p className="text-lg font-semibold text-white">Sin artículos en esta categoría</p>
          <p className="mt-1 text-sm text-slate-400">Prueba con otra categoría o vuelve más tarde.</p>
        </div>
      )}
    </div>
  );
}
