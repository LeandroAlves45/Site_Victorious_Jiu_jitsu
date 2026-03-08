import { useState } from "react";
import { Star, ChevronDown, ChevronUp } from "lucide-react";

// Section: "Avaliações"

interface Review {
  name: string;
  initials: string;
  rating: number;
  time: string;
  comment: string;
}

const reviews: Review[] = [
  {
    name: "Leandro Alves",
    initials: "LA",
    rating: 5,
    time: "2 dias atrás",
    comment:
      "Excelente academia! Instrutores dedicados e ambiente acolhedor. Recomendo a todos que querem aprender Jiu-Jitsu.",
  },
  {
    name: "Rafaella Vieira",
    initials: "RV",
    rating: 5,
    time: "1 semana atrás",
    comment: "Ótima experiência! Ambiente amigável e instrutores qualificados.",
  },
  {
    name: "Vinicius Xavier",
    initials: "VX",
    rating: 5,
    time: "3 semanas atrás",
    comment:
      "Melhor academia de Jiu Jitsu da Maia! Professores excelentes, instalações top e um ambiente muito acolhedor.",
  },
  {
    name: "Carlos Branco",
    initials: "CB",
    rating: 5,
    time: "1 mês atrás",
    comment:
      "Excelente academia! Ambiente acolhedor e instrutores qualificados.",
  },
  {
    name: "Pedro Oliveira",
    initials: "PO",
    rating: 5,
    time: "2 meses atrás",
    comment:
      "Bom ambiente de união e companheirismo, ótima academia para aprender e evoluir! Recomendo 100%.",
  },
];

const TRUNCATE_LIMIT = 120;

// Card individual with expand and collapse functionality
function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.comment.length > TRUNCATE_LIMIT;

  return (
    <div
      className="bg-card rounded-lg p-6 hover:shadow-[0_0_30px_rgba(255,255,255,0.06)] hover:-translate-y-0.5 transition-all duration-300"
      style={{
        border: "1px solid #2A2A2A",
        borderLeft: "4px solid #FFFFFF",
      }}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} className="text-white fill-white" size={14} />
        ))}
      </div>

      {/* Comment — truncated or full based on state */}
      <p className="text-white text-sm italic leading-relaxed mb-2">
        "
        {isLong && !expanded
          ? review.comment.slice(0, TRUNCATE_LIMIT) + "…"
          : review.comment}
        "
      </p>

      {/*
        "Read more / Read less" button — only appears if the comment is long.
        Does not use onClick on the entire card to avoid conflicting with other events.
      */}
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-[#555555] hover:text-white text-xs font-semibold tracking-wider uppercase transition-colors mb-4"
        >
          {expanded ? (
            <>
              Ler menos <ChevronUp size={13} />
            </>
          ) : (
            <>
              Ler mais <ChevronDown size={13} />
            </>
          )}
        </button>
      )}

      {/* Visual separator */}
      {!isLong && <div className="mb-4" />}

      {/* Reviewer Info */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-[#0A0A0A] text-sm shrink-0">
          {review.initials}
        </div>
        <div>
          <p className="text-white font-semibold text-sm">{review.name}</p>
          <p className="text-[#555555] text-xs">{review.time}</p>
        </div>
      </div>
    </div>
  );
}

export function Avaliacoes() {
  return (
    <section id="avaliacoes" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-360 mx-auto px-20">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="text-white text-xs font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full border border-[#333333]">
              O Que Dizem Os Nossos Alunos
            </span>
          </div>
          <h2 className="font-['Bebas_Neue'] text-white uppercase mb-6">
            Avaliações
          </h2>

          {/* Summary of ratings */}
          <div className="flex items-center justify-center gap-2 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-white fill-white" size={24} />
            ))}
          </div>
          <p className="text-white font-semibold text-xl">
            5.0{" "}
            <span className="text-muted-foreground text-sm font-normal">
              (12 avaliações)
            </span>
          </p>
        </div>

        {/* Grid of cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <ReviewCard key={index} review={review} />
          ))}
        </div>

        {/* Link to Google */}
        <div className="text-center mt-10">
          <a
            href="https://www.google.com/maps/place/Victorious+Jiu+Jitsu+Maia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-white font-semibold text-sm uppercase tracking-wider transition-colors"
          >
            Ver todas as avaliações no Google
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
