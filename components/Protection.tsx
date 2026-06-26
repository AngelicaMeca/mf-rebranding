import { Shield, TriangleAlert, Eye, type LucideIcon } from "lucide-react";
import FluidBackground from "./FluidBackground";

type Pillar = { icon: LucideIcon; title: string; description: string };

const PILLARS: Pillar[] = [
  {
    icon: Shield,
    title: "Monitoreo de vendedores",
    description:
      "Identifica y rastrea todos los vendedores de tus productos, autorizados y no autorizados.",
  },
  {
    icon: TriangleAlert,
    title: "Detección de MAP",
    description:
      "Detecta violaciones de Precio Mínimo Anunciado (MAP) en tiempo real y toma acción inmediata.",
  },
  {
    icon: Eye,
    title: "Visibilidad total del mercado",
    description:
      "Acceso a precios, descuentos, estado de publicaciones, nombre e ID de vendedores y tiendas.",
  },
];

const USE_CASES = [
  {
    title: "Control de distribución",
    description:
      "Asegura que solo distribuidores autorizados vendan tus productos y mantén el control de tu red de ventas.",
  },
  {
    title: "Protección de márgenes",
    description:
      "Evita guerras de precios destructivas y mantén la rentabilidad de tu marca en el mercado.",
  },
  {
    title: "Reputación de marca",
    description:
      "Mantén la percepción de calidad y prestigio evitando ventas en canales no autorizados.",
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
            Protección de marca
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tu reputación es <span className="text-gradient">valiosa</span>
          </h2>
          <p className="mt-4 max-w-xl text-lg text-slate-400">
            Protege tu marca de vendedores no autorizados, violaciones de precios y
            distribuidores que no cumplen con tus políticas comerciales.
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
          <h3 className="relative mb-6 text-2xl font-bold text-white">Casos de uso</h3>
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
