import React from "react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="home"
      className="relative h-[100dvh] min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Radial glow top */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-5%,rgba(183,183,183,0.07),transparent)]" />
      {/* Radial glow bottom */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_110%,rgba(183,183,183,0.04),transparent)]" />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.022] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "180px",
        }}
      />

      {/* Giant ghost "RR" watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-serif font-bold text-foreground/[0.022] leading-none"
          style={{ fontSize: "clamp(10rem, 34vw, 30rem)", letterSpacing: "-0.02em" }}
        >
          RR
        </span>
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-5 sm:px-6 text-center flex flex-col items-center">
        {/* Top divider line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="w-10 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mb-8"
        />

        {/* Location tag */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[0.65rem] sm:text-xs font-sans font-medium tracking-[0.3em] text-primary/60 uppercase mb-7"
        >
          Campina Grande · Paraíba
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-serif font-bold text-foreground leading-[1.08] mb-5 max-w-3xl mx-auto"
          style={{ fontSize: "clamp(2.2rem, 6.5vw, 5rem)" }}
        >
          Mais que um corte,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary via-white/85 to-primary/55">
            uma experiência.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="text-sm sm:text-base md:text-lg text-muted-foreground font-sans font-light max-w-md mx-auto mb-10 leading-relaxed px-2"
        >
          Barba, cabelo e estilo com atendimento premium.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3 w-full max-w-sm sm:max-w-none sm:w-auto"
        >
          <a
            href="https://wa.me/5583998854106"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="btn-agendar-hero"
            className="px-8 py-4 bg-primary text-[#090909] font-sans font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] active:scale-[0.97] text-center"
          >
            Agendar horário
          </a>
          <a
            href="#services"
            data-testid="btn-servicos-hero"
            className="px-8 py-4 bg-transparent border border-white/12 text-foreground/75 font-sans font-medium text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:border-primary/40 hover:text-primary active:scale-[0.97] text-center"
          >
            Conhecer serviços
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5"
      >
        <span className="text-[0.55rem] tracking-[0.4em] text-muted-foreground/35 uppercase font-sans">
          Rolar
        </span>
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="w-px h-9 bg-gradient-to-b from-primary/35 to-transparent"
        />
      </motion.div>
    </section>
  );
}
