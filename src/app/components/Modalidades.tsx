// Section: Modalidades

import { useState, useEffect } from "react";
import { X, Clock, Users, ChevronRight } from "lucide-react";

interface Modalidade {
  title: string;
  badge: string;
  badgeColor: "solid" | "outline";
  description: string;
  image: string;
  levels: boolean[]; // [iniciante, intermediário, avançado]
  fullDescription: string;
  schedule: string;
  duration: string;
  minAge?: number;
  highlights: string[];
}

const classes: Modalidade[] = [
  {
    title: "Jiu-Jitsu Fundamentos",
    badge: "Adultos",
    badgeColor: "solid",
    description:
      "Aulas para iniciantes, focadas em técnicas básicas e fundamentos do Jiu-Jitsu.",
    image: "/logo_fundamentos.jpeg",
    levels: [true, true, true],
    fullDescription:
      "O programa de Fundamentos é o ponto de entrada ideal para quem nunca praticou Jiu-Jitsu. As aulas são estruturadas para que aprendas as posições base, os primeiros escapes e as principais finalizações de forma progressiva e segura.",
    schedule: "Segunda a Sexta - 19:30 às 20:30",
    duration: "1 hora",
    highlights: [
      "Aulas 100% práticas, com foco em técnica e repetição",
      "Instrutores experientes dedicados a iniciantes",
      "Ambiente acolhedor e sem pressão para competir",
    ],
  },
  {
    title: "Jiu-Jitsu Avançado",
    badge: "Adultos",
    badgeColor: "solid",
    description:
      "Aulas para praticantes avançados, com foco em técnicas complexas e estratégias de competição.",
    image: "/logo_avancado.jpeg",
    levels: [false, true, true],
    fullDescription:
      "O programa Avançado é destinado a praticantes que já dominam os fundamentos e querem levar seu Jiu-Jitsu para o próximo nível. As aulas incluem técnicas avançadas, transições rápidas e estratégias de competição para quem busca evolução constante.",
    schedule: "Segunda, Quarta e Sexta - 8:00 às 9:00",
    duration: "1 hora",
    highlights: [
      "Técnicas avançadas e combinações complexas",
      "Treinos intensos para preparação de competições",
      "Instrutores com experiência em competições nacionais e internacionais",
    ],
  },
  {
    title: "Jiu-Jitsu No-Gi",
    badge: "Adultos",
    badgeColor: "solid",
    description:
      "Aulas de Jiu-Jitsu sem kimono, focadas em técnicas específicas para competições No-Gi.",
    image:
      "https://images.unsplash.com/photo-1542937307-973ad1f0b10f?w=800&q=80",
    levels: [true, true, true],
    fullDescription:
      "O programa No-Gi é perfeito para quem quer se preparar para competições sem kimono ou simplesmente experimentar uma variação do Jiu-Jitsu. As aulas focam em técnicas específicas para o grappling sem kimono, com ênfase em controle e finalizações rápidas.",
    schedule: "Terça e Quinta - 20:30 às 21:30",
    duration: "1 hora",
    highlights: [
      "Técnicas específicas para No-Gi, incluindo controle e finalizações",
      "Treinos dinâmicos com ênfase em resistência e explosão",
      "Instrutores com experiência em competições No-Gi",
    ],
  },
  {
    title: "Jiu-Jitsu Kids",
    badge: "Crianças",
    badgeColor: "outline",
    description:
      "Aulas para crianças, com foco em desenvolvimento motor, disciplina e diversão.",
    image: "/logo_kids.jpeg",
    levels: [true, true, false],
    fullDescription:
      "O programa Kids é projetado para crianças de 4 a 12 anos, com aulas que combinam técnicas básicas de Jiu-Jitsu com jogos e atividades lúdicas. O objetivo é desenvolver habilidades motoras, disciplina e autoconfiança em um ambiente seguro e divertido.",
    schedule: "Segunda e Quarta - 18:00 às 19:00",
    duration: "1 hora",
    highlights: [
      "Aulas lúdicas e educativas para crianças",
      "Desenvolvimento de habilidades motoras e disciplina",
      "Instrutores experientes em ensino infantil",
    ],
  },
];

