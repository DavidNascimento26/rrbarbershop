import React, { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useInView, type Variants } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

import img1 from "@assets/IMG_20260526_115246_1779809039277.jpg";
import img2 from "@assets/IMG_20260526_115312_1779809039252.jpg";
import img3 from "@assets/IMG_20260526_115330_1779809039227.jpg";
import img4 from "@assets/IMG_20260526_115345_1779809039202.jpg";
import img5 from "@assets/IMG_20260526_115403_1779809039182.jpg";
import img6 from "@assets/IMG_20260526_115416_1779809039145.jpg";
import img7 from "@assets/IMG_20260526_115429_1779809039127.jpg";
import img8 from "@assets/IMG_20260526_115501_1779809039107.jpg";
import img9 from "@assets/IMG_20260526_115514_1779809039164.jpg";
import img10 from "@assets/IMG_20260526_115527_1779809039091.jpg";
import img11 from "@assets/IMG_20260526_115540_1779809039072.jpg";
import img12 from "@assets/IMG_20260526_115552_1779809039053.jpg";
import img13 from "@assets/IMG_20260526_115604_1779809039020.jpg";

const images = [
  img1, img2, img3, img4, img5, img6, img7,
  img8, img9, img10, img11, img12, img13,
];

export function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : null));
  }, []);

  const goNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % images.length : null));
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, goPrev, goNext]);

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <section id="gallery" className="py-24 md:py-28 bg-background relative border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4"
          >
            Nossa Galeria
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-muted-foreground font-sans mb-6"
          >
            Clique em qualquer foto para visualizar em tela cheia
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            className="w-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"
          />
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-1.5 md:gap-2"
        >
          {images.map((src, idx) => (
            <motion.button
              key={idx}
              variants={itemVariants}
              onClick={() => openLightbox(idx)}
              data-testid={`gallery-thumb-${idx}`}
              className="group relative aspect-square overflow-hidden rounded-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              aria-label={`Abrir foto ${idx + 1} em tela cheia`}
            >
              <img
                src={src}
                alt={`RR Barber Shop — foto ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                <ZoomIn
                  size={22}
                  className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 drop-shadow-lg"
                />
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-primary/30 rounded-sm transition-all duration-300" />
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] flex items-center justify-center"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Visualizador de imagem"
          >
            <div className="absolute inset-0 bg-black/96 backdrop-blur-sm" />

            <button
              data-testid="lightbox-close"
              onClick={closeLightbox}
              className="absolute top-5 right-5 z-10 p-2 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/10"
              aria-label="Fechar"
            >
              <X size={28} />
            </button>

            <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10">
              <span className="text-white/50 text-sm font-sans tracking-widest tabular-nums">
                {lightboxIndex + 1} / {images.length}
              </span>
            </div>

            <button
              data-testid="lightbox-prev"
              onClick={goPrev}
              className="absolute left-3 md:left-6 z-10 p-3 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/10"
              aria-label="Foto anterior"
            >
              <ChevronLeft size={32} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative z-10 max-w-[90vw] max-h-[85vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightboxIndex]}
                alt={`RR Barber Shop — foto ${lightboxIndex + 1}`}
                className="max-w-full max-h-[85vh] object-contain rounded shadow-2xl"
                draggable={false}
              />
            </motion.div>

            <button
              data-testid="lightbox-next"
              onClick={goNext}
              className="absolute right-3 md:right-6 z-10 p-3 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/10"
              aria-label="Próxima foto"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
