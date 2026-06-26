import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Protection from "@/components/Protection";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Protección de marca — MetricFlow",
  description:
    "Protege tu marca de vendedores no autorizados y violaciones de MAP/MSRP. Visibilidad total del mercado y alertas inmediatas.",
  alternates: { canonical: "/proteccion-de-marca" },
};

export default function ProteccionPage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        <PageHeader
          eyebrow="Protección de marca"
          title={
            <>
              Tu reputación es <span className="text-gradient">valiosa</span>
            </>
          }
          description="Identifica vendedores no autorizados, detecta violaciones de precio mínimo anunciado y mantén el control de tu red de distribución."
          breadcrumbs={[{ label: "Protección de marca" }]}
        />
        <Protection />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
