import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { menuItems } from '@/data/menu';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MenuModalProps {
  open: boolean;
  onClose: () => void;
}

const sectionOrder = [
  'Starters',
  'Main Course',
  'Pizza',
  'Pasta',
  'Drinks',
] as const;

export default function MenuModal({ open, onClose }: MenuModalProps) {
  const reduced = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>('Starters');

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[80] flex items-stretch justify-center bg-near-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-3xl flex-col bg-near-charcoal shadow-2xl sm:h-auto sm:max-h-[88vh] sm:rounded-sm"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-near-charcoal/95 px-6 py-5 backdrop-blur-md sm:px-8">
              <div>
                <p className="eyebrow">The Full Menu</p>
                <h3 className="mt-1 font-display text-2xl font-medium text-cream">SKY HI Kitchen</h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Section tabs */}
            <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-white/10 px-6 py-4 sm:px-8">
              {sectionOrder.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setActiveSection(s);
                    document.getElementById(`msection-${s}`)?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 font-sans text-[11px] uppercase tracking-[0.15em] transition-colors ${
                    activeSection === s
                      ? 'bg-gold text-near-black'
                      : 'text-cream/60 hover:text-cream'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Scrollable body */}
            <div className="no-scrollbar overflow-y-auto px-6 py-6 sm:px-8">
              {sectionOrder.map((section) => {
                const sectionItems = menuItems.filter((i) => i.categories.includes(section));
                if (sectionItems.length === 0) return null;
                return (
                  <div key={section} id={`msection-${section}`} className="mb-10 scroll-mt-32 last:mb-0">
                    <h4 className="font-display text-xl font-medium text-gold">{section}</h4>
                    <div className="mt-4 divide-y divide-white/8 border-t border-white/8">
                      {sectionItems.map((item) => (
                        <div key={item.id} className="flex items-start justify-between gap-4 py-4">
                          <div>
                            <p className="font-display text-lg font-medium text-cream">{item.name}</p>
                            <p className="mt-1 font-sans text-sm text-cream/50">{item.description}</p>
                          </div>
                          <p className="whitespace-nowrap font-display text-base font-semibold text-gold">
                            ₹{item.price}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
