import Image from "next/image";
import Link from "next/link";
import { User, Calendar, ArrowRight } from "lucide-react";
import { type Article, coverUrl, formatDate } from "@/lib/strapi";

/** Tarjeta de artículo usada en el listado del blog y en el home. */
export default function ArticleCard({ article }: { article: Article }) {
  const img = coverUrl(article.cover);
  const href = `/blog/${article.slug}`;

  return (
    <article className="card-hover glass group overflow-hidden rounded-2xl">
      <Link href={href} className="block">
        <div className="relative h-48 overflow-hidden bg-canvas-soft">
          {img ? (
            <Image
              src={img}
              alt={article.cover?.alternativeText ?? article.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-electric-600/20" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-canvas/80 to-transparent" />
          {article.category && (
            <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-canvas/70 px-3 py-1 text-xs font-semibold text-brand-200 backdrop-blur-sm">
              {article.category.name}
            </span>
          )}
        </div>

        <div className="p-6">
          <h3 className="mb-3 line-clamp-2 text-lg font-bold text-white transition-colors group-hover:text-brand-300">
            {article.title}
          </h3>
          {article.description && (
            <p className="mb-5 line-clamp-3 text-sm text-slate-400">{article.description}</p>
          )}
          <div className="flex items-center justify-between text-xs text-slate-500">
            {article.author && (
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                {article.author.name}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formatDate(article.publishedAt)}
            </span>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition-all group-hover:gap-2.5">
            Leer artículo
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
