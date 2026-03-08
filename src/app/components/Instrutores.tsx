import { useState, useEffect } from "react";
import { Instagram, X, Award, Clock, ChevronRight } from "lucide-react";

// Section: Instrutores

//type of data of instrutores

interface Instructor {
  name: string;
  belt: string;
  beltBg: string;
  beltBorder: string;
  bio: string;
  fullBio: string;
  image: string;
  instagram: string;
  instagramHandle: string;
  experience: string;
  specialties: string[];
  achievements: string[];
}

const instructors = [
  {
    name: "Vinícius Xavier",
    belt: "Faixa Preta",
    beltBg: "#000000",
    beltBorder: "#FFFFFF",
    bio: "Instrutor de Jiu-Jitsu com mais de 15 anos de experiência!",
    fullBio:
      "Vinícius Xavier é um instrutor de Jiu-Jitsu com mais de 15 anos de experiência. Ele começou a treinar ainda jovem e rapidamente se destacou nas competições locais e nacionais. Com uma paixão pelo ensino, Vinícius se dedicou a compartilhar seu conhecimento e experiência com alunos de todas as idades e níveis. Ele é conhecido por sua abordagem paciente e encorajadora, ajudando cada aluno a alcançar seu potencial máximo no tatame.",
    image: "/vinicius.jpeg",
    instagram: "https://www.instagram.com/viniciusxavierjj",
    instagramHandle: "@viniciusxavierjj",
    experience: "15 anos de experiência em Jiu-Jitsu",
    specialties: [
      "Técnicas de solo",
      "Defesa pessoal",
      "Treinamento para competições",
    ],
    achievements: [
      "Campeão regional por 3 anos consecutivos",
      "Medalhista em competições nacionais",
    ],
  },
  {
    name: "Magnum César",
    belt: "Faixa Preta",
    beltBg: "#000000",
    beltBorder: "#FFFFFF",
    bio: "Instrutor de Jiu-Jitsu com mais de 10 anos de experiência!",
    fullBio:
      "Magnum César é um instrutor de Jiu-Jitsu com mais de 10 anos de experiência. Ele começou a treinar em sua adolescência e rapidamente se apaixonou pelo esporte. Magnum é conhecido por sua abordagem técnica e estratégica, ajudando seus alunos a desenvolverem habilidades sólidas no tatame. Ele tem uma vasta experiência em competições e é dedicado a ajudar seus alunos a alcançarem seus objetivos, seja para defesa pessoal ou para competir em alto nível.",
    image: "/magnum.jpeg",
    instagram: "https://www.instagram.com/magnumcesarjj",
    instagramHandle: "@magnumcesarjj",
    experience: "10 anos de experiência em Jiu-Jitsu",
    specialties: [
      "Técnicas de solo",
      "Defesa pessoal",
      "Treinamento para competições",
    ],
    achievements: [
      "Campeão regional por 2 anos consecutivos",
      "Medalhista em competições nacionais",
    ],
  },
  {
    name: "Dino",
    belt: "Faixa Preta",
    beltBg: "#000000",
    beltBorder: "#FFFFFF",
    bio: "Instrutor de Jiu-Jitsu com mais de 20 anos de experiência!",
    fullBio:
      "Dino é um instrutor de Jiu-Jitsu com mais de 20 anos de experiência. Ele começou a treinar ainda jovem e rapidamente se destacou nas competições locais e nacionais. Com uma paixão pelo ensino, Dino se dedicou a compartilhar seu conhecimento e experiência com alunos de todas as idades e níveis. Ele é conhecido por sua abordagem paciente e encorajadora, ajudando cada aluno a alcançar seu potencial máximo no tatame.",
    image: "/dino.jpeg",
    instagram: "https://www.instagram.com/dinojiujitsupt",
    instagramHandle: "@dinojiujitsupt",
    experience: "20 anos de experiência em Jiu-Jitsu",
    specialties: [
      "Técnicas de solo",
      "Defesa pessoal",
      "Treinamento para competições",
    ],
    achievements: [
      "Campeão regional por 5 anos consecutivos",
      "Medalhista em competições nacionais e internacionais",
    ],
  },
];

