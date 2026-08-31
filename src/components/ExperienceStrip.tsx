import { motion } from 'framer-motion';
import { Mountain, UtensilsCrossed, Sparkles, HeartHandshake } from 'lucide-react';
import { useMotion } from '@/hooks/useMotion';

const experiences = [
  {
    icon: Mountain,
    title: 'Rooftop Views',
    copy: 'Watch Bhubaneswar change as the evening unfolds.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Crafted Flavours',
    copy: 'Comfort food, chef specials and bold flavours.',
  },
  {
    icon: Sparkles,
    title: 'Electric Evenings',
    copy: 'A setting made for conversations, celebrations and nights out.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm Hospitality',
    copy: 'Attentive service that keeps the experience effortless.',
  },
];

export default function ExperienceStrip() {
  const { fadeUp, stagger } = useMotion();

  return (
    <section className="border-y border-white/5 bg-near-charcoal py-20 md:py-28">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
        className="container-editorial grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10"
      >
        {experiences.map((e, i) => (
          <motion.div key={e.title} variants={fadeUp} className="group">
            <div className="flex items-center gap-3">
              <e.icon
                className="h-6 w-6 text-gold transition-transform duration-500 group-hover:-translate-y-1"
                strokeWidth={1.25}
              />
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-cream/35">
                0{i + 1}
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-medium text-cream">{e.title}</h3>
            <p className="mt-3 max-w-[220px] font-sans text-sm leading-relaxed text-cream/55">
              {e.copy}
            </p>
            <div className="mt-6 h-px w-0 bg-gold/40 transition-all duration-500 group-hover:w-12" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
