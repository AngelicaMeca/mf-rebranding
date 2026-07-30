import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FluidBackground from "@/components/FluidBackground";
import Button from "@/components/Button";
import ShinyText from "@/components/ShinyText";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-32">
        <FluidBackground variant="hero" />
        <div className="mx-auto max-w-xl text-center">
          <p className="text-7xl font-bold text-gradient sm:text-8xl">404</p>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <ShinyText text="Página no encontrada" color="#ffffff" shineColor="#67e8f9" speed={3} />
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            La página que buscas no existe o fue movida. Vuelve al inicio o explora nuestro blog.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/" size="lg">
              <Home size={18} />
              Volver al inicio
            </Button>
            <Button href="/blog" variant="ghost" size="lg">
              <ArrowLeft size={18} />
              Ir al blog
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
