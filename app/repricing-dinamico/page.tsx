import type { Metadata } from "next";
import {
  Zap,
  SlidersHorizontal,
  ShieldCheck,
  Repeat,
  TrendingUp,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import ShinyText from "@/components/ShinyText";

export const metadata: Metadata = {
  title: "Repricing dinámico — MetricFlow",
  description:
    "Ajusta tus precios automáticamente con reglas personalizadas y datos del mercado en tiempo real, sin sacrificar márgenes.",
  alternates: { canonical: "/repricing-dinamico" },
};

const STEPS: { title: string; description: string }[] = [
  {
    title: "Define tus reglas",
    description:
      "Establece márgenes mínimos, posición frente a competidores y límites de precio según tu estrategia comercial.",
  },
  {
    title: "Monitoreamos el mercado",
    description:
      "MetricFlow analiza precios, stock y disponibilidad de la competencia de forma continua, 24/7.",
  },
  {
    title: "Ajuste automático",
    description:
      "Cuando se cumplen tus condiciones, los precios se actualizan automáticamente para mantenerte competitivo.",
  },
  {
    title: "Mide el impacto",
    description:
      "Visualiza el efecto de cada ajuste en ventas y margen con reportes claros y accionables.",
  },
];

const BENEFITS: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: SlidersHorizontal,
    title: "Reglas a tu medida",
    description: "Estrategias por categoría, producto, canal o competidor específico.",
  },
  {
    icon: ShieldCheck,
    title: "Márgenes protegidos",
    description: "Nunca bajes de tu piso de rentabilidad: tú defines los límites.",
  },
  {
    icon: Repeat,
    title: "Siempre actualizado",
    description: "Tus precios reaccionan al mercado sin intervención manual.",
  },
  {
    icon: TrendingUp,
    title: "Más conversión",
    description: "Mantente competitivo en el momento justo para ganar la venta.",
  },
  {
    icon: Gauge,
    title: "Reacción inmediata",
    description: "De semanas a minutos: responde a los cambios apenas ocurren.",
  },
  {
    icon: Zap,
    title: "Integración por API",
    description: "Conecta el repricing con tu e-commerce o ERP existente.",
  },
];

export default function RepricingPage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        <PageHeader
          eyebrow="Repricing dinámico"
          title={
            <ShinyText
              text={
                <>
                  Precios que se ajustan <span className="text-gradient">solos</span>
                </>
              }
              color="#ffffff"
              shineColor="#67e8f9"
              speed={3}
            />
          }
          description="Automatiza tu pricing con reglas personalizadas y datos del mercado en tiempo real. Como tener un analista trabajando 24/7, sin sacrificar márgenes."
          breadcrumbs={[{ label: "Repricing dinámico" }]}
        />

        {/* Cómo funciona */}
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-12 text-2xl font-bold text-white sm:text-3xl">Cómo funciona</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <div key={step.title} className="glass card-hover rounded-2xl p-6">
                  <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-electric-600 font-bold text-canvas">
                    {i + 1}
                  </span>
                  <h3 className="mb-2 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Beneficios */}
        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-12 text-2xl font-bold text-white sm:text-3xl">
              Por qué el repricing de MetricFlow
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map(({ icon: Icon, title, description }) => (
                <article key={title} className="glass card-hover group rounded-2xl p-6">
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-400/10 text-brand-300 transition-colors group-hover:bg-brand-400/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
