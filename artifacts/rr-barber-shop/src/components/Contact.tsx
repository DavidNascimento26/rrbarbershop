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
        <span className="text-muted-foreground/70">Catolé · Campina Grande – PB</span>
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
        <span className="text-muted-foreground/80">Seg – Sex:</span> 10h às 19h
        <br />
        <span className="text-muted-foreground/80">Sábado:</span> 09h às 18h
      </>
    ),
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-card relative border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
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
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <div className="mb-10">
              <h3 className="font-serif text-3xl font-bold text-primary tracking-wide mb-1">
                RR BARBER SHOP
              </h3>
              <p className="text-muted-foreground/60 font-sans text-sm">
                Excelência em cada detalhe.
              </p>
            </div>

            <div className="space-y-7 mb-10">
              {infoItems.map(({ Icon, label, content }) => (
                <div key={label} className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-border flex items-center justify-center mt-0.5">
                    <Icon size={16} strokeWidth={1.5} className="text-primary/70" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground/50 mb-1.5">
                      {label}
                    </h4>
                    <p className="text-foreground/80 font-sans text-sm leading-relaxed">{content}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/5583998854106"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="btn-whatsapp-contact"
              className="group inline-flex items-center justify-center gap-3 w-full py-4 bg-primary text-[#090909] font-sans font-semibold text-sm tracking-[0.15em] uppercase transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] active:scale-[0.98]"
            >
              <SiWhatsapp size={18} />
              Agendar pelo WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="h-[340px] lg:h-[480px] overflow-hidden border border-border"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.7!2d-35.8818!3d-7.2307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zSE9URUw!5e0!3m2!1spt-BR!2sbr!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(0.9)" }}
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
