import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const infoItems = [
  {
    Icon: MapPin,
    label: "Endereço",
    content: (
      <>
        Shopping Luiza Motta, Loja 83, 1º andar
        <br />
        <span className="text-muted-foreground/60">
          Catolé · Campina Grande – PB
        </span>
      </>
    ),
  },
  {
    Icon: Phone,
    label: "Telefone",
    content: <>(83) 99885-4106</>,
  },
  {
    Icon: Clock,
    label: "Horário de Funcionamento",
    content: (
      <>
        <span className="text-muted-foreground/70">Seg – Sex:</span> 10h às 19h
        <br />
        <span className="text-muted-foreground/70">Sábado:</span> 09h às 18h
      </>
    ),
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-card relative border-t border-border"
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-sans tracking-[0.35em] text-primary/60 uppercase mb-4"
          >
            Onde nos encontrar
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4"
          >
            Venha nos visitar
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary tracking-wide mb-1">
                RR BARBER SHOP
              </h3>
              <p className="text-muted-foreground/50 font-sans text-xs tracking-widest uppercase">
                Excelência em cada detalhe
              </p>
            </div>

            <div className="space-y-6 mb-10">
              {infoItems.map(({ Icon, label, content }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-9 h-9 border border-border flex items-center justify-center mt-0.5">
                    <Icon size={15} strokeWidth={1.5} className="text-primary/60" />
                  </div>
                  <div>
                    <h4 className="font-sans text-[0.6rem] font-semibold tracking-[0.22em] uppercase text-muted-foreground/45 mb-1.5">
                      {label}
                    </h4>
                    <p className="text-foreground/75 font-sans text-sm leading-relaxed">
                      {content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/5583998854106"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="btn-whatsapp-contact"
              className="inline-flex items-center justify-center gap-3 w-full py-4 bg-primary text-[#090909] font-sans font-semibold text-xs tracking-[0.18em] uppercase transition-all duration-300 hover:bg-white hover:shadow-[0_0_36px_rgba(255,255,255,0.18)] active:scale-[0.98]"
            >
              <SiWhatsapp size={17} />
              Agendar pelo WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="h-[300px] sm:h-[360px] lg:h-[460px] overflow-hidden border border-border"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.7!2d-35.8818!3d-7.2307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zSE9URUw!5e0!3m2!1spt-BR!2sbr!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(0.88)" }}
              allowFullScreen
              loading="lazy"
              title="Localização RR Barber Shop"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
