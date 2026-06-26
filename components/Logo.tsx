import Image from "next/image";

type LogoProps = {
  /** `full` = isotipo + texto (lockup horizontal). `icon` = solo el isotipo. */
  variant?: "full" | "icon";
  className?: string;
  /** Marca la imagen como prioritaria (úsalo en el Navbar para evitar LCP tardío). */
  priority?: boolean;
};

/**
 * Logo de marca de MetricFlow.
 * Usa la versión blanca, pensada para el tema oscuro del sitio.
 */
export default function Logo({ variant = "full", className = "", priority = false }: LogoProps) {
  if (variant === "icon") {
    return (
      <Image
        src="/icon-metricflow-white.png"
        alt="MetricFlow"
        width={132}
        height={132}
        priority={priority}
        className={`h-9 w-auto ${className}`}
      />
    );
  }

  return (
    <Image
      src="/logo-metricflow-white.png"
      alt="MetricFlow"
      width={543}
      height={124}
      priority={priority}
      className={`h-7 w-auto ${className}`}
    />
  );
}
