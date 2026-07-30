import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import ArticleCard from "./ArticleCard";
import ShinyText from "./ShinyText";
import { getArticles } from "@/lib/strapi";

/**
 * Sección de noticias del home. Trae los últimos artículos publicados desde
 * Strapi (server component) y enlaza al blog interno (`/blog/[slug]`).
 */
export default async function Blog() {
  const articles = await getArticles(3);

  return (
    <section id="blog" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Noticias"
          title={
            <ShinyText
              text={<span className="text-gradient">Blog</span>}
              color="#ffffff"
              shineColor="#67e8f9"
              speed={3}
            />
          }
          description="Artículos, guías y tendencias sobre pricing inteligente y monitorización de precios."
          className="mb-16"
        />

        {articles.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-400">
            Pronto publicaremos nuevos artículos. ¡Vuelve a visitarnos!
          </p>
        )}

        <div className="mt-12 text-center">
          <Button href="/blog" size="lg">
            Ver todas las entradas
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
