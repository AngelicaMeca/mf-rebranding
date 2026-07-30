import { ArrowRight } from "lucide-react";
import Button from "./Button";
import FluidBackground from "./FluidBackground";
import LiquidEther from "./LiquidEther";
import ShinyText from "./ShinyText";

const CLIENTS = ["Gilera", "Todo Música", "Opening Digital"];

export const HeroClients = () => (
  <div className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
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
);

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pt-40"
    >
      <FluidBackground variant="hero" />

      {/* LiquidEther cubre todo el hero como fondo interactivo */}
      <div className="absolute inset-0 pointer-events-none">
        <LiquidEther
          colors={["#5227FF", "#FF9FFC", "#B497CF"]}
          mouseForce={20}
          cursorSize={100}
          resolution={0.5}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow animate-glow-pulse" />
            Gobernanza de catálogo · Inteligencia de canal
          </span>

          <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <ShinyText
              text={
                <>
                  La pieza que le falta a tu ERP para{" "}
                  <span className="text-gradient">dominar tu operación en marketplaces</span>
                </>
              }
              color="#ffffff"
              shineColor="#67e8f9"
              speed={3}
            />
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-slate-400">
            Conciliá tu catálogo contra el mercado con precisión de SKU interno.
            Monitorear precios no es gobernar tu catálogo.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button href="/#contact" size="lg">
              Ver mi catálogo real
              <ArrowRight size={18} />
            </Button>
            <Button href="/#features" variant="ghost" size="lg">
              Cómo funciona
            </Button>
          </div>

          {/* Stats */}
          <dl className="mt-6 grid grid-cols-3 gap-10 border-t border-white/10 pt-8">
            {[
              { v: "Doble Motor", l: "de Matching" },
              { v: "+1.500", l: "SKUs mínimos del ICP" },
              { v: "ERP-ready", l: "SAP, Oracle, Odoo y más" },
            ].map((m) => (
              <div key={m.l}>
                <dt className="text-lg font-bold text-white">{m.v}</dt>
                <dd className="text-xs text-slate-500">{m.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
