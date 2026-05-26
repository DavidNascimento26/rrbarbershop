import React from "react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="home"
      className="relative h-[100dvh] min-h-[640px] w-full flex items-center justify-center overflow-hidden bg-background"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(183,183,183,0.07),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_110%,rgba(183,183,183,0.04),transparent)]" />

      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "180px",
        }}
      />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-serif font-bold text-foreground/[0.025] leading-none"
          style={{ fontSize: "clamp(12rem, 35vw, 32rem)", letterSpacing: "-0.02em" }}
        >
          RR
        </span>
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="w-12 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mb-10"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xs font-sans font-medium tracking-[0.35em] text-primary/70 uppercase mb-8"
        >
          Campina Grande · Paraíba
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-serif font-bold text-foreground leading-[1.08] mb-6 max-w-4xl mx-auto"
          style={{ fontSize: "clamp(2.6rem, 7vw, 5.5rem)" }}
        >
          Mais que um corte,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary via-white/90 to-primary/60">
            uma experiência.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="text-base md:text-lg text-muted-foreground font-sans font-light max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Barba, cabelo e estilo com atendimento premium.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
        >
          <a
            href="https://wa.me/5583998854106"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="btn-agendar-hero"
            className="px-9 py-4 bg-primary text-[#090909] font-sans font-semibold text-sm tracking-widest uppercase rounded-none transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] active:scale-[0.98]"
          >
            Agendar horário
          </a>
          <a
            href="#services"
            data-testid="btn-servicos-hero"
            className="px-9 py-4 bg-transparent border border-white/15 text-foreground/80 font-sans font-medium text-sm tracking-widest uppercase rounded-none transition-all duration-300 hover:border-primary/50 hover:text-primary active:scale-[0.98]"
          >
            Conhecer serviços
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.2 }}
        className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[0.6rem] tracking-[0.4em] text-muted-foreground/40 uppercase font-sans">
          Rolar
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-primary/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
