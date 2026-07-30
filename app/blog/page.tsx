import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import BlogList from "@/components/BlogList";
import CTA from "@/components/CTA";
import ShinyText from "@/components/ShinyText";
import { getArticles, getCategories } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Blog — MetricFlow",
  description:
    "Artículos, guías y tendencias sobre pricing inteligente, monitorización de precios y protección de marca.",
  alternates: { canonical: "/blog" },
};

// Revalida la página de listado cada hora (ISR).
export const revalidate = 3600;

export default async function BlogPage() {
  const [articles, categories] = await Promise.all([getArticles(), getCategories()]);

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        <PageHeader
          eyebrow="Noticias"
          title={
            <ShinyText
              text={
                <>
                  El blog de <span className="text-gradient">MetricFlow</span>
                </>
              }
              color="#ffffff"
              shineColor="#67e8f9"
              speed={3}
            />
          }
          description="Artículos, guías y tendencias sobre pricing inteligente y monitorización de precios."
          breadcrumbs={[{ label: "Blog" }]}
        />

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {articles.length > 0 ? (
              <BlogList articles={articles} categories={categories} />
            ) : (
              <div className="glass rounded-3xl px-6 py-20 text-center">
                <p className="text-lg font-semibold text-white">
                  No pudimos cargar los artículos en este momento.
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Vuelve a intentarlo en unos minutos.
                </p>
              </div>
            )}
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
