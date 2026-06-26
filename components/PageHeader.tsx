import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import FluidBackground from "./FluidBackground";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
};

/**
 * Cabecera estándar para las páginas internas (no-home).
 * Incluye el padding superior necesario por el Navbar fijo, un breadcrumb
 * accesible y el fondo fluido de la marca.
 */
export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden px-4 pb-12 pt-32 sm:px-6 lg:px-8 lg:pt-40">
      <FluidBackground variant="soft" />

      <div className="mx-auto max-w-4xl">
        <nav aria-label="Migas de pan" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
            <li>
              <Link href="/" className="transition-colors hover:text-brand-300">
                Inicio
              </Link>
            </li>
            {breadcrumbs?.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-4 w-4 text-slate-600" />
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-brand-300">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-slate-300">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-glow-pulse" />
            {eyebrow}
          </span>
        )}

        <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
          {title}
        </h1>

        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">{description}</p>
        )}

        {children}
      </div>
    </section>
  );
}
