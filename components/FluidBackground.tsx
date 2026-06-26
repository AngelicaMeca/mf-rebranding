/**
 * Fondo fluido reutilizable (inspirado en image_1).
 * Blobs de degradado animados + malla sutil. Es puramente decorativo,
 * por eso se marca aria-hidden y vive detrás del contenido.
 */
type FluidBackgroundProps = {
  /** Variante de intensidad/color según la sección */
  variant?: "hero" | "soft" | "violet";
  /**
   * Suaviza los bordes con una máscara de desvanecimiento (clase
   * `bg-fade-mask`) para que el difuminado se funda con el color de fondo
   * en lugar de cortarse en seco contra el límite de la sección.
   * Activado por defecto.
   */
  fade?: boolean;
  className?: string;
};

const VARIANTS = {
  hero: [
    "bg-brand-500/40 top-[-10%] left-[-5%] h-[42rem] w-[42rem]",
    "bg-electric-600/40 top-[10%] right-[-8%] h-[38rem] w-[38rem] animate-float-slow",
    "bg-violet-glow/30 bottom-[-15%] left-[20%] h-[40rem] w-[40rem]",
  ],
  soft: [
    "bg-electric-500/20 top-[0%] right-[-10%] h-[34rem] w-[34rem]",
    "bg-brand-500/20 bottom-[-20%] left-[-10%] h-[36rem] w-[36rem]",
  ],
  violet: [
    "bg-violet-glow/30 top-[-15%] right-[5%] h-[36rem] w-[36rem]",
    "bg-brand-500/25 bottom-[-10%] left-[-5%] h-[34rem] w-[34rem]",
  ],
} as const;

export default function FluidBackground({
  variant = "soft",
  fade = true,
  className = "",
}: FluidBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${
        fade ? "bg-fade-mask" : ""
      } ${className}`}
    >
      {VARIANTS[variant].map((blob, i) => (
        <div
          key={i}
          className={`absolute rounded-full blur-[120px] animate-blob ${blob}`}
          style={{ animationDelay: `${i * -6}s` }}
        />
      ))}
      {/* Malla de puntos tenue para textura */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}
