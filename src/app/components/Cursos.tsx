import { useState, useEffect } from "react";
import {
  Clock,
  Users,
  Award,
  ExternalLink,
  X,
  ChevronRight,
  Check,
} from "lucide-react";

// Section: Cursos

interface Course {
  title: string;
  description: string;
  price: string;
  originalPrice?: string; // if have discounts
  buyUrl: string;
  duration: string;
  level: string;
  spots?: number;
  badge: string;
  isFeatured?: boolean;
  topics: string[]; // list of key topics covered
  fullDescription: string; // for modal with more details
  format: string; // e.g. "Video-aulas", "PDFs", "Aulas ao vivo"
  modules: { title: string; lessons: number }[]; // breakdown of course modules
}

const courses: Course[] = [
  {
    title: "Curso Completo de Jiu-Jitsu para Adultos",
    description:
      "Aprenda Jiu-Jitsu do zero ao avançado com nosso curso completo para adultos. Técnicas, estratégias e condicionamento físico para todos os níveis.",
    price: "€199",
    buyUrl: "https://www.victoriousjiujitsu.com/cursos/curso-completo-adultos",
    duration: "6 meses",
    level: "Iniciante a Avançado",
    spots: 20,
    badge: "Mais Popular",
    isFeatured: true,
    topics: [
      "Técnicas básicas e avançadas",
      "Defesa pessoal",
      "Treinos de resistência",
      "Estratégias de competição",
      "Aulas práticas e teóricas",
    ],
    fullDescription:
      "Curso completo de Jiu-Jitsu para adultos, abrangendo desde técnicas básicas até avançadas, estratégias de competição e condicionamento físico.",
    format: "Video-aulas",
    modules: [
      { title: "Módulo 1: Fundamentos", lessons: 10 },
      { title: "Módulo 2: Técnicas Intermediárias", lessons: 15 },
      { title: "Módulo 3: Técnicas Avançadas", lessons: 20 },
    ],
  },
  {
    title: "Curso de Jiu-Jitsu para Crianças",
    description:
      "Introduza seu filho ao mundo do Jiu-Jitsu com nosso curso especialmente desenvolvido para crianças. Foco em desenvolvimento motor, disciplina e diversão.",
    price: "€149",
    buyUrl: "https://www.victoriousjiujitsu.com/cursos/curso-criancas",
    duration: "6 meses",
    level: "Iniciante",
    spots: 15,
    badge: "Ideal para Crianças",
    topics: [
      "Técnicas adaptadas para crianças",
      "Desenvolvimento motor",
      "Disciplina e respeito",
      "Jogos e atividades lúdicas",
      "Aulas seguras e divertidas",
    ],
    fullDescription:
      "Curso de Jiu-Jitsu para crianças, focado em desenvolvimento motor, disciplina e diversão, com técnicas adaptadas para crianças.",
    format: "Video-aulas",
    modules: [
      { title: "Módulo 1: Fundamentos", lessons: 8 },
      { title: "Módulo 2: Técnicas Intermediárias", lessons: 12 },
      { title: "Módulo 3: Técnicas Avançadas", lessons: 16 },
    ],
  },
  {
    title: "Curso Avançado de Jiu-Jitsu",
    description:
      "Aprimore suas habilidades com nosso curso avançado de Jiu-Jitsu. Técnicas complexas, estratégias de competição e preparação física para atletas experientes.",
    price: "€249",
    buyUrl: "https://www.victoriousjiujitsu.com/cursos/curso-avancado",
    duration: "6 meses",
    level: "Avançado",
    spots: 10,
    badge: "Para Atletas",
    topics: [
      "Técnicas avançadas e complexas",
      "Estratégias de competição",
      "Treinos de alta intensidade",
      "Análise de lutas",
      "Preparação física avançada",
    ],
    fullDescription:
      "Curso avançado de Jiu-Jitsu, focado em técnicas complexas, estratégias de competição e preparação física para atletas experientes.",
    format: "Video-aulas",
    modules: [
      { title: "Módulo 1: Fundamentos Avançados", lessons: 10 },
      { title: "Módulo 2: Técnicas Avançadas", lessons: 15 },
      { title: "Módulo 3: Estratégias de Competição", lessons: 20 },
    ],
  },
  {
    title: "Curso de Jiu-Jitsu No-Gi",
    description:
      "Aprenda as técnicas específicas do Jiu-Jitsu No-Gi com nosso curso dedicado. Foco em técnicas sem kimono, ideal para competições e treinos de resistência.",
    price: "€179",
    buyUrl: "https://www.victoriousjiujitsu.com/cursos/curso-no-gi",
    duration: "6 meses",
    level: "Intermediário a Avançado",
    spots: 15,
    badge: "No-Gi",
    topics: [
      "Técnicas específicas para No-Gi",
      "Estratégias de competição No-Gi",
      "Treinos de resistência",
      "Defesa pessoal sem kimono",
      "Aulas práticas e teóricas",
    ],
    fullDescription:
      "Curso de Jiu-Jitsu No-Gi, focado em técnicas específicas para treinos e competições sem kimono, ideal para atletas que buscam versatilidade.",
    format: "Video-aulas",
    modules: [
      { title: "Módulo 1: Fundamentos No-Gi", lessons: 10 },
      { title: "Módulo 2: Técnicas Intermediárias No-Gi", lessons: 15 },
      { title: "Módulo 3: Técnicas Avançadas No-Gi", lessons: 20 },
    ],
  },
];

