import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '@/data/gallery';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface LightboxProps {
  index: number | null;
  onClose: () => void;
  onNavigate: (dir: 1 | -1) => void;
}

export default function Lightbox({ index, onClose, onNavigate }: LightboxProps) {
  const reduced = useReducedMotion();
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose, onNavigate]);

  const current = index !== null ? galleryImages[index] : null;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-near-black/95 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Close gallery"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>

          {/* Prev */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(-1);
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-cream transition-colors hover:border-gold hover:text-gold md:left-8"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={1.5} />
          </button>

          {/* Image */}
          <motion.div
            key={current.id}
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative mx-16 max-h-[82vh] max-w-4xl"
          >
            <img
              src={current.src.replace('w=900', 'w=1400')}
              alt={current.alt}
              className="max-h-[82vh] w-auto rounded-sm object-contain"
            />
            <div className="mt-4 text-center">
              <p className="font-display text-lg italic text-cream">{current.title}</p>
              <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.2em] text-cream/40">
                {(index ?? 0) + 1} / {galleryImages.length}
              </p>
            </div>
          </motion.div>

          {/* Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(1);
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-cream transition-colors hover:border-gold hover:text-gold md:right-8"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
