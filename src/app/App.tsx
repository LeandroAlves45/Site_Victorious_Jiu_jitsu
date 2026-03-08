import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Modalidades } from "./components/Modalidades";
import { Instrutores } from "./components/Instrutores";
import { Footer } from "./components/Footer";
import { Contacto } from "./components/Contacto";
import { Horarios } from "./components/Horarios";
import { Avaliacoes } from "./components/Avaliacoes";
import { CTABanner } from "./components/CTABanner";
import { Cursos } from "./components/Cursos";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <About />
      <Modalidades />
      <Cursos />
      <Horarios />
      <Instrutores />
      <Avaliacoes />
      <CTABanner />
      <Contacto />
      <Footer />
    </div>
  );
}
