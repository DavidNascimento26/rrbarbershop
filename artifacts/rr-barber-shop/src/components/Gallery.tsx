import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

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

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13];

export function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (openIndex !== null) {
      setOpenIndex((openIndex - 1 + images.length) % images.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (openIndex !== null) {
      setOpenIndex((openIndex + 1) % images.length);
    }
  };

  return (
    <section id="gallery" className="py-24 md:py-32 bg-card relative border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Nossa Galeria
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" 
          />
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
        >
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="break-inside-avoid relative overflow-hidden rounded-lg cursor-pointer group"
              onClick={() => setOpenIndex(idx)}
            >
              <img
                src={src}
                alt={`Galeria ${idx + 1}`}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-primary font-serif italic text-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Ver imagem
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpenIndex(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
              onClick={() => setOpenIndex(null)}
            >
              <X size={32} />
            </button>
            
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white/50 hover:text-white rounded-full transition-colors backdrop-blur-md"
              onClick={handlePrev}
            >
              <ChevronLeft size={32} />
            </button>
            
            <motion.img
              key={openIndex}
              src={images[openIndex]}
              alt={`Vista ${openIndex + 1}`}
              className="max-w-full max-h-[90vh] object-contain rounded"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />
            
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white/50 hover:text-white rounded-full transition-colors backdrop-blur-md"
              onClick={handleNext}
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
