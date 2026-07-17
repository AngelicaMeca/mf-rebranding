import {
  ScanSearch,
  AlertTriangle,
  GitMerge,
  BarChart2,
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
    icon: ScanSearch,
    title: "Doble Motor de Matching",
    description:
      "Identificación automática de productos idénticos en el mercado, más consolidación manual por SKU interno de tu ERP. El 100% de precisión que un sistema corporativo exige.",
  },
  {
    icon: AlertTriangle,
    title: "Detección de Buy Box",
    description:
      "Detectá guerras de Buy Box antes de que erosionen tu margen. Sabés cuándo actuar, no cuando el daño ya está hecho.",
  },
  {
    icon: GitMerge,
    title: "Conciliación ERP-marketplace",
    description:
      "Tu ERP dice una cosa y el marketplace muestra otra. MetricFlow te dice cuál es la verdad y qué significa para tu operación.",
  },
  {
    icon: BarChart2,
    title: "Criterio, no alertas sueltas",
    description:
      "No un tablero más: el contexto que necesitás para que cada decisión de precio sea defendible ante tu equipo.",
  },
  {
    icon: Zap,
    title: "Repricing con criterio",
    description:
      "Ajustá precios con reglas basadas en tu catálogo real conciliado, no en datos que envejecen en horas.",
  },
  {
    icon: CircleCheck,
    title: "Control de marca hacia afuera",
    description:
      "Quién vende tu marca, a qué precio y en qué condiciones. Visibilidad total sobre tu red de distribución.",
  },
];

const VALUES = [
  {
    title: "Catálogo conciliado",
    description: "El Doble Motor identifica idénticos y consolida por SKU interno. Precisión total, sin analistas cruzando planillas.",
  },
  {
    title: "Datos listos para decidir",
    description: "No un tablero más: la información que necesitás hoy, en el momento en que la necesitás.",
  },
  {
    title: "Matching + criterio = control",
    description: "Detectás el movimiento, entendés su impacto en tu margen y reaccionás con anticipación.",
  },
];

const CAPABILITIES = [
  {
    title: "Marketplaces y canales conectados",
    description: "Seguimiento y conciliación de catálogos en todos tus canales de marketplace.",
  },
  {
    title: "E-commerce propio",
    description: "VTEX, Shopify, Tiendanube y plataformas propias, integradas a tu ERP.",
  },
  {
    title: "Stock, precio y cumplimiento de canal",
    description: "Visibilidad en tiempo real sobre cada variación de tu catálogo activo.",
  },
  {
    title: "Distribución y control de marca",
    description: "Quién vende tu marca, a qué precio y si cumple tus políticas de canal.",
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
          eyebrow="Gobernanza de catálogo"
          title={
            <>
              Monitorear precios no es{" "}
              <span className="text-gradient">gobernar tu catálogo</span>
            </>
          }
          description="El Doble Motor de Matching identifica productos idénticos en el mercado y los consolida por SKU interno de tu ERP. Precisión total en stock, precio y cumplimiento de canal."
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
            <h3 className="mb-6 text-2xl font-bold text-white">Lo que entregamos</h3>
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
            <h3 className="mb-2 text-2xl font-bold text-white">Qué gobernamos</h3>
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
