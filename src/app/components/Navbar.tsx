import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

// Section: Navbar

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "SOBRE", href: "#sobre" },
    { label: "MODALIDADES", href: "#modalidades" },
    { label: "CURSOS", href: "#cursos" },
    { label: "HORÁRIOS", href: "#horarios" },
    { label: "INSTRUTORES", href: "#instrutores" },
    { label: "AVALIAÇÕES", href: "#avaliacoes" },
    { label: "CONTACTOS", href: "#contacto" },
  ];

  // smooth scroll function
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false); // close mobile menu on link click
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-[#1E1E1E] ${
          isScrolled
            ? "bg-[#0A0A0A]/85 backdrop-blur-md" /* glassmorphism ao scroll */
            : "bg-[#0A0A0A]"
        }`}
        style={{ height: "72px" }}
      >
        <div className="max-w-360 mx-auto px-20 h-full flex items-center justify-between">
          {/* Logo — wordmark in white */}
          <div className="flex items-center gap-3">
            {/* Logo icon — simplified geometric arrow */}
            <div className="w-8 h-8 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Logo Icon"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <span className="text-white font-['Bebas_Neue'] text-xl tracking-widest">
              VICTORIOUS JIU JITSU
            </span>
          </div>

          {/* Navigation Links — desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-muted-foreground text-sm tracking-widest uppercase hover:text-white transition-colors relative group"
              >
                {link.label}
                {/* Animated underline on hover */}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-200" />
              </button>
            ))}
          </div>

          {/* CTA — desktop */}
          <button
            onClick={() => scrollToSection("#contacto")}
            className="hidden lg:block bg-white text-[#0A0A0A] px-6 py-2.5 rounded text-sm font-bold tracking-widest uppercase hover:bg-[#CCCCCC] transition-colors"
          >
            Aula Experimental
          </button>

          {/* Hamburger — mobile */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer — slide from the right */}
      <div
        className={`fixed top-18 right-0 bottom-0 w-80 bg-[#0A0A0A] border-l border-[#1E1E1E] z-40 transform transition-transform duration-300 lg:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 gap-2">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="text-muted-foreground text-left text-sm tracking-widest uppercase hover:text-white transition-colors py-4 border-b border-[#1E1E1E]"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("#contactos")}
            className="bg-white text-[#0A0A0A] px-6 py-4 rounded text-sm font-bold tracking-widest uppercase hover:bg-[#CCCCCC] transition-colors mt-6"
          >
            Aula Experimental
          </button>
        </div>
      </div>

      {/* Dark overlay beneath the mobile drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
