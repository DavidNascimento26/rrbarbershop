import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import aboutImg from "@assets/IMG_20260526_115403_1779809039182.jpg";

function Counter({ end, label, suffix = "" }: { end: number; label: string; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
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
    }
  }, [inView, end]);

  return (
    <div ref={ref} className="flex flex-col">
      <span className="text-4xl font-serif font-bold text-primary mb-1">
        {count}{suffix}
      </span>
      <span className="text-sm font-sans text-muted-foreground uppercase tracking-wider">{label}</span>
    </div>
  );
}

export function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="about" className="py-24 md:py-32 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                Sobre a RR Barber Shop
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-primary to-transparent mb-8" />
              <p className="text-lg text-muted-foreground font-sans leading-relaxed">
                Na RR Barber Shop unimos tradição, qualidade e estilo para oferecer mais que um simples corte. Nosso objetivo é proporcionar uma experiência diferenciada, confortável e moderna para cada cliente.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-border">
              <Counter end={500} suffix="+" label="Clientes" />
              <Counter end={5} suffix="" label="Anos de Experiência" />
              <Counter end={100} suffix="%" label="Satisfação" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
              <img
                src={aboutImg}
                alt="Interior da RR Barber Shop"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-primary/30 rounded-lg -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 border border-primary/20 rounded-lg -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