function ModalidadeModal({
  modalidade,
  onClose,
}: {
  modalidade: Modalidade;
  onClose: () => void;
}) {
  const levelsLabels = ["Iniciante", "Intermediário", "Avançado"];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);

    //Block scroll when modal is open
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
      {/*Modal Box. e.stopPropagation() to prevent clicks inside the modal from closing it */}
      <div
        className="relative bg-[#111111] border border-[#2A2A2A] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header Image ── */}
        <div className="relative h-56 overflow-hidden rounded-t-xl shrink-0">
          <img
            src={modalidade.image}
            alt={modalidade.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient to make text readable over the image */}
          <div className="absolute inset-0 bg-linear-to-t from-[#111111] via-black/40 to-transparent" />

          {/* Close button (X) */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0A0A0A] transition-all"
            aria-label="Fechar modal"
          >
            <X size={18} />
          </button>

          {/* Badge + titles  */}
          <div className="absolute bottom-4 left-6 right-6">
            <span
              className={`text-xs font-bold tracking-wider px-3 py-1 rounded-full mb-2 inline-block ${
                modalidade.badgeColor === "solid"
                  ? "bg-white text-[#0A0A0A]"
                  : "border border-white text-white"
              }`}
            >
              {modalidade.badge}
            </span>
            <h3 className="font-['Bebas_Neue'] text-white text-3xl tracking-wide">
              {modalidade.title}
            </h3>
          </div>
        </div>

        {/* ── Modal Body ── */}
        <div className="p-6">
          {/* full description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {modalidade.fullDescription}
          </p>

          {/* Cards of meta-info: schedule, duration, minAge */}
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="flex items-center gap-3 bg-card border border-[#1E1E1E] rounded-lg px-4 py-3">
              <Clock size={15} className="text-white/50 shrink-0" />
              <div>
                <p className="text-[#555555] text-[10px] uppercase tracking-widest mb-0.5">
                  Horário
                </p>
                <p className="text-white text-sm font-semibold">
                  {modalidade.schedule}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-card border border-[#1E1E1E] rounded-lg px-4 py-3">
              <Clock size={15} className="text-white/50 shrink-0" />
              <div>
                <p className="text-[#555555] text-[10px] uppercase tracking-widest mb-0.5">
                  Duração
                </p>
                <p className="text-white text-sm font-semibold">
                  {modalidade.duration}
                </p>
              </div>
            </div>
            {/* field "minAge" — only show if exists */}
            {modalidade.minAge && (
              <div className="flex items-center gap-3 bg-card border border-[#1E1E1E] rounded-lg px-4 py-3">
                <Users size={15} className="text-white/50 shrink-0" />
                <div>
                  <p className="text-[#555555] text-[10px] uppercase tracking-widest mb-0.5">
                    Idade mínima
                  </p>
                  <p className="text-white text-sm font-semibold">
                    {modalidade.minAge}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Levels */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[#555555] text-xs uppercase tracking-wider">
              Níveis:
            </span>
            <div className="flex gap-3">
              {modalidade.levels.map((active, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      active ? "bg-white" : "bg-[#2A2A2A]"
                    }`}
                  />
                  <span
                    className={`text-xs ${active ? "text-white" : "text-[#333333]"}`}
                  >
                    {levelsLabels[i]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Separator */}
          <div className="h-px bg-[#1E1E1E] mb-6" />

          {/* Highlights */}
          <p className="text-white text-xs font-bold tracking-widest uppercase mb-4">
            O que vais aprender:
          </p>
          <ul className="space-y-3 mb-8">
            {modalidade.highlights.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-muted-foreground text-sm"
              >
                <span className="text-white mt-0.5 shrink-0">✓</span>
                {point}
              </li>
            ))}
          </ul>

          {/* CTA — close the modal and scroll to contact */}
          <button
            onClick={() => {
              onClose();
              /*
                    setTimeout with 150ms to wait for the modal to close before scrolling.
                    Without the delay, scrollIntoView might not work correctly
                    because the body still has overflow:hidden at that moment.
                */
              setTimeout(() => {
                document
                  .querySelector("#contacto")
                  ?.scrollIntoView({ behavior: "smooth" });
              }, 150);
            }}
            className="w-full bg-white text-[#0A0A0A] py-4 rounded font-bold tracking-widest uppercase hover:bg-[#CCCCCC] transition-colors text-sm"
          >
            Marcar Aula Experimental
          </button>
        </div>
      </div>
    </div>
  );
}

export function Modalidades() {
  const [selected, setSelected] = useState<Modalidade | null>(null);
  const levelsLabels = ["Iniciante", "Intermediário", "Avançado"];

  return (
    <section id="modalidades" className="py-24 bg-[#111111]">
      <div className="max-w-360 mx-auto px-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-white text-xs font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full border border-[#333333]">
              O Que Oferecemos
            </span>
          </div>
          <h2 className="font-['Bebas_Neue'] text-white uppercase">
            Modalidades
          </h2>
        </div>

        {/* Grid of cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((classItem, index) => (
            <div
              key={index}
              onClick={() => setSelected(classItem)} // opens the modal when clicking on the card
              className="bg-card rounded-lg overflow-hidden hover:shadow-[0_0_40px_rgba(255,255,255,0.08)] hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
              style={{ borderTop: "3px solid #FFFFFF" }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={classItem.image}
                  alt={classItem.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-card to-transparent opacity-70" />
              </div>

              {/* Card content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-['Bebas_Neue'] text-white text-2xl tracking-wide leading-tight pr-3">
                    {classItem.title}
                  </h3>
                  <span
                    className={`text-xs font-bold tracking-wider px-3 py-1 rounded-full whitespace-nowrap shrink-0 ${
                      classItem.badgeColor === "solid"
                        ? "bg-white text-[#0A0A0A]"
                        : "border border-white text-white"
                    }`}
                  >
                    {classItem.badge}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {classItem.description}
                </p>

                {/* Levels */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[#555555] text-xs uppercase tracking-wider">
                    Níveis:
                  </span>
                  <div className="flex gap-2 items-center">
                    {classItem.levels.map((active, i) => (
                      <div
                        key={i}
                        title={levelsLabels[i]}
                        className={`w-2.5 h-2.5 rounded-full ${
                          active ? "bg-white" : "bg-[#2A2A2A]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[#555555] text-xs ml-1">
                    {classItem.levels.filter(Boolean).length === 3
                      ? "Todos os níveis"
                      : "Iniciante / Interm."}
                  </span>
                </div>

                {/*
                  "Ver mais" button — indicates visually that the card is interactive.
                  The gap increases on hover of the card (group-hover:gap-3) creating an
                  arrow-forward effect.
                */}
                <div className="flex items-center gap-1.5 text-white text-xs font-bold tracking-widest uppercase group-hover:gap-3 transition-all duration-200">
                  <span>Ver mais</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal — only mounted when selected !== null */}
      {selected && (
        <ModalidadeModal
          modalidade={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