function InstrutorModal({
  instructor,
  onClose,
}: {
  instructor: Instructor;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
      onClick={onClose}
    >
      <div
        className="relative bg-[#111111] border border-[#2A2A2A] rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header: circular photo + name + belt ── */}
        <div className="flex flex-col items-center pt-10 pb-6 px-6 border-b border-[#1E1E1E] relative">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 border border-[#333333] flex items-center justify-center text-white hover:bg-white hover:text-[#0A0A0A] transition-all"
            aria-label="Fechar"
          >
            <X size={18} />
          </button>

          {/* Image */}
          <div className="w-32 h-32 rounded-full overflow-hidden border-[3px] border-white shadow-[0_0_40px_rgba(255,255,255,0.15)] mb-4">
            <img
              src={instructor.image}
              alt={instructor.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Name */}
          <h3 className="font-['Bebas_Neue'] text-white text-3xl tracking-wide mb-2">
            {instructor.name}
          </h3>

          {/* Belt Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
            style={{
              border: `2px solid ${instructor.beltBorder}`,
              backgroundColor: `${instructor.beltBg}30`,
            }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-white" />
            <span className="text-white text-xs font-bold tracking-widest uppercase">
              {instructor.belt}
            </span>
          </div>

          {/* Experience */}
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Clock size={14} />
            <span>{instructor.experience} de experiência</span>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="p-6">
          {/* Full Bio */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {instructor.fullBio}
          </p>

          {/* Specialties */}
          <div className="mb-6">
            <p className="text-white text-xs font-bold tracking-widest uppercase mb-3">
              Especialidades
            </p>
            <div className="flex flex-wrap gap-2">
              {instructor.specialties.map((s, i) => (
                <span
                  key={i}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border border-[#333333] text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Separador */}
          <div className="h-px bg-[#1E1E1E] mb-6" />

          {/* Achievements */}
          <div className="mb-8">
            <p className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Conquistas
            </p>
            <ul className="space-y-3">
              {instructor.achievements.map((a, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground text-sm"
                >
                  {/* medals icon */}
                  <Award size={14} className="text-white shrink-0 mt-0.5" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Instagram */}
          <a
            href={instructor.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full border border-[#333333] text-muted-foreground hover:border-white hover:text-white py-3 rounded transition-all text-sm font-semibold"
          >
            <Instagram size={16} />
            {instructor.instagramHandle}
          </a>
        </div>
      </div>
    </div>
  );
}

export function Instrutores() {
  const [selected, setSelected] = useState<Instructor | null>(null);

  return (
    <section id="instrutores" className="py-24 bg-[#111111]">
      <div className="max-w-360 mx-auto px-20">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-white text-xs font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full border border-[#333333]">
              A Nossa Equipa
            </span>
          </div>
          <h2 className="font-['Bebas_Neue'] text-white uppercase">
            Instrutores
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {instructors.map((instructor, index) => (
            /*
              cursor-pointer + hover:scale-105 indicates that the card is clickable.
              The group allows animating the "View Profile" when hovering over the card.
            */
            <div
              key={index}
              onClick={() => setSelected(instructor)}
              className="text-center cursor-pointer group"
            >
              {/* Circular Photo — scales on hover */}
              <div className="relative inline-block mb-6">
                <div className="w-52 h-52 rounded-full overflow-hidden border-[3px] border-white shadow-[0_0_40px_rgba(255,255,255,0.12)] group-hover:shadow-[0_0_60px_rgba(255,255,255,0.2)] transition-all duration-300">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Name */}
              <h3 className="font-['Bebas_Neue'] text-white text-2xl mb-2 tracking-wide">
                {instructor.name}
              </h3>

              {/* Belt */}
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
                style={{
                  border: `2px solid ${instructor.beltBorder}`,
                  backgroundColor: `${instructor.beltBg}30`,
                }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-white" />
                <span className="text-white text-xs font-bold tracking-widest uppercase">
                  {instructor.belt}
                </span>
              </div>

              {/* Short Bio */}
              <p className="text-muted-foreground text-sm mb-5 px-4 leading-relaxed">
                {instructor.bio}
              </p>

              {/* "View Profile" */}
              <div className="flex items-center justify-center gap-1.5 text-white text-xs font-bold tracking-widest uppercase group-hover:gap-3 transition-all duration-200">
                <span>Ver perfil</span>
                <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <InstrutorModal
          instructor={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
