import { useState } from 'react';
import { motion } from 'framer-motion';
import { galleryImages } from '@/data/gallery';
import { useMotion } from '@/hooks/useMotion';
import Lightbox from './Lightbox';

const spanClass: Record<string, string> = {
  tall: 'row-span-2',
  wide: 'col-span-2',
  normal: '',
};

export default function Gallery() {
  const { fadeUp, stagger } = useMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const navigate = (dir: 1 | -1) => {
    setLightboxIndex((prev) => {
      if (prev === null) return prev;
      const next = (prev + dir + galleryImages.length) % galleryImages.length;
      return next;
    });
  };

  return (
    <section className="bg-near-black py-24 md:py-32">
      <div className="container-editorial">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="max-w-2xl"
        >
          <motion.p variants={fadeUp} className="eyebrow">
            Moments at SKY HI
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="display-heading mt-5 text-4xl text-cream sm:text-5xl md:text-6xl text-balance"
          >
            An evening, <span className="italic text-gold">framed.</span>
          </motion.h2>
        </motion.div>

        {/* Masonry grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4"
        >
          {galleryImages.map((img, i) => (
            <motion.button
              key={img.id}
              variants={fadeUp}
              onClick={() => setLightboxIndex(i)}
              className={`group relative overflow-hidden rounded-sm ${spanClass[img.span]}`}
              aria-label={`Open ${img.title}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.1s] ease-luxe group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-near-black/0 transition-colors duration-500 group-hover:bg-near-black/45" />
              <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 transition-all duration-500 group-hover:opacity-100">
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold">
                  0{i + 1}
                </p>
                <p className="mt-1 font-display text-lg text-cream">{img.title}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <Lightbox
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={navigate}
      />
    </section>
  );
}
