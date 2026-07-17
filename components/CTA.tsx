import { TrendingUp, ArrowRight, Check } from "lucide-react";
import Button from "./Button";

const PERKS = ["Sin compromiso", "Análisis inicial gratuito", "Para +1.500 SKUs"];

export default function CTA() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-electric-600 to-brand-600 px-6 py-16 text-center sm:px-12">
        {/* Glow decorativo */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute left-10 top-8 h-64 w-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-8 right-10 h-80 w-80 rounded-full bg-brand-200 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="mx-auto mb-8 grid h-20 w-20 place-items-center rounded-2xl bg-brand-200 shadow-2xl">
            <TrendingUp className="h-10 w-10 text-canvas" />
          </div>
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            ¿Tu ERP y tu marketplace dicen lo mismo?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">
            Probablemente no. El Doble Motor de Matching concilia tu catálogo real contra
            tu ERP y contra el mercado. Solicitá un análisis de catálogo sin costo y
            descubrí qué está pasando.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              href="/#contact"
              size="lg"
              className="bg-canvas text-white shadow-2xl hover:bg-canvas-soft"
            >
              Ver mi catálogo real
              <ArrowRight size={18} />
            </Button>
            <Button href="/#contact" variant="ghost" size="lg" className="border-white/40 text-white">
              Hablar con el equipo
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/90">
            {PERKS.map((perk) => (
              <span key={perk} className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5" />
                {perk}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
