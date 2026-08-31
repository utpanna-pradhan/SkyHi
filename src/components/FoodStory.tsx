import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface FoodStoryProps {
  onReserve: () => void;
}

export default function FoodStory({ onReserve }: FoodStoryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);

  return (
    <section ref={ref} className="relative h-[80vh] min-h-[480px] w-full overflow-hidden">
      <motion.img
        style={reduced ? undefined : { y }}
        src="https://images.pexels.com/photos/28948528/pexels-photo-28948528.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="People dining under neon lights at night"
        className="absolute inset-0 h-[124%] w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-near-black/65" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />

      <motion.div
        style={reduced ? undefined : { y: textY }}
        className="container-editorial relative flex h-full flex-col items-center justify-center text-center"
      >
        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="display-heading text-4xl text-cream sm:text-5xl md:text-7xl text-balance"
        >
          Good food.
          <br />
          Good people.
          <br />
          <span className="italic text-gold">Good nights.</span>
        </motion.h2>

        <motion.button
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          onClick={onReserve}
          className="btn-ghost mt-10 group"
        >
          Make a Reservation
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.button>
      </motion.div>
    </section>
  );
}
