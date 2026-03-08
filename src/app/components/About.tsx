import { Shield, Users, Star, MapPin } from "lucide-react";

// Section: "Sobre Nós" - layout two columns
export function About() {
  return (
    <section id="sobre" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-360 mx-auto px-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text */}
          <div>
            {/* Tags */}
            <div className="inline-block mb-6">
              <span className="text-white text-xs font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full border border-[#333333]">
                Quem somos?
              </span>
            </div>

            <h2 className="font-['Bebas_Neue'] text-white uppercase mb-8">
              O Jiu-Jitsu Como Caminho
            </h2>

            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              Na nossa academia em Maia, acreditamos que o Jiu Jitsu é uma
              ferramenta para encontrar a tua melhor versão — dentro e fora dos
              tatames. Um ambiente familiar, instrutores dedicados e uma
              comunidade acolhedora esperam por ti.
            </p>

            {/* List of features with icons */}
            <div className="space-y-6">
              {/* Feature 1 */}
              <div className="flex-items-start gap-4">
                <div className='shrink-0 w-12 h-12 rounded-lg bg-white/8 border border-["333333] flex items-center justify-center'>
                  <Shield className="text-white" size={22} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1 font-['Inter'] normal-case">
                    Segurança em primeiro lugar
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Ambiente seguro e controlado para todos os níveis de
                    experiência.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex-items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-lg bg-white/8 border border-['333333] flex items-center justify-center">
                  <Users className="text-white" size={22} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1 font-['Inter'] normal-case">
                    Comunidade familiar e acolhedora.
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Uma família unida pela paixão do Jiu-Jitsu.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex-items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-lg bg-white/8 border border-['333333] flex items-center justify-center">
                  <Star className="text-white" size={22} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1 font-['Inter'] normal-case">
                    Instrutores certificados e experientes.
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Equipa qualificada e dedicada ao teu progresso.
                  </p>
                </div>
              </div>

              {/* Right Column: Image */}
              <div className="relative">
                <div
                  className="relative overflow-hidden rounded-lg shadow-[0_0_60px_rgba(255,255,255,0,0.06)]"
                  style={{ borderLeft: "3px solid #FFFFFF" }}
                >
                  <img
                    src="/logo2.jpeg"
                    alt="Academia de Jiu-Jitsu em Maia"
                    className="w-full h-full object-cover rounded-lg"
                  />
                  {/* Overlay escuro*/}
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Card of location */}
                <div className="mt-6 bg-[#111111] rounded-lg p-6 border border-[#1E1E1E]">
                  <div className="flex items-center gap-4">
                    <MapPin className="text-white shrink-0" size={22} />
                    <div>
                      <p className="text-white font-semibold text-sm mb-1">
                        Nossa Localização
                      </p>
                      <p className="text-muted-foreground text-sm">
                        R. Augusto Simões 1182, 4470-147, Maia
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
