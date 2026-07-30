import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";
import ShinyText from "@/components/ShinyText";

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
            <ShinyText
              text={
                <>
                  Hablemos de tu <span className="text-gradient">estrategia de precios</span>
                </>
              }
              color="#ffffff"
              shineColor="#67e8f9"
              speed={3}
            />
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
