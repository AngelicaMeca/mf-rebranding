# MetricFlow — Rebranding

Landing page rediseñada de MetricFlow con identidad visual renovada: tema oscuro
sofisticado, fondos fluidos animados y efectos *glow* que transmiten precisión,
velocidad y analítica de datos moderna.

## Stack

- **Next.js 16.2.9** (App Router · React Server Components)
- **Tailwind CSS v4** (configuración por `@theme` en `app/globals.css`)
- **TypeScript** estricto
- **lucide-react** para iconografía
- Fuente **Inter** vía `next/font`

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Arquitectura

```
app/
  layout.tsx        # Fuente, metadata y <html>
  page.tsx          # Composición de secciones
  globals.css       # Sistema de marca: colores, glow, animaciones fluidas
components/
  FluidBackground   # Fondo fluido reutilizable (ref. image_1)
  Logo · Button · SectionHeading   # Átomos reutilizables
  Navbar            # "use client" — scroll + menú móvil
  Hero              # Orbe luminoso + tarjetas flotantes (ref. image_2)
  Features · Industries · Protection
  Testimonials      # "use client" — carrusel
  Contact           # "use client" — formulario
  Blog · FAQ ("use client" acordeón) · CTA · Footer
```

## Decisiones de diseño

- **Paleta**: lienzo `#05070f`, acentos cian/azul eléctrico/violeta (flujo de datos)
  y esmeralda para métricas positivas. Definida como tokens en `@theme`.
- **Fondos fluidos** (`FluidBackground`): blobs de degradado con `blur` y la
  animación `blob`, inspirados en `image_1`.
- **Efectos glow** (`.glow-ring`, orbe del Hero): inspirados en `image_2`.
- **Glassmorphism** (`.glass`) para tarjetas, con micro-interacciones `card-hover`.
- **RSC por defecto**; `"use client"` solo en Navbar, Testimonials, FAQ y Contact.
- **Accesibilidad**: roles ARIA en acordeón/carrusel, `prefers-reduced-motion`,
  foco visible y `alt` en imágenes.
- Los assets propietarios faltantes (foto de héroe, logos de clientes) se sustituyen
  por mockups en CSS puro, coherentes con la nueva identidad.
```
