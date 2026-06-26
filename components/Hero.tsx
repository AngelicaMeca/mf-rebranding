import { TrendingUp, ShoppingCart, ArrowRight, Activity } from "lucide-react";
import Button from "./Button";
import FluidBackground from "./FluidBackground";

const CLIENTS = ["Gilera", "Todo Música", "Opening Digital"];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pt-40"
    >
      <FluidBackground variant="hero" />

      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Columna de texto */}
          <div className="flex flex-col gap-7">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow animate-glow-pulse" />
              Inteligencia competitiva en tiempo real
            </span>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Rastreador de precios de la competencia para{" "}
              <span className="text-gradient">decisiones de pricing acertadas</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-slate-400">
              Automatiza tu estrategia de precios con inteligencia competitiva en
              tiempo real. Monitorea precios, analiza el mercado y toma decisiones
              basadas en datos.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button href="/#contact" size="lg">
                Solicitar demo
                <ArrowRight size={18} />
              </Button>
              <Button href="/#features" variant="ghost" size="lg">
                Ver la plataforma
              </Button>
            </div>

            {/* Capacidades de la plataforma */}
            <dl className="mt-2 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[
                { v: "Marketplaces", l: "Mercado Libre y más" },
                { v: "24/7", l: "Monitoreo continuo" },
                { v: "E-commerce", l: "Tienda Nube, VTEX, Shopify…" },
              ].map((m) => (
                <div key={m.l}>
                  <dt className="text-lg font-bold text-white">{m.v}</dt>
                  <dd className="text-xs text-slate-500">{m.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Columna visual: orbe + tarjetas flotantes */}
          <div className="relative mx-auto h-[480px] w-full max-w-lg">
            {/* Orbe luminoso (image_2) */}
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-400/30 via-electric-600/20 to-violet-glow/30 blur-2xl animate-glow-pulse" />
              <div className="absolute inset-6 rounded-full border border-brand-400/40 glow-ring animate-spin-slow" />
              <div className="absolute inset-16 rounded-full border border-electric-500/30" />
              <div className="absolute inset-0 grid place-items-center">
                <Activity className="h-16 w-16 text-brand-300/80" strokeWidth={1.2} />
              </div>
            </div>

            {/* Tarjeta: comparación de precios */}
            <div className="absolute right-0 top-2 w-64 animate-float">
              <div className="glass-strong rounded-2xl p-5 shadow-2xl">
                <div className="mb-4 flex items-start gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-electric-600">
                    <TrendingUp className="h-5 w-5 text-canvas" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Precio promedio</p>
                    <p className="text-2xl font-bold text-white">$234</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { name: "Tu precio", val: "$220", tone: "text-emerald-400" },
                    { name: "Competidor A", val: "$245", tone: "text-rose-400" },
                    { name: "Competidor B", val: "$238", tone: "text-rose-400" },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2"
                    >
                      <span className="text-xs text-slate-400">{row.name}</span>
                      <span className={`text-sm font-bold ${row.tone}`}>{row.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tarjeta: análisis en vivo */}
            <div className="absolute bottom-4 left-0 w-60 animate-float-slow">
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-electric-600 to-brand-600 p-5 shadow-2xl">
                <div className="mb-3 flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5 text-white" />
                  <span className="text-sm font-semibold text-white">Análisis en vivo</span>
                </div>
                <p className="text-xs text-white/70">Productos monitoreados</p>
                <p className="text-4xl font-bold text-white">1,420</p>
                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-white/70">Actualizaciones hoy</span>
                    <span className="font-bold text-brand-200">+12%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
                    <div className="h-full w-3/4 rounded-full bg-brand-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Confianza / clientes */}
        <div className="mt-20 border-t border-white/10 pt-10">
          <p className="mb-8 text-center text-sm text-slate-500">
            Empresas líderes confían en MetricFlow
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {CLIENTS.map((name) => (
              <span
                key={name}
                className="text-lg font-semibold tracking-wide text-slate-600 transition-colors hover:text-slate-300"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
