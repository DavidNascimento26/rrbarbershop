import React, { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Scissors, Sparkles, Flame, Baby, Wind } from "lucide-react";

const services = [
  {
    Icon: Scissors,
    title: "Corte Masculino",
    description: "Corte clássico ou moderno com acabamento impecável e técnica apurada.",
    detail: "A partir de R$ 40",
  },
  {
    Icon: Wind,
    title: "Barba",
    description: "Modelagem, aparação e hidratação profissional com navalha e toalha quente.",
    detail: "A partir de R$ 30",
  },
  {
    Icon: Flame,
    title: "Corte + Barba",
    description: "Experiência completa com corte preciso e barba impecável — o combo mais pedido.",
    detail: "A partir de R$ 65",
  },
  {
    Icon: Baby,
    title: "Espaço Kids",
    description: "Ambiente lúdico e especializado para os pequenos ficarem quietinhos no corte.",
    detail: "A partir de R$ 35",
  },
  {
    Icon: Sparkles,
    title: "Acabamentos",
    description: "Finalização e acabamento premium no pescoço, sobrancelha e detalhes finos.",
    detail: "A partir de R$ 20",
  },
];

export function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="services" className="pt-10 pb-20 md:pt-10 md:pb-28 bg-card relative border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-sans tracking-[0.35em] text-primary/60 uppercase mb-4"
          >
            O que oferecemos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Nossos Serviços
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto"
          />
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {services.map(({ Icon, title, description, detail }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              data-testid={`service-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
              className="group relative bg-background rounded-none border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] overflow-hidden p-8"
            >
              <div className="absolute top-0 left-0 w-0 h-px bg-gradient-to-r from-primary/80 to-transparent group-hover:w-full transition-all duration-500" />
              <div className="absolute bottom-0 right-0 w-0 h-px bg-gradient-to-l from-primary/40 to-transparent group-hover:w-1/2 transition-all duration-700 delay-100" />

              <div className="mb-6">
                <div className="inline-flex p-2.5 border border-border group-hover:border-primary/30 transition-colors duration-300">
                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    className="text-muted-foreground group-hover:text-primary transition-colors duration-300"
                  />
                </div>
              </div>

              <h3 className="text-xl font-serif font-bold text-foreground mb-3 group-hover:text-white transition-colors duration-300">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-5">
                {description}
              </p>
              <span className="text-xs font-sans font-medium tracking-widest text-primary/50 group-hover:text-primary/80 transition-colors duration-300 uppercase">
                {detail}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
