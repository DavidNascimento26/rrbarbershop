import React from "react";
import { SiInstagram, SiWhatsapp, SiFacebook } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-[#090909] relative pt-16 pb-8 border-t border-white/[0.06]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center">

        <div className="mb-6 flex flex-col items-center">
          <span className="font-serif text-5xl font-bold tracking-[0.15em] text-primary leading-none">
            RR
          </span>

          <span className="font-sans text-[0.6rem] tracking-[0.35em] text-muted-foreground/70 mt-2 uppercase">
            Barber Shop
          </span>
        </div>

        <p className="text-muted-foreground/60 font-sans text-sm italic mb-8 max-w-xs">
          Tradição, estilo e excelência em cada detalhe.
        </p>

        <div className="flex gap-7 mb-10">

          <a
            href="https://www.instagram.com/rrbarbershopcg2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-muted-foreground/50 hover:text-primary transition-all duration-300 hover:scale-110"
          >
            <SiInstagram size={20} />
          </a>

          <a
            href="https://wa.me/5583998854106"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-muted-foreground/50 hover:text-primary transition-all duration-300 hover:scale-110"
          >
            <SiWhatsapp size={20} />
          </a>

          <a
            href="#"
            aria-label="Facebook"
            className="text-muted-foreground/50 hover:text-primary transition-all duration-300 hover:scale-110"
          >
            <SiFacebook size={20} />
          </a>

        </div>

        <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

        <p className="text-xs text-muted-foreground/40 font-sans mb-2 tracking-wide">
          RR Barber Shop © 2026 — Todos os direitos reservados.
        </p>

        <p className="text-xs text-muted-foreground/25 font-sans tracking-wide">
          Desenvolvido por{" "}
          <span className="text-muted-foreground/40 hover:text-primary/60 transition-colors cursor-default">
            koda lab
          </span>
        </p>

      </div>
    </footer>
  );
}