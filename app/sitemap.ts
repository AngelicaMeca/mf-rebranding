import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/strapi";

const SITE_URL = "https://getmetricflow.com";

/** Rutas estáticas de la web. */
const STATIC_ROUTES = [
  "/",
  "/monitorizacion",
  "/repricing-dinamico",
  "/proteccion-de-marca",
  "/industrias",
  "/contacto",
  "/blog",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));

  const articles = await getArticles();
  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}/blog/${a.slug}`,
    lastModified: a.publishedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...articleEntries];
}
