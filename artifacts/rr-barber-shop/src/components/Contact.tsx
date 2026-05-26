import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-card relative border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2 tracking-wide">
              RR BARBER SHOP
            </h2>
            <p className="text-muted-foreground mb-8">Excelência em cada detalhe.</p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-foreground font-serif text-xl mb-1">Endereço</h4>
                  <p className="text-muted-foreground">
                    Shopping Luiza Motta, Loja 83, 1º andar<br />
                    Catolé, Campina Grande – PB
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-foreground font-serif text-xl mb-1">Telefone</h4>
                  <p className="text-muted-foreground">(83) 99885-4106</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-foreground font-serif text-xl mb-1">Horário de Funcionamento</h4>
                  <p className="text-muted-foreground">
                    Segunda a Sexta: 10h às 19h<br />
                    Sábado: 09h às 18h
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/5583998854106"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-8 py-4 bg-primary text-background font-medium rounded text-lg hover:bg-white transition-all shadow-[0_0_15px_rgba(183,183,183,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
            >
              Agendar pelo WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[400px] lg:h-auto min-h-[400px] rounded-lg overflow-hidden border border-border shadow-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.7!2d-35.8818!3d-7.2307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zSE9URUw!5e0!3m2!1spt-BR!2sbr!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Google Maps Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
