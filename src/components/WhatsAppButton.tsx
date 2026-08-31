import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/data/restaurant';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-[70] pb-[env(safe-area-inset-bottom)]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <a
            href={whatsappLink('Hi SKY HI, I would like to chat about a reservation.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with SKY HI on WhatsApp"
            className="relative flex items-center justify-center"
          >
            {/* Pulse ring */}
            {!reduced && (
              <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulseRing" />
            )}
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/30 transition-transform duration-500 hover:scale-105">
              <MessageCircle className="h-6 w-6 text-white" strokeWidth={2} fill="white" />
            </span>

            {/* Hover label */}
            <AnimatePresence>
              {hovered && (
                <motion.span
                  initial={reduced ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? undefined : { opacity: 0, x: 8 }}
                  transition={{ duration: 0.25 }}
                  className="absolute right-16 whitespace-nowrap rounded-full border border-white/15 bg-near-black/90 px-4 py-2 font-sans text-[11px] uppercase tracking-[0.15em] text-cream backdrop-blur-sm"
                >
                  Chat with SKY HI
                </motion.span>
              )}
            </AnimatePresence>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
