import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Features from "@/components/Features";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Monitorización de precios — MetricFlow",
  description:
    "Monitorea y compara los precios de tu competencia en tiempo real. Alertas automáticas, histórico de precios y reportes accionables.",
  alternates: { canonical: "/monitorizacion" },
};

export default function MonitorizacionPage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        <PageHeader
          eyebrow="Monitorización de precios"
          title={
            <>
              Inteligencia de precios <span className="text-gradient">en tiempo real</span>
            </>
          }
          description="Rastrea a tus competidores 24/7, detecta cambios al instante y convierte los datos del mercado en decisiones de pricing acertadas."
          breadcrumbs={[{ label: "Monitorización" }]}
        />
        <Features />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
