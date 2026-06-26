import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contacto — MetricFlow",
  description:
    "Habla con el equipo de MetricFlow. Agenda una demo y recibe un diagnóstico inicial de tu catálogo sin costo.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        <PageHeader
          eyebrow="Contacto"
          title={
            <>
              Hablemos de tu <span className="text-gradient">estrategia de precios</span>
            </>
          }
          description="¿Tienes preguntas? Nuestro equipo está listo para ayudarte. Respondemos en menos de 24 horas hábiles."
          breadcrumbs={[{ label: "Contacto" }]}
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
