import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, User, Calendar, Clock, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
import ArticleCard from "@/components/ArticleCard";
import AuthorCard from "@/components/AuthorCard";
import TableOfContents from "@/components/TableOfContents";
import CTA from "@/components/CTA";
import FluidBackground from "@/components/FluidBackground";
import ShinyText from "@/components/ShinyText";
import {
  getArticle,
  getArticles,
  coverUrl,
  formatDate,
  readingTime,
} from "@/lib/strapi";
import { extractToc } from "@/lib/toc";

export const revalidate = 3600;

type Params = { slug: string };

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Artículo no encontrado — MetricFlow" };

  const img = coverUrl(article.cover);
  return {
    title: `${article.title} — MetricFlow`,
    description: article.description ?? undefined,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.description ?? undefined,
      type: "article",
      publishedTime: article.publishedAt,
      images: img ? [{ url: img }] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  const img = coverUrl(article.cover);
  const minutes = readingTime(article.content);
  const toc = extractToc(article.content);

  // Blogs relacionados: del mismo grupo (categoría), excluyendo el actual.
  const all = await getArticles();
  const related = article.category
    ? all
        .filter(
          (a) => a.slug !== article.slug && a.category?.slug === article.category?.slug,
        )
        .slice(0, 3)
    : [];

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        {/* Cabecera del artículo */}
        <header className="relative overflow-hidden px-4 pb-10 pt-32 sm:px-6 lg:px-8 lg:pt-40">
          <FluidBackground variant="soft" />
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-brand-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al blog
            </Link>

            {article.category && (
              <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
                <Tag className="h-3.5 w-3.5" />
                {article.category.name}
              </span>
            )}

            <h1 className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
              <ShinyText text={article.title} color="#ffffff" shineColor="#67e8f9" speed={3} />
            </h1>

            {article.description && (
              <p className="mt-5 text-lg leading-relaxed text-slate-400">{article.description}</p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm text-slate-400">
              {article.author && (
                <span className="flex items-center gap-2">
                  <User className="h-4 w-4 text-brand-300" />
                  {article.author.name}
                </span>
              )}
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand-300" />
                {formatDate(article.publishedAt)}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-brand-300" />
                {minutes} min de lectura
              </span>
            </div>
          </div>
        </header>

        {/* Portada */}
        {img && (
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="relative mx-auto aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10">
              <Image
                src={img}
                alt={article.cover?.alternativeText ?? article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 56rem"
                className="object-cover"
              />
            </div>
          </div>
        )}

        {/* Contenido + índice */}
        <article className="px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_15rem]">
            <div className="min-w-0 lg:max-w-3xl">
              {/* Índice colapsable en móvil */}
              {toc.length > 0 && (
                <details className="glass mb-8 rounded-2xl p-5 lg:hidden">
                  <summary className="cursor-pointer text-sm font-semibold text-white">
                    Índice del artículo
                  </summary>
                  <div className="mt-4">
                    <TableOfContents items={toc} />
                  </div>
                </details>
              )}

              <Markdown content={article.content} />
              <AuthorCard author={article.author} />
            </div>

            {/* Índice fijo en desktop */}
            {toc.length > 0 && (
              <aside className="hidden lg:block">
                <div className="sticky top-28">
                  <TableOfContents items={toc} />
                </div>
              </aside>
            )}
          </div>
        </article>

        {/* Relacionados */}
        {related.length > 0 && (
          <section className="border-t border-white/10 px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <h2 className="mb-2 text-2xl font-bold text-white sm:text-3xl">
                Blogs relacionados
              </h2>
              {article.category && (
                <p className="mb-10 text-slate-400">
                  Más artículos sobre{" "}
                  <span className="font-medium text-brand-300">{article.category.name}</span>.
                </p>
              )}
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {related.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </div>
          </section>
        )}

        <CTA />
      </main>
      <Footer />
    </>
  );
}
