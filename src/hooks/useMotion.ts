import type { Variants } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const useMotion = () => {
  const reduced = useReducedMotion();

  const fadeUp: Variants = {
    hidden: reduced ? {} : { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const fadeIn: Variants = {
    hidden: reduced ? {} : { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
  };

  const stagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };

  const scaleIn: Variants = {
    hidden: reduced ? {} : { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return { fadeUp, fadeIn, stagger, scaleIn, reduced };
};
