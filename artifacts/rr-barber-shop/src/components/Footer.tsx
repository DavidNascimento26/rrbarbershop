import React from "react";
import { SiInstagram, SiWhatsapp, SiFacebook } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-background relative pt-16 pb-8 border-t border-t-primary/20">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <div className="mb-8 flex flex-col items-center">
          <span className="font-serif text-4xl font-bold tracking-widest text-primary">RR</span>
          <span className="font-sans text-xs tracking-[0.3em] text-muted-foreground mt-1">BARBER SHOP</span>
        </div>
        
        <p className="text-muted-foreground font-sans italic mb-8">"Tradição, estilo e excelência."</p>
        
        <div className="flex gap-6 mb-12">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <SiInstagram size={24} />
          </a>
          <a href="https://wa.me/5583998854106" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <SiWhatsapp size={24} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <SiFacebook size={24} />
          </a>
        </div>
        
        <div className="w-full h-px bg-border mb-8" />
        
        <p className="text-sm text-muted-foreground/70">
          RR Barber Shop © 2026 — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
