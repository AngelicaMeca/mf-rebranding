import { Linkedin, Instagram } from "lucide-react";
import Logo from "./Logo";

const COLUMNS = [
  {
    title: "Producto",
    links: [
      { label: "Gobernanza de catálogo", href: "/monitorizacion" },
      { label: "Protección de marca", href: "/proteccion-de-marca" },
      { label: "Industrias", href: "/industrias" },
      { label: "Doble Motor de Matching", href: "/repricing-dinamico" },
    ],
  },
  {
    title: "Compañía",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Contacto", href: "/contacto" },
    ],
  },
];

const SOCIALS = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/getmetricflow/" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/getmetricflow/" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-canvas-soft px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Gobernanza de catálogo e inteligencia de canal para operadores avanzados
              de marketplaces en LATAM. Conciliá tu ERP con el mercado y decidí con criterio.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-brand-400/60 hover:text-brand-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-brand-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} MetricFlow. Todos los derechos reservados.
          </p>
          <p className="text-sm text-slate-500">Hecho con precisión y criterio.</p>
        </div>
      </div>
    </footer>
  );
}
