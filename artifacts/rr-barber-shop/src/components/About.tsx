import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import aboutImg from "@assets/IMG_20260526_115403_1779809039182.jpg";

function Counter({
  end,
  label,
  suffix = "",
}: {
  end: number;
  label: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div ref={ref} className="flex flex-col">
      <span className="text-3xl md:text-4xl font-serif font-bold text-primary mb-1">
        {count}
        {suffix}
      </span>
      <span className="text-xs font-sans text-muted-foreground/70 uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    /*
      Padding reduzido na parte inferior para eliminar o espaço excessivo
      entre a foto do barbeiro e a seção de Serviços.
      pt-20/md:pt-28 mantém respiro acima; pb-10 limita o gap abaixo.
    */
    <section
      id="about"
      className="pt-20 pb-10 md:pt-28 md:pb-10 bg-card relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div
          ref={sectionRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center"
        >
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="flex flex-col gap-8 order-2 lg:order-1"
          >
            <div>
              <p className="text-xs font-sans tracking-[0.35em] text-primary/60 uppercase mb-4">
                Quem somos
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-5 leading-tight">
                Sobre a RR Barber Shop
              </h2>
              <div className="w-14 h-px bg-gradient-to-r from-primary/70 to-transparent mb-6" />
              <p className="text-base md:text-lg text-muted-foreground font-sans leading-relaxed">
                Na RR Barber Shop unimos tradição, qualidade e estilo para
                oferecer mais que um simples corte. Nosso objetivo é proporcionar
                uma experiência diferenciada, confortável e moderna para cada
                cliente.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border/60">
              <Counter end={500} suffix="+" label="Clientes" />
              <Counter end={5}   suffix="+" label="Anos de experiência" />
              <Counter end={100} suffix="%" label="Satisfação" />
            </div>
          </motion.div>

          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.18 }}
            className="relative order-1 lg:order-2"
          >
            <div className="aspect-[4/5] relative rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-primary/8 mix-blend-overlay z-10" />
              <img
                src={aboutImg}
                alt="Barbeiro da RR Barber Shop em atendimento"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative corner frames */}
            <div className="hidden md:block absolute -bottom-5 -left-5 w-28 h-28 border border-primary/25 rounded-lg -z-10" />
            <div className="hidden md:block absolute -top-5  -right-5 w-20 h-20 border border-primary/15 rounded-lg -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
