"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, Building2, Send, CircleCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import ShinyText from "./ShinyText";
import MagicBento from "./MagicBento";

const INFO = [
  { icon: Mail, label: "Email", value: "info@getmetricflow.com", href: "mailto:info@getmetricflow.com" },
  { icon: Phone, label: "Teléfono", value: "+1 (631) 400-4766", href: "tel:+16314004766" },
  { icon: Building2, label: "Oficinas", value: "Urquiza 123, Santiago del Estero, Argentina", href: null },
];

const FIELD =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-brand-400/60 focus:ring-2 focus:ring-brand-400/30";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-fade-mask">
        <div className="absolute bottom-0 left-[-5%] h-80 w-80 rounded-full bg-brand-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Análisis de catálogo"
          title={
            <ShinyText
              text={
                <>
                  Ver tu <span className="text-gradient">catálogo real</span>
                </>
              }
              color="#ffffff"
              shineColor="#67e8f9"
              speed={3}
            />
          }
          description="El primer paso no es una demo de funciones. Es un análisis de tu catálogo real: qué está pasando entre tu ERP y el mercado hoy. Sin costo, sin compromiso."
          className="mb-16"
        />

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Información */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <MagicBento
              gridClassName="flex flex-col gap-6"
              glowColor="167, 139, 250"
              spotlightRadius={200}
              particleCount={5}
            >
              {INFO.map(({ icon: Icon, label, value, href }) => {
                const Wrapper = href ? "a" : "div";
                return (
                  <Wrapper
                    key={label}
                    {...(href ? { href } : {})}
                    className="magic-bento-card--compact"
                  >
                    <div className="flex items-center gap-4">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-400/10 text-brand-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
                        <p className="font-semibold text-white">{value}</p>
                      </div>
                    </div>
                  </Wrapper>
                );
              })}
            </MagicBento>
            <div className="glass rounded-2xl p-6">
              <p className="text-sm leading-relaxed text-slate-400">
                Respondemos en menos de 24 horas hábiles. Cuantos más SKUs activos
              tengas, más útil es el análisis. Solo trabajamos con operadores de
              +1.500 SKUs.
              </p>
            </div>
          </div>

          {/* Formulario */}
          <div className="glass-strong rounded-3xl p-8 lg:col-span-3">
            {sent ? (
              <div className="flex h-full min-h-[20rem] flex-col items-center justify-center text-center">
                <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-emerald-glow/15 text-emerald-400">
                  <CircleCheck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white">¡Mensaje enviado!</h3>
                <p className="mt-2 max-w-sm text-sm text-slate-400">
                  Gracias por tu interés. Nuestro equipo se pondrá en contacto contigo muy
                  pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm text-slate-300">
                      Nombre
                    </label>
                    <input id="name" name="name" required className={FIELD} placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-1.5 block text-sm text-slate-300">
                      Empresa
                    </label>
                    <input id="company" name="company" className={FIELD} placeholder="Tu empresa" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm text-slate-300">
                    Email corporativo
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className={FIELD}
                    placeholder="nombre@empresa.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm text-slate-300">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className={`${FIELD} resize-none`}
                    placeholder="Contanos cuántos SKUs activos tenés, en qué plataformas operás y qué problema querés resolver primero."
                  />
                </div>
                <Button type="submit" size="lg" className="mt-2 w-full">
                  Solicitar análisis de catálogo
                  <Send size={18} />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
