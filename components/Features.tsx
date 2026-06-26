import {
  TrendingUp,
  Bell,
  Filter,
  Timer,
  Zap,
  CircleCheck,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: TrendingUp,
    title: "Seguimiento de precios",
    description:
      "Monitorea y compara los precios de tus competidores en tiempo real, detectando cambios al instante.",
  },
  {
    icon: Bell,
    title: "Alertas automatizadas",
    description:
      "Recibe notificaciones inmediatas cuando tus competidores cambien sus precios o disponibilidad.",
  },
  {
    icon: Filter,
    title: "Filtros avanzados",
    description:
      "Herramientas de filtrado sofisticadas para segmentar y analizar datos según criterios de tu negocio.",
  },
  {
    icon: Timer,
    title: "Histórico de precios",
    description:
      "Analiza tendencias y toma decisiones informadas sobre tus estrategias de pricing.",
  },
  {
    icon: Zap,
    title: "Repricing dinámico",
    description:
      "Ajusta automáticamente tus precios basándote en reglas personalizadas y datos del mercado.",
  },
  {
    icon: CircleCheck,
    title: "Reportes detallados",
    description:
      "Genera reportes completos con métricas clave y visualizaciones para mejores decisiones.",
  },
];

const VALUES = [
  {
    title: "Seguimiento continuo sin esfuerzo",
    description: "Monitorización automática 24/7 sin intervención manual.",
  },
  {
    title: "Datos precisos y confiables",
    description: "Información verificada y actualizada en tiempo real.",
  },
  {
    title: "Integración sencilla",
    description: "Conéctate con tus sistemas existentes mediante API.",
  },
];

const CAPABILITIES = [
  {
    title: "Monitoreo de marketplaces",
    description: "Seguimiento de catálogos en Mercado Libre y otros marketplaces.",
  },
  {
    title: "Monitoreo de e-commerce",
    description: "Tienda Nube, VTEX, WooCommerce, Shopify y plataformas propias.",
  },
  {
    title: "Precios, promociones y stock",
    description: "Seguimiento de precios, promociones, disponibilidad y vendedores.",
  },
  {
    title: "Protección de marca",
    description: "Detección de sellers no autorizados e incumplimientos de precio.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      <FluidBackgroundSoft />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Monitorización de precios"
          title={
            <>
              Obtén ventaja competitiva con{" "}
              <span className="text-gradient">datos precisos</span>
            </>
          }
          description="Nuestra plataforma te proporciona todas las herramientas necesarias para optimizar tu estrategia de precios en tiempo real."
          className="mb-16"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="glass card-hover group rounded-2xl p-6"
            >
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-400/10 text-brand-300 transition-colors group-hover:bg-brand-400/20">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{description}</p>
            </article>
          ))}
        </div>

        {/* Panel: valores + impacto medible */}
        <div className="glass-strong mt-12 grid gap-10 rounded-3xl p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <h3 className="mb-6 text-2xl font-bold text-white">Principales valores</h3>
            <ul className="space-y-5">
              {VALUES.map((v) => (
                <li key={v.title} className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                  <div>
                    <p className="font-semibold text-white">{v.title}</p>
                    <p className="text-sm text-slate-400">{v.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="mb-2 text-2xl font-bold text-white">Qué monitoreamos</h3>
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="glass rounded-2xl p-5">
                <p className="font-semibold text-white">{c.title}</p>
                <p className="mt-1 text-sm text-slate-400">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FluidBackgroundSoft() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-fade-mask">
      <div className="absolute right-[-10%] top-[10%] h-96 w-96 rounded-full bg-electric-600/10 blur-[120px]" />
    </div>
  );
}
