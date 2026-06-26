/**
 * Cliente de la API de Strapi (v5) para el blog de MetricFlow.
 *
 * La URL base se toma de `NEXT_PUBLIC_STRAPI_URL` (.env).
 * Strapi v5 devuelve los atributos "aplanados" (sin envoltorio `attributes`)
 * e incluye un `documentId` por entidad.
 */

const RAW_BASE = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://blog.getmetricflow.com/";
/** Base sin barra final, p. ej. `http://blog.getmetricflow.com`. */
export const STRAPI_URL = RAW_BASE.replace(/\/+$/, "");

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

export interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
}

export interface StrapiMedia {
  id: number;
  url: string;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
  formats?: {
    thumbnail?: StrapiImageFormat;
    small?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    large?: StrapiImageFormat;
  } | null;
}

export interface StrapiAuthor {
  id: number;
  name: string;
  email: string | null;
  description: string | null;
}

export interface StrapiCategory {
  id: number;
  name: string;
  slug: string;
}

export interface Article {
  id: number;
  documentId: string;
  title: string;
  description: string | null;
  slug: string;
  content: string;
  publishedAt: string;
  cover: StrapiMedia | null;
  author: StrapiAuthor | null;
  category: StrapiCategory | null;
}

interface StrapiList<T> {
  data: T[];
  meta: {
    pagination: { page: number; pageSize: number; pageCount: number; total: number };
  };
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

/** Convierte una URL de media relativa de Strapi (`/uploads/..`) en absoluta. */
export function strapiMedia(url: string | null | undefined): string | null {
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${STRAPI_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

/** Devuelve la mejor URL de portada disponible para un artículo. */
export function coverUrl(cover: StrapiMedia | null): string | null {
  if (!cover) return null;
  const best = cover.formats?.large?.url ?? cover.formats?.medium?.url ?? cover.url;
  return strapiMedia(best);
}

async function fetchFromStrapi<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${STRAPI_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      // Revalida el contenido del blog cada hora (ISR).
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      console.error(`Strapi ${path} → ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`Strapi fetch falló (${path}):`, err);
    return null;
  }
}

const POPULATE = "populate[cover]=true&populate[author]=true&populate[category]=true";

// ---------------------------------------------------------------------------
// Consultas
// ---------------------------------------------------------------------------

/** Lista de artículos ordenados del más reciente al más antiguo. */
export async function getArticles(limit?: number): Promise<Article[]> {
  const pageSize = limit ?? 100;
  const data = await fetchFromStrapi<StrapiList<Article>>(
    `/api/articles?${POPULATE}&sort=publishedAt:desc&pagination[pageSize]=${pageSize}`,
  );
  return data?.data ?? [];
}

/** Un artículo por su slug, o `null` si no existe. */
export async function getArticle(slug: string): Promise<Article | null> {
  const data = await fetchFromStrapi<StrapiList<Article>>(
    `/api/articles?${POPULATE}&filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`,
  );
  return data?.data?.[0] ?? null;
}

/** Categorías disponibles. */
export async function getCategories(): Promise<StrapiCategory[]> {
  const data = await fetchFromStrapi<StrapiList<StrapiCategory>>(`/api/categories?sort=name:asc`);
  return data?.data ?? [];
}

/** Formatea una fecha ISO al formato `26 ene 2026` (es-ES). */
export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** Estima el tiempo de lectura en minutos a partir del contenido. */
export function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
