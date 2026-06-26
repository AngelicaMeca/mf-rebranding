import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Industries from "@/components/Industries";
import Protection from "@/components/Protection";
import Contact from "@/components/Contact";
import Blog from "@/components/Blog";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        <Hero />
        <Features />
        <Industries />
        <Protection />
        <Contact />
        <Blog />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