function CursoModal({
  course,
  onClose,
}: {
  course: Course;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden"; // Prevent background scrolling
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = ""; // Restore scrolling
    };
  }, [onClose]);

  const totalLessons = course.modules.reduce(
    (sum, mod) => sum + mod.lessons,
    0,
  );

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
      onClick={onClose}
    >
      <div
        className="relative bg-[#111111] border border-[#2A2A2A] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div className="p-6 border-b border-[#1E1E1E] relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 border border-[#333333] flex items-center justify-center text-white hover:bg-white hover:text-[#0A0A0A] transition-all"
            aria-label="Fechar"
          >
            <X size={18} />
          </button>

          {/* Badge */}
          {course.isFeatured && (
            <span className="inline-block bg-white text-[#0A0A0A] text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full mb-3">
              {course.badge}
            </span>
          )}

          <h3 className="font-['Bebas_Neue'] text-white text-3xl tracking-wide pr-10 mb-4">
            {course.title}
          </h3>

          {/* Meta: duration, level, spots, format */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
              <Clock size={13} className="text-white/60" />
              {course.duration}
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
              <Award size={13} className="text-white/60" />
              {course.level}
            </div>
            {course.spots && (
              <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                <Users size={13} className="text-white/60" />
                {course.spots} vagas
              </div>
            )}
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
              <ExternalLink size={13} className="text-white/60" />
              {course.format}
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="p-6">
          {/* Full description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {course.fullDescription}
          </p>

          {/* Course totals */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-card border border-[#1E1E1E] rounded-lg p-3 text-center">
              <p className="text-white font-['Bebas_Neue'] text-2xl">
                {course.modules.length}
              </p>
              <p className="text-[#555555] text-xs uppercase tracking-wider">
                Módulos
              </p>
            </div>
            <div className="bg-card border border-[#1E1E1E] rounded-lg p-3 text-center">
              <p className="text-white font-['Bebas_Neue'] text-2xl">
                {totalLessons}
              </p>
              <p className="text-[#555555] text-xs uppercase tracking-wider">
                Aulas
              </p>
            </div>
            <div className="bg-card border border-[#1E1E1E] rounded-lg p-3 text-center">
              <p className="text-white font-['Bebas_Neue'] text-2xl">
                {course.duration.split(" ")[0]}
              </p>
              <p className="text-[#555555] text-xs uppercase tracking-wider">
                {course.duration.split(" ")[1]}
              </p>
            </div>
          </div>

          {/* Included content */}
          <div className="mb-6">
            <p className="text-white text-xs font-bold tracking-widest uppercase mb-3">
              O que inclui:
            </p>
            <ul className="space-y-2">
              {course.topics.map((t, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground text-sm"
                >
                  <Check size={14} className="text-white shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Separator */}
          <div className="h-px bg-[#1E1E1E] mb-6" />

          {/* Course structure — simple visual accordion */}
          <div className="mb-8">
            <p className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Estrutura do curso:
            </p>
            <div className="space-y-2">
              {course.modules.map((module, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-card border border-[#1E1E1E] rounded-lg px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    {/* Module number */}
                    <span className="w-6 h-6 rounded-full bg-white/10 border border-[#333333] flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-white text-sm">{module.title}</span>
                  </div>
                  <span className="text-[#555555] text-xs whitespace-nowrap ml-3">
                    {module.lessons} aulas
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Price + buy button */}
          <div className="flex items-center justify-between gap-4 bg-card border border-[#1E1E1E] rounded-lg p-4 mb-4">
            <div>
              {course.originalPrice && (
                <p className="text-[#555555] text-xs line-through mb-0.5">
                  {course.originalPrice}
                </p>
              )}
              <p className="text-white font-['Bebas_Neue'] text-4xl">
                {course.price}
              </p>
              <p className="text-[#555555] text-xs">
                Acesso imediato após pagamento
              </p>
            </div>
            <button
              onClick={() =>
                window.open(course.buyUrl, "_blank", "noopener,noreferrer")
              }
              className={`flex items-center gap-2 px-7 py-4 rounded font-bold text-sm tracking-widest uppercase transition-all hover:-translate-y-0.5 ${
                course.isFeatured
                  ? "bg-white text-[#0A0A0A] hover:bg-[#CCCCCC] shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
                  : "bg-[#1E1E1E] text-white hover:bg-[#2A2A2A] border border-[#333333]"
              }`}
            >
              Comprar
              <ExternalLink size={14} />
            </button>
          </div>

          <p className="text-center text-[#555555] text-xs">
            Dúvidas?{" "}
            <a
              href="mailto:victoriouscomercial@gmail.com"
              className="text-muted-foreground hover:text-white transition-colors"
            >
              victoriouscomercial@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Cursos() {
  const [selected, setSelected] = useState<Course | null>(null);

  return (
    <section id="cursos" className="py-24 bg-[#111111]">
      <div className="max-w-360 mx-auto px-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-white text-xs font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full border border-[#333333]">
              Formação Online
            </span>
          </div>
          <h2 className="font-['Bebas_Neue'] text-white uppercase mb-4">
            Cursos Disponíveis
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
            Aprende ao teu ritmo com os cursos online da Victorious. Acesso
            imediato após a compra.
          </p>
        </div>

        {/* Grid de cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className={`bg-card rounded-xl flex flex-col overflow-hidden relative hover:shadow-[0_0_40px_rgba(255,255,255,0.07)] hover:-translate-y-1 transition-all duration-300 cursor-pointer group ${
                course.isFeatured
                  ? "ring-2 ring-white"
                  : "border border-[#1E1E1E]"
              }`}
            >
              {/* Badge */}
              {course.badge && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-white text-[#0A0A0A] text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full">
                    {course.badge}
                  </span>
                </div>
              )}

              <div className="p-7 flex flex-col flex-1">
                {/* Title */}
                <h3 className="font-['Bebas_Neue'] text-white text-2xl tracking-wide mb-3 pr-20">
                  {course.title}
                </h3>

                {/* Short description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {course.description}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap gap-3 mb-6">
                  <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                    <Clock size={13} className="text-white/60" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                    <Award size={13} className="text-white/60" />
                    {course.level}
                  </div>
                  {course.spots && (
                    <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                      <Users size={13} className="text-white/60" />
                      {course.spots} vagas
                    </div>
                  )}
                </div>

                {/* Topics */}
                <div className="mb-6 flex-1">
                  <p className="text-white text-xs font-semibold tracking-widest uppercase mb-3">
                    O que inclui:
                  </p>
                  <ul className="space-y-2">
                    {course.topics.map((topic, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-muted-foreground text-sm"
                      >
                        <span className="text-white mt-0.5 shrink-0">✓</span>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer: price + buttons */}
                <div className="mt-auto">
                  <div className="h-px bg-[#1E1E1E] mb-5" />
                  <div className="flex items-center justify-between gap-3">
                    {/* Price */}
                    <div>
                      {course.originalPrice && (
                        <p className="text-[#555555] text-xs line-through mb-0.5">
                          {course.originalPrice}
                        </p>
                      )}
                      <p className="text-white font-['Bebas_Neue'] text-3xl">
                        {course.price}
                      </p>
                    </div>

                    {/* Two buttons: "View details" and "Buy" */}
                    <div className="flex gap-2">
                      {/*
                        "View details" — opens the modal with full information.
                        e.stopPropagation() prevents the click from bubbling up to the parent card.
                      */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(course);
                        }}
                        className="flex items-center gap-1.5 px-4 py-3 rounded font-bold text-xs tracking-widest uppercase bg-transparent border border-[#333333] text-muted-foreground hover:border-white hover:text-white transition-all"
                      >
                        Detalhes
                        <ChevronRight size={13} />
                      </button>

                      {/* "Comprar" — goes directly to the buyUrl */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(
                            course.buyUrl,
                            "_blank",
                            "noopener,noreferrer",
                          );
                        }}
                        className={`flex items-center gap-2 px-5 py-3 rounded font-bold text-xs tracking-widest uppercase transition-all hover:-translate-y-0.5 ${
                          course.isFeatured
                            ? "bg-white text-[#0A0A0A] hover:bg-[#CCCCCC]"
                            : "bg-[#1E1E1E] text-white hover:bg-[#2A2A2A] border border-[#333333]"
                        }`}
                      >
                        Comprar
                        <ExternalLink size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[#555555] text-xs mt-10">
          Acesso imediato após pagamento confirmado. Para dúvidas contacta-nos
          em{" "}
          <a
            href="mailto:victoriouscomercial@gmail.com"
            className="text-muted-foreground hover:text-white transition-colors"
          >
            victoriouscomercial@gmail.com
          </a>
        </p>
      </div>

      {selected && (
        <CursoModal course={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
