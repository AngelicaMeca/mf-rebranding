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
import MagicBento from "./MagicBento";
import ShinyText from "./ShinyText";

type Industry = { icon: LucideIcon; name: string; sub: string; info: string };

const INDUSTRIES: Industry[] = [
  {
    icon: SatelliteDish,
    name: "Telco",
    sub: "Telecomunicaciones",
    info: "Conciliación de planes y equipos entre ERP y marketplace. Control de SKUs con alta rotación de variantes.",
  },
  {
    icon: Smartphone,
    name: "Tecnología",
    sub: "Tec. en general",
    info: "Matching de productos tech con múltiples distribuidores y control de Buy Box por SKU interno.",
  },
  {
    icon: CarFront,
    name: "Automotriz",
    sub: "Autos y motos",
    info: "Conciliación de repuestos y vehículos: identificación de idénticos y detección de vendedores no autorizados.",
  },
  {
    icon: MonitorPlay,
    name: "Electrónica",
    sub: "Electrónica de consumo",
    info: "Gobernanza de catálogos con alta densidad de variantes. Matching por EAN y SKU interno.",
  },
  {
    icon: House,
    name: "Hogar",
    sub: "Hogar y decoración",
    info: "Control de stock, precio y cumplimiento de canal en catálogos de hogar con múltiples proveedores.",
  },
  {
    icon: Shirt,
    name: "Moda",
    sub: "Ropa, calzado y accesorios",
    info: "Matching por SKU interno en catálogos con alta variabilidad de talle, color y modelo.",
  },
  {
    icon: Dumbbell,
    name: "Deportes",
    sub: "Deportes y bienestar",
    info: "Gobernanza de catálogo en temporadas de alta demanda con control de stock y precio.",
  },
  {
    icon: Bolt,
    name: "Industria",
    sub: "Insumos industriales / B2B",
    info: "Conciliación de catálogos B2B con ERP corporativo y múltiples cuentas de marketplace.",
  },
  {
    icon: Brush,
    name: "Belleza",
    sub: "Cosmética y belleza",
    info: "Control de PVP y detección de resellers no autorizados. Gobernanza de marca en cosmética.",
  },
  {
    icon: Cable,
    name: "Electro",
    sub: "Electrodomésticos",
    info: "Matching de línea blanca con múltiples cuentas y control de financiación por canal.",
  },
  {
    icon: Shapes,
    name: "Niños",
    sub: "Entretenimiento infantil",
    info: "Gobernanza de catálogo en picos de demanda estacional con control de stock y precio.",
  },
  {
    icon: Building,
    name: "Inmobiliaria",
    sub: "Casas, deptos, etc.",
    info: "Comparativa de listados y análisis de mercado por zona y tipología de propiedad.",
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
          eyebrow="Sectores que operamos"
          title={
            <ShinyText
              text={
                <>
                  Catálogos complejos en{" "}
                  <span className="text-gradient">cualquier industria</span>
                </>
              }
              color="#ffffff"
              shineColor="#67e8f9"
              speed={3}
            />
          }
          description="El Doble Motor de Matching se adapta a cualquier estructura de SKU, ERP y canal. Si operás con más de 1.500 SKUs activos en marketplaces, MetricFlow es para vos."
          className="mb-16"
        />

        <MagicBento
          gridClassName="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
          glowColor="167, 139, 250"
          spotlightRadius={220}
          particleCount={6}
          enableTilt={false}
          enableMagnetism={false}
        >
          {INDUSTRIES.map(({ icon: Icon, name, sub, info }) => (
            <div
              key={name}
              className="flip-card group h-44 cursor-pointer rounded-2xl"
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
        </MagicBento>

        <div className="mt-12 text-center">
          <p className="mb-3 text-slate-400">¿Tu catálogo tiene más de 1.500 SKUs activos?</p>
          <a
            href="/#contact"
            className="font-semibold text-brand-300 underline-offset-4 transition-colors hover:text-brand-200 hover:underline"
          >
            Agendá un análisis de catálogo sin costo
          </a>
        </div>
      </div>
    </section>
  );
}
