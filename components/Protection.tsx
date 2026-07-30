import { Shield, TriangleAlert, Eye, type LucideIcon } from "lucide-react";
import FluidBackground from "./FluidBackground";
import ShinyText from "./ShinyText";

type Pillar = { icon: LucideIcon; title: string; description: string };

const PILLARS: Pillar[] = [
  {
    icon: Shield,
    title: "Identificación de vendedores",
    description:
      "Mapeá todos los que operan tu marca en el mercado: autorizados, grises y no autorizados, con datos de precio y condición.",
  },
  {
    icon: TriangleAlert,
    title: "Detección de violaciones de PVP",
    description:
      "Detectá incumplimientos de Precio de Venta Público en tiempo real, antes de que erosionen tu margen o dañen tu red.",
  },
  {
    icon: Eye,
    title: "Visibilidad total de canal",
    description:
      "Precios, descuentos, estado de publicaciones, nombre e ID de vendedor: todo lo que necesitás para actuar.",
  },
];

const USE_CASES = [
  {
    title: "Control de distribución",
    description:
      "Asegurate de que solo distribuidores autorizados vendan tu marca y mantengan las condiciones de canal acordadas.",
  },
  {
    title: "Protección de márgenes",
    description:
      "Detectá guerras de precio antes de que sean destructivas. Reaccioná con criterio, no cuando el daño ya está hecho.",
  },
  {
    title: "Reputación de marca",
    description:
      "Evitá que tu marca aparezca en canales no autorizados o con condiciones que contradigan tu posicionamiento.",
  },
];

export default function Protection() {
  return (
    <section
      id="protection"
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      <FluidBackground variant="violet" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* Pilares */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
            Control de marca hacia afuera
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <ShinyText
              text={
                <>
                  Quién vende tu marca también{" "}
                  <span className="text-gradient">es tu catálogo</span>
                </>
              }
              color="#ffffff"
              shineColor="#67e8f9"
              speed={3}
            />
          </h2>
          <p className="mt-4 max-w-xl text-lg text-slate-400">
            Gobernanza de catálogo hacia adentro —matching, stock, precio— y control de
            marca hacia afuera —quién la vende y en qué condiciones— son dos caras de
            la misma promesa.
          </p>

          <div className="mt-8 space-y-6">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-400/10 text-brand-300">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="text-sm text-slate-400">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Casos de uso */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-electric-600/90 to-brand-600/80 p-8 lg:p-10">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          <h3 className="relative mb-6 text-2xl font-bold text-white">Cómo se aplica</h3>
          <div className="relative space-y-4">
            {USE_CASES.map((uc, i) => (
              <div
                key={uc.title}
                className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-200 font-bold text-canvas">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="mb-1 font-semibold text-white">{uc.title}</h4>
                    <p className="text-sm text-white/75">{uc.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
