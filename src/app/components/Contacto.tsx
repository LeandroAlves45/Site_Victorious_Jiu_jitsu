import { MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";

// Section: "Contacto" - layout two columns
export function Contacto() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
  });

  // submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Obrigado pela tua mensagem! Entraremos em contacto em breve.");
    setFormData({
      nome: "",
      email: "",
      telefone: "",
      mensagem: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contacto" className="py-24 bg-[#111111]">
      <div className="max-w-360 mx-auto px-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column: Contact Info */}
          <div>
            <h2 className="font-['Bebas_Neue'] text-white uppercase mb-10">
              Fala Connosco
            </h2>

            {/* Detalhes de contacto */}
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <MapPin className="text-white shrink-0 mt-1" size={22} />
                <div>
                  <p className="text-white font-semibold text-sm mb-1">
                    Morada
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    R. Augusto Simões 1182
                    <br /> 4470-147, Maia
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-white shrink-0 mt-1" size={22} />
                <div>
                  <p className="text-white font-semibold text-sm mb-1">
                    Telefone
                  </p>
                  <a
                    href="tel:+351912345678"
                    className="text-muted-foreground hover:text-white transition-colors text-sm"
                  >
                    +351 912 345 678
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-white shrink-0 mt-1" size={22} />
                <div>
                  <p className="text-white font-semibold text-sm mb-1">Email</p>
                  <a
                    href="mailto:exemplo@dominio.com"
                    className="text-muted-foreground hover:text-white transition-colors text-sm"
                  >
                    exemplo@dominio.com
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="rounded-lg overflow-hidden border border-[#1E1E1E] mb-8 h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3003.4!2d-8.6250!3d41.2354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zVmljdG9yaW91cyUyMEppdSUyMEppdHN1!5e0!3m2!1spt!2spt!4v1700000000"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "grayscale(1) invert(0.92) contrast(0.9)",
                }}
                allowFullScreen
                loading="lazy"
                title="Victorious Jiu-Jitsu - Maia"
              />
            </div>

            {/* Social Media Links */}
            <div className="flex gap-4">
              {/* Instagram */}
              <a
                href="https://instagram.com/victoriousjj"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-[#333333] flex items-center justify-center text-muted-foreground hover:bg-white hover:text-[#0A0A0A] transition-all"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com/victoriousjj"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-[#333333] flex items-center justify-center text-muted-foreground hover:bg-white hover:text-[#0A0A0A] transition-all"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div>
            <div className="bg-white/5 border border-[#333333] rounded-lg p-6 mb-8">
              <h3 className="text-white font-semibold text-sm mb-3 font-['Inter'] normal-case">
                Envia-nos uma mensagem
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Se tiveres alguma dúvida ou quiseres saber mais sobre as nossas
                aulas, não hesites em contactar-nos!
              </p>
            </div>

            {/* Forms */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="nome"
                  className="block text-white text-xs font-semibold tracking-widest uppercase mb-2"
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1A1A1A] border-b-2 border-[#333333] text-white px-4 py-3 focus:border-white focus:outline-none transition-colors text-sm"
                  placeholder="Digite o seu nome"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-white text-xs font-semibold tracking-widest uppercase mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1A1A1A] border-b-2 border-[#333333] text-white px-4 py-3 focus:border-white focus:outline-none transition-colors text-sm"
                  placeholder="Digite o seu email"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="telefone"
                  className="block text-white text-xs font-semibold tracking-widest uppercase mb-2"
                >
                  Telefone{" "}
                  <span className="text-[#555555] normal-case tracking-normal font-normal">
                    (opcional)
                  </span>
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  className="w-full bg-[#1A1A1A] border-b-2 border-[#333333] text-white px-4 py-3 focus:border-white focus:outline-none transition-colors text-sm"
                  placeholder="Digite o seu telefone"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="mensagem"
                  className="block text-white text-xs font-semibold tracking-widest uppercase mb-2"
                >
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-[#1A1A1A] border-b-2 border-[#333333] text-white px-4 py-3 focus:border-white focus:outline-none transition-colors text-sm resize-none h-32"
                  placeholder="Digite a sua mensagem"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-white text-[#0A0A0A] py-4 rounded font-bold tracking-widest uppercase hover:bg-[#CCCCCC] transition-colors text-sm"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
