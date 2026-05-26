import React, { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

import img1  from "@assets/IMG_20260526_115246_1779809039277.jpg";
import img2  from "@assets/IMG_20260526_115312_1779809039252.jpg";
import img3  from "@assets/IMG_20260526_115330_1779809039227.jpg";
import img4  from "@assets/IMG_20260526_115345_1779809039202.jpg";
import img5  from "@assets/IMG_20260526_115403_1779809039182.jpg";
import img6  from "@assets/IMG_20260526_115416_1779809039145.jpg";
import img7  from "@assets/IMG_20260526_115429_1779809039127.jpg";
import img8  from "@assets/IMG_20260526_115501_1779809039107.jpg";
import img9  from "@assets/IMG_20260526_115514_1779809039164.jpg";
import img10 from "@assets/IMG_20260526_115527_1779809039091.jpg";
import img11 from "@assets/IMG_20260526_115540_1779809039072.jpg";
import img12 from "@assets/IMG_20260526_115552_1779809039053.jpg";
import img13 from "@assets/IMG_20260526_115604_1779809039020.jpg";
import img14 from "@assets/IMG_20260526_133638_1779813480026.jpg";
import img15 from "@assets/IMG_20260526_133555_1779813489435.jpg";

const images = [
  img1, img2, img3, img4, img5,
  img6, img7, img8, img9, img10,
  img11, img12, img13, img14, img15,
];

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + images.length) % images.length : null
    );
  }, []);

  const goNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % images.length : null
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft")  goPrev();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "Escape")     closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, goPrev, goNext]);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIndex]);

  return (
    <section
      id="gallery"
      className="py-20 md:py-24 bg-background relative border-t border-border"
    >
      <div className="container mx-auto px-4 md:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-sans tracking-[0.35em] text-primary/60 uppercase mb-4"
          >
            Trabalhos realizados
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4"
          >
            Nossa Galeria
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground/60 font-sans text-sm mb-6"
          >
            Clique em qualquer foto para ampliar
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="w-16 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto"
          />
        </div>

        {/*
          Masonry via CSS columns.
          Desktop: 3 columns — 15 images ÷ 3 = 5 per column, zero orphans.
          Mobile : 2 columns — 3 cols em 390px resultaria em ~120px por foto,
                   pequeno demais para um site premium. Decisão técnica do dev.
        */}
        <div
          ref={ref}
          className="columns-2 sm:columns-3 gap-2"
          style={{ columnGap: "8px" }}
        >
          {images.map((src, idx) => (
            <motion.button
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: "easeOut" }}
              onClick={() => setLightboxIndex(idx)}
              data-testid={`gallery-thumb-${idx}`}
              aria-label={`Abrir foto ${idx + 1} em tela cheia`}
              className="group relative block w-full overflow-hidden rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
              style={{ marginBottom: "8px", breakInside: "avoid" }}
            >
              <img
                src={src}
                alt={`RR Barber Shop — foto ${idx + 1}`}
                className="w-full h-auto object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                loading="lazy"
                decoding="async"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/52 transition-colors duration-350 rounded-lg flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                  <div className="p-3 border border-white/30 rounded-full backdrop-blur-sm bg-white/10">
                    <ZoomIn size={20} className="text-white drop-shadow" />
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[300] flex items-center justify-center"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Visualizador de imagem"
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/97 backdrop-blur-sm" />

            {/* Counter */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
              <span className="text-white/40 text-xs font-sans tracking-[0.25em] tabular-nums">
                {lightboxIndex + 1} &nbsp;/&nbsp; {images.length}
              </span>
            </div>

            {/* Close */}
            <button
              data-testid="lightbox-close"
              onClick={closeLightbox}
              aria-label="Fechar"
              className="absolute top-4 right-4 z-10 p-2.5 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
            >
              <X size={24} />
            </button>

            {/* Prev */}
            <button
              data-testid="lightbox-prev"
              onClick={goPrev}
              aria-label="Foto anterior"
              className="absolute left-2 md:left-5 top-1/2 -translate-y-1/2 z-10 p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
            >
              <ChevronLeft size={28} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative z-10 max-w-[88vw] max-h-[88vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightboxIndex]}
                alt={`RR Barber Shop — foto ${lightboxIndex + 1}`}
                className="max-w-full max-h-[88vh] object-contain rounded-lg shadow-2xl"
                draggable={false}
              />
            </motion.div>

            {/* Next */}
            <button
              data-testid="lightbox-next"
              onClick={goNext}
              aria-label="Próxima foto"
              className="absolute right-2 md:right-5 top-1/2 -translate-y-1/2 z-10 p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
