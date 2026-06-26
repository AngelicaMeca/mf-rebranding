import {
  SatelliteDish,
  Smartphone,
  CarFront,
  MonitorPlay,
  House,
  Shirt,
  Dumbbell,
  Bolt,
  Brush,
  Cable,
  Shapes,
  Building,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

type Industry = { icon: LucideIcon; name: string; sub: string; info: string };

const INDUSTRIES: Industry[] = [
  {
    icon: SatelliteDish,
    name: "Telco",
    sub: "Telecomunicaciones",
    info: "Monitoreo de planes y equipos en marketplaces y tiendas oficiales.",
  },
  {
    icon: Smartphone,
    name: "Tecnología",
    sub: "Tec. en general",
    info: "Precios y stock de productos tech en Mercado Libre y e-commerce.",
  },
  {
    icon: CarFront,
    name: "Automotriz",
    sub: "Autos y motos",
    info: "Repuestos y vehículos: precios y detección de sellers no autorizados.",
  },
  {
    icon: MonitorPlay,
    name: "Electrónica",
    sub: "Electrónica de consumo",
    info: "Comparativa de precios y promociones en electrónica de consumo.",
  },
  {
    icon: House,
    name: "Hogar",
    sub: "Hogar y decoración",
    info: "Seguimiento de precios y disponibilidad en hogar y decoración.",
  },
  {
    icon: Shirt,
    name: "Moda",
    sub: "Ropa, calzado y accesorios",
    info: "Control de precios y MAP en indumentaria, calzado y accesorios.",
  },
  {
    icon: Dumbbell,
    name: "Deportes",
    sub: "Deportes y bienestar",
    info: "Precios y promociones en artículos deportivos y de bienestar.",
  },
  {
    icon: Bolt,
    name: "Industria",
    sub: "Insumos industriales / B2B",
    info: "Insumos B2B: precios de referencia y catálogos de proveedores.",
  },
  {
    icon: Brush,
    name: "Belleza",
    sub: "Cosmética y belleza",
    info: "Detección de resellers y control de precios en cosmética.",
  },
  {
    icon: Cable,
    name: "Electro",
    sub: "Electrodomésticos",
    info: "Línea blanca y electro: precios, cuotas y financiación.",
  },
  {
    icon: Shapes,
    name: "Niños",
    sub: "Entretenimiento infantil",
    info: "Juguetería y entretenimiento: precios y temporadas clave.",
  },
  {
    icon: Building,
    name: "Inmobiliaria",
    sub: "Casas, deptos, etc.",
    info: "Comparativa de listados y precios de mercado por zona.",
  },
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-fade-mask">
        <div className="absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-violet-glow/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Casos de aplicación"
          title="¿Dónde aplica MetricFlow?"
          description="Nuestra solución se adapta a múltiples industrias y sectores. Desde retail hasta e-commerce especializado, MetricFlow potencia tu estrategia de precios."
          className="mb-16"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {INDUSTRIES.map(({ icon: Icon, name, sub, info }) => (
            <div
              key={name}
              className="flip-card group h-44 cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`${name}: ${info}`}
            >
              <div className="flip-card-inner">
                {/* Frente */}
                <div className="flip-card-face glass rounded-2xl p-6 text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-400/10 text-brand-300 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-400 group-hover:to-electric-600 group-hover:text-canvas">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">{name}</h3>
                  <p className="mt-0.5 text-xs text-slate-500">{sub}</p>
                </div>

                {/* Reverso */}
                <div className="flip-card-back flip-card-face glass-strong rounded-2xl border border-brand-400/40 p-5 text-center">
                  <Icon className="mb-2 h-6 w-6 text-brand-300" />
                  <h3 className="mb-1.5 text-sm font-semibold text-white">{name}</h3>
                  <p className="text-xs leading-relaxed text-slate-300">{info}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-3 text-slate-400">¿No encuentras tu industria?</p>
          <a
            href="/#contact"
            className="font-semibold text-brand-300 underline-offset-4 transition-colors hover:text-brand-200 hover:underline"
          >
            Contáctanos para una solución personalizada
          </a>
        </div>
      </div>
    </section>
  );
}
