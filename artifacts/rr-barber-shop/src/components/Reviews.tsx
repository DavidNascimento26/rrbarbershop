import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { text: "Excelente atendimento, ambiente muito confortável e profissionais qualificados.", author: "Carlos M." },
  { text: "Experiência diferenciada e cortes modernos. Melhor barbearia que já fui!", author: "Rafael S." },
  { text: "Melhor barbearia da região, sem dúvida. Recomendo para todos!", author: "Marcos P." },
  { text: "Atendimento de primeira classe. Saí me sentindo outro homem.", author: "Bruno T." },
  { text: "Espaço impecável, profissionais atenciosos e resultado perfeito.", author: "João V." },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-background relative overflow-hidden border-t border-border">
      <div className="container mx-auto px-4 md:px-6 mb-16">
        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            O Que Nossos Clientes Dizem
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" 
          />
        </div>
      </div>

      <div className="relative w-full overflow-hidden flex pb-8">
        {/* Left and right fade masks */}
        <div className="absolute top-0 bottom-0 left-0 w-24 md:w-64 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 md:w-64 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-scroll hover:pause-animation">
          {/* Double the array to create seamless loop */}
          {[...reviews, ...reviews].map((review, idx) => (
            <div
              key={idx}
              className="w-[300px] md:w-[400px] flex-shrink-0 mx-4"
            >
              <div className="h-full bg-card/80 backdrop-blur-md border border-border/50 rounded-xl p-8 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.5)] flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-4 text-primary">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-muted-foreground font-sans italic leading-relaxed">"{review.text}"</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/50">
                  <span className="font-serif font-bold text-foreground">{review.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50%)); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .pause-animation {
          animation-play-state: paused;
        }
      `}} />
    </section>
  );
}
