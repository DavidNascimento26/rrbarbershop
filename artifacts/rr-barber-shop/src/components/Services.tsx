import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Scissors, Sparkles, Flame, Baby, Wind } from "lucide-react";

const services = [
  {
    icon: <Scissors size={32} />,
    title: "Corte Masculino",
    description: "Corte clássico ou moderno com acabamento impecável.",
  },
  {
    icon: <Wind size={32} />,
    title: "Barba",
    description: "Modelagem, aparação e hidratação profissional.",
  },
  {
    icon: <Flame size={32} />,
    title: "Corte + Barba",
    description: "Combinação completa com desconto especial.",
  },
  {
    icon: <Baby size={32} />,
    title: "Espaço Kids",
    description: "Ambiente lúdico e especializado para crianças.",
  },
  {
    icon: <Sparkles size={32} />,
    title: "Acabamentos",
    description: "Finalização premium com produtos de alta qualidade.",
  },
];

export function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-background relative border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Nossos Serviços
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" 
          />
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-[#1A1A1A] rounded-lg p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(183,183,183,0.15)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col items-start gap-4">
                <div className="p-3 bg-background/50 border border-border rounded-md text-primary group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground mt-2">{service.title}</h3>
                <p className="text-muted-foreground font-sans leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
