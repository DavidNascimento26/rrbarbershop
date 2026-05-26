import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Início", href: "#home" },
  { name: "Sobre", href: "#about" },
  { name: "Serviços", href: "#services" },
  { name: "Galeria", href: "#gallery" },
  { name: "Avaliações", href: "#reviews" },
  { name: "Contato", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#090909]/95 backdrop-blur-md border-b border-white/[0.06] py-3 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <a href="#home" className="flex flex-col items-start group" data-testid="nav-logo">
            <span className="font-serif text-xl font-bold tracking-[0.18em] text-primary transition-colors duration-300 group-hover:text-white leading-none">
              RR
            </span>
            <span className="font-sans text-[0.45rem] tracking-[0.3em] text-muted-foreground/60 group-hover:text-primary/60 transition-colors duration-300 uppercase mt-0.5">
              Barber Shop
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                data-testid={`nav-link-${link.name.toLowerCase()}`}
                className="relative text-xs font-sans font-medium tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a
              href="https://wa.me/5583998854106"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nav-agendar"
              className="px-5 py-2.5 text-[0.7rem] font-sans font-semibold tracking-[0.2em] uppercase text-[#090909] bg-primary hover:bg-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] active:scale-95"
            >
              Agendar
            </a>
          </nav>

          <button
            className="md:hidden text-foreground/70 hover:text-foreground transition-colors p-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            data-testid="nav-mobile-toggle"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-[#090909]/98 backdrop-blur-lg flex flex-col justify-center px-8"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  className="py-4 text-2xl font-serif font-bold text-foreground/80 hover:text-primary border-b border-white/[0.05] transition-colors duration-300"
                  onClick={handleNavClick}
                  data-testid={`nav-mobile-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="https://wa.me/5583998854106"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="mt-8 py-4 text-center text-sm font-sans font-semibold tracking-[0.2em] uppercase text-[#090909] bg-primary hover:bg-white transition-colors"
                onClick={handleNavClick}
                data-testid="nav-mobile-agendar"
              >
                Agendar pelo WhatsApp
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
