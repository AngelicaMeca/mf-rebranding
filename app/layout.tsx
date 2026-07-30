import type { Metadata } from "next";
import { Inter } from "next/font/google";
import GradualBlur from "@/components/GradualBlur";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MetricFlow — Inteligencia de precios en tiempo real",
  description:
    "Monitoreo de precios y protección de marca. Automatiza tu estrategia de pricing con inteligencia competitiva en tiempo real.",
  keywords: [
    "Monitoreo de precios",
    "Protección de marca",
    "Competencia",
    "Rastreador de precios",
    "Repricing dinámico",
  ],
  metadataBase: new URL("https://getmetricflow.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "MetricFlow — Inteligencia de precios en tiempo real",
    description: "Monitoreo de precios / Protección de marca",
    type: "website",
    url: "https://getmetricflow.com",
    siteName: "MetricFlow",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="antialiased" suppressHydrationWarning>
        {children}
        <GradualBlur
          target="page"
          position="top"
          height="6rem"
          strength={2}
          divCount={5}
          curve="bezier"
          exponential
          opacity={1}
          zIndex={1}
        />
        <GradualBlur
          target="page"
          position="bottom"
          height="6rem"
          strength={2}
          divCount={5}
          curve="bezier"
          exponential
          opacity={1}
          zIndex={1}
        />
      </body>
    </html>
  );
}
