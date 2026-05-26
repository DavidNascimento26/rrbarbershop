import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    text: "Excelente atendimento, ambiente muito confortável e profissionais qualificados. Melhor barbearia que já fui.",
    author: "Carlos M.",
    since: "Cliente há 2 anos",
  },
  {
    text: "Experiência diferenciada e cortes modernos. Não troco por nenhuma outra barbearia da cidade.",
    author: "Rafael S.",
    since: "Cliente há 1 ano",
  },
  {
    text: "Melhor barbearia da região, sem dúvida. O atendimento é de primeira e o resultado sempre impecável.",
    author: "Marcos P.",
    since: "Cliente há 3 anos",
  },
  {
    text: "Atendimento de primeira classe. Saí completamente satisfeito — só vou aqui daqui pra frente.",
    author: "Bruno T.",
    since: "Cliente há 8 meses",
  },
  {
    text: "Espaço impecável, profissionais super atenciosos e resultado perfeito. Vale muito cada centavo.",
    author: "João V.",
    since: "Cliente há 1 ano",
  },
  {
    text: "Fui com meu filho e os dois amamos. O espaço kids é incrível e meu corte ficou perfeito também.",
    author: "Thiago A.",
    since: "Cliente há 6 meses",
  },
];

function ReviewCard({
  text,
  author,
  since,
}: {
  text: string;
  author: string;
  since: string;
}) {
  return (
    <div className="w-[280px] sm:w-[340px] flex-shrink-0 mx-3">
      <div className="h-full bg-[#111111] border border-white/[0.05] p-6 flex flex-col justify-between hover:border-primary/20 transition-colors duration-500">
        <div>
          <div className="flex gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={12} fill="currentColor" className="text-primary/65" />
            ))}
          </div>
          <p className="text-muted-foreground font-sans text-sm leading-[1.8] italic">
            &ldquo;{text}&rdquo;
          </p>
        </div>
        <div className="mt-5 pt-4 border-t border-white/[0.04] flex items-center gap-3">
          <div className="w-7 h-7 flex-shrink-0 border border-primary/20 flex items-center justify-center">
            <span className="font-serif text-xs font-bold text-primary/80">
              {author[0]}
            </span>
          </div>
          <div>
            <span className="block font-serif font-bold text-foreground/85 text-sm">
              {author}
            </span>
            <span className="block font-sans text-muted-foreground/40 text-[0.6rem] tracking-wide uppercase mt-0.5">
              {since}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Reviews() {
  const doubled = [...reviews, ...reviews];

  return (
    <section
      id="reviews"
      className="py-20 md:py-28 bg-background relative overflow-hidden border-t border-border"
    >
      <div className="container mx-auto px-4 md:px-6 mb-14">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-sans tracking-[0.35em] text-primary/60 uppercase mb-4"
          >
            Depoimentos reais
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4"
          >
            O Que Nossos Clientes Dizem
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto"
          />
        </div>
      </div>

      <div className="relative w-full overflow-hidden pb-4">
        {/* Fade masks */}
        <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 md:w-48 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 md:w-48 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div
          className="flex w-max"
          style={{ animation: "reviewScroll 55s linear infinite" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.animationPlayState = "paused";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.animationPlayState = "running";
          }}
        >
          {doubled.map((review, idx) => (
            <ReviewCard key={idx} {...review} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes reviewScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-50%)); }
        }
      `}</style>
    </section>
  );
}
