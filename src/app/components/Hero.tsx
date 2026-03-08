import { Star } from "lucide-react";

// Section: "Hero"

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-[#0A0A0A] pt-18">
      <div className="max-w-360 mx-auto w-full px-20">
        <div className="grid lg:grid-cols-[60%_40%] gap-0 items-center">
          {/* Left painel - Content */}
          <div className="py-20 pr-12">
            {/* Pill label */}
            <div className="inline-block mb-6">
              <span className="text-white text-xs font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full border border-[#333333]">
                Academia de Jiu Jitsu • Maia, Portugal
              </span>
            </div>

            {/* H1 Principal */}
            <h1 className="font-['Bebas_Neue'] text-white uppercase leading-none mb-6">
              Encontra A Tua
              <br />
              Melhor Versão
            </h1>

            <div className="w-16 h-1 bg-white mb-8" />

            {/* Body Text */}
            <p className="text-muted-foreground text-base leading-relaxed max-w-md mb-10">
              Na Victorious, o Jiu Jitsu é mais do que um desporto — é uma
              ferramenta de transformação pessoal.
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button
                onClick={() => scrollToSection("#contacto")}
                className="bg-white text-[#0A0A0A] px-8 py-4 rounded text-sm font-bold tracking-widest uppercase hover:bg-[#CCCCCC] transition-colors"
              >
                Marcar Aula Experimental
              </button>
              <button
                onClick={() => scrollToSection("#sobre")}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-[#0A0A0A] transition-all"
              >
                Conhecer a Academia
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-2 px-4 py-2 bg-[#111111] rounded-lg border border-[#1E1E1E]">
                <Star size={14} className="text-white fill-white" />
                <span className="text-white text-sm font-semibold">
                  5.0 Avaliação
                </span>
              </div>
              <div className="w-px h-8 bg-[#333333]" />
              <div className="px-4 py-2 bg-[#111111] rounded-lg border border-[#1E1E1E]">
                <span className="text-white text-sm font-semibold">
                  12 Opiniões
                </span>
              </div>
              <div className="w-px h-8 bg-[#333333]" />
              <div className="px-4 py-2 bg-[#111111] rounded-lg border border-[#1E1E1E]">
                <span className="text-white text-sm font-semibold">
                  Desde 2020
                </span>
              </div>
            </div>
          </div>

          {/* Right painel - Imagem */}
          <div className="relative h-150 lg:h-screen">
            <div
              className="absolute inset-0"
              style={{ clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0% 100%)" }}
            >
              <img
                src="https://images.unsplash.com/photo-1542937307-973ad1f0b10f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmF6aWxpYW4lMjBqaXUlMjBqaXRzdSUyMHRyYWluaW5nJTIwZ3JhcHBsaW5nfGVufDF8fHx8MTc3Mjg4OTIxMHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="BJJ Training"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, #0A0A0A 0%, transparent 35%)",
                }}
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Badge */}
            <div className="absolute top-12 right-12 bg-white rounded-full w-28 h-28 flex items-center justify-center shadow-2xl">
              <span className="text-[#0A0A0A] font-['Bebas_Neue'] text-center text-base leading-tight">
                BJJ
                <br />
                GI &<br />
                NO-GI
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
