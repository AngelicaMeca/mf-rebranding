"use client";

import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

/**
 * Renderiza el contenido Markdown de los artículos de Strapi con la
 * estética de MetricFlow (tipografía clara, acentos de marca, código y
 * tablas legibles). Cada elemento se mapea a clases de Tailwind para no
 * depender del plugin de typography.
 */

const COMPONENTS: Components = {
  h1: ({ id, children }) => (
    <h1
      id={id}
      className="mt-12 mb-5 scroll-mt-28 text-3xl font-bold tracking-tight text-white sm:text-4xl"
    >
      {children}
    </h1>
  ),
  h2: ({ id, children }) => (
    <h2
      id={id}
      className="mt-12 mb-4 scroll-mt-28 border-l-2 border-brand-400 pl-4 text-2xl font-bold tracking-tight text-white sm:text-3xl"
    >
      {children}
    </h2>
  ),
  h3: ({ id, children }) => (
    <h3 id={id} className="mt-9 mb-3 scroll-mt-28 text-xl font-semibold text-white sm:text-2xl">
      {children}
    </h3>
  ),
  h4: ({ id, children }) => (
    <h4 id={id} className="mt-7 mb-2 scroll-mt-28 text-lg font-semibold text-brand-100">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="my-5 text-base leading-8 text-slate-300">{children}</p>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium text-brand-300 underline decoration-brand-400/40 underline-offset-4 transition-colors hover:text-brand-200"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="my-5 space-y-2.5 pl-1">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-5 list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-brand-300">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="relative pl-6 leading-7 text-slate-300 [ol>&]:pl-1">
      <span className="absolute left-0 top-3 hidden h-1.5 w-1.5 rounded-full bg-brand-400 [ul>&]:block" />
      {children}
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-6 rounded-r-xl border-l-4 border-brand-400 bg-white/5 px-5 py-3 italic text-slate-200">
      {children}
    </blockquote>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  code: ({ className, children }) => {
    const isBlock = /language-/.test(className ?? "");
    if (isBlock) {
      return <code className={`${className} text-sm`}>{children}</code>;
    }
    return (
      <code className="rounded-md border border-white/10 bg-white/10 px-1.5 py-0.5 text-sm text-brand-200">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-2xl border border-white/10 bg-canvas-soft p-5 text-sm leading-relaxed text-slate-200">
      {children}
    </pre>
  ),
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={typeof src === "string" ? src : ""}
      alt={alt ?? ""}
      className="my-8 w-full rounded-2xl border border-white/10"
      loading="lazy"
    />
  ),
  hr: () => <hr className="my-10 border-white/10" />,
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-white/5">{children}</thead>,
  th: ({ children }) => (
    <th className="border-b border-white/10 px-4 py-3 font-semibold text-white">{children}</th>
  ),
  td: ({ children }) => (
    <td className="border-b border-white/5 px-4 py-3 text-slate-300">{children}</td>
  ),
};

export default function Markdown({ content }: { content: string }) {
  return (
    <div className="max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={COMPONENTS}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
