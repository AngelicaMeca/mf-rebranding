import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Industries from "@/components/Industries";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Industrias — MetricFlow",
  description:
    "MetricFlow se adapta a múltiples industrias: retail, tecnología, automotriz, moda, electrónica y más. Descubre dónde aplica.",
  alternates: { canonical: "/industrias" },
};

export default function IndustriasPage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        <PageHeader
          eyebrow="Casos de aplicación"
          title={
            <>
              Una solución para <span className="text-gradient">cada industria</span>
            </>
          }
          description="Desde retail hasta e-commerce especializado, MetricFlow potencia la estrategia de precios de equipos en sectores muy distintos."
          breadcrumbs={[{ label: "Industrias" }]}
        />
        <Industries />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
