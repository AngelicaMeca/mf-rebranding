"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import GooeyNav from "./GooeyNav";

const NAV_LINKS = [
  { label: "Monitorización", href: "/#features" },
  { label: "Industrias", href: "/#industries" },
  { label: "Protección de Marca", href: "/#protection" },
  { label: "Blog", href: "/blog" },
] as const;

// Ids de las secciones del home que corresponden a los primeros 3 links
// (mismo orden que NAV_LINKS) — se usan para resaltar el link activo
// mientras se scrollea, ya que esas secciones dejaron de ser páginas propias.
const HOME_SECTION_IDS = ["features", "industries", "protection"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSectionIndex, setActiveSectionIndex] = useState(-1);
  const pathname = usePathname();
  // Mientras se navega por click a una sección (en vez de scroll manual), se
  // ignoran las lecturas del scroll-spy: si no, al pasar de "Monitorización"
  // a "Protección de Marca" el scroll cruza "Industrias" en el medio y esa
  // se marca como activa por un instante.
  const suppressScrollSpyRef = useRef(false);

  const activeIndex =
    pathname === "/"
      ? activeSectionIndex
      : NAV_LINKS.findIndex(
          (link) => pathname === link.href || pathname?.startsWith(`${link.href}/`)
        );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = HOME_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const visibility = new Map<string, boolean>();

    // IntersectionObserver es nativo del navegador y no corre en cada frame
    // de scroll (a diferencia de un listener de "scroll"), así que no agrega
    // ningún lag: solo se dispara cuando una sección cruza el umbral.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target.id, entry.isIntersecting);
        });
        if (suppressScrollSpyRef.current) return;
        const currentIndex = HOME_SECTION_IDS.findIndex((id) => visibility.get(id));
        setActiveSectionIndex(currentIndex);
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    let safetyTimer: ReturnType<typeof setTimeout> | null = null;

    const release = () => {
      suppressScrollSpyRef.current = false;
      if (settleTimer) clearTimeout(settleTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
    };

    const onScrollWhileSuppressed = () => {
      if (!suppressScrollSpyRef.current) return;
      // Se espera a que el scroll se "asiente" (sin eventos por 150ms) antes
      // de retomar el scroll-spy normal, para no reaccionar a las secciones
      // que el scroll cruza de paso hacia el destino.
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(release, 150);
    };

    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      const index = HOME_SECTION_IDS.indexOf(hash);
      if (index === -1) return;

      setActiveSectionIndex(index);
      suppressScrollSpyRef.current = true;
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(release, 150);
      // Red de seguridad por si el scroll nunca "termina" de forma limpia.
      if (safetyTimer) clearTimeout(safetyTimer);
      safetyTimer = setTimeout(release, 2000);
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("scroll", onScrollWhileSuppressed, { passive: true });

    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("scroll", onScrollWhileSuppressed);
      if (settleTimer) clearTimeout(settleTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[110] transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-canvas/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" aria-label="MetricFlow inicio">
          <Logo priority />
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <GooeyNav
            items={NAV_LINKS}
            initialActiveIndex={activeIndex}
            activeIndex={activeIndex}
            particleCount={15}
            particleDistances={[70, 10]}
            particleR={90}
            animationTime={500}
            timeVariance={250}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
          <Button href="/#contact" size="md">
            Solicitar demo
          </Button>
        </div>

        <button
          type="button"
          className="text-slate-200 md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Menú móvil */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-canvas/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-4 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-brand-300"
            >
              {link.label}
            </a>
          ))}
          <Button href="/#contact" size="md" className="mt-2 w-full" onClick={() => setOpen(false)}>
            Solicitar demo
          </Button>
        </div>
      </div>
    </header>
  );
}
