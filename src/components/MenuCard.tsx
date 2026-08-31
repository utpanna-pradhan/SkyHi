import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { MenuItem } from '@/data/menu';
import { useMotion } from '@/hooks/useMotion';

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export default function MenuCard({ item, index }: MenuCardProps) {
  const { fadeUp, reduced } = useMotion();

  return (
    <motion.article
      layout
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit={reduced ? undefined : { opacity: 0, y: 16 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: Math.min(index * 0.05, 0.3) }}
      className="group relative flex flex-col overflow-hidden rounded-sm border border-white/8 bg-near-charcoal/40 transition-all duration-500 ease-luxe hover:-translate-y-1.5 hover:border-gold/30"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.1s] ease-luxe group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-near-charcoal via-near-charcoal/10 to-transparent" />

        {item.tag && (
          <span className="absolute left-3 top-3 rounded-full border border-gold/40 bg-near-black/60 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
            {item.tag}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-medium leading-tight text-cream">{item.name}</h3>
          <p className="whitespace-nowrap font-display text-lg font-semibold text-gold transition-colors duration-500 group-hover:text-gold-light">
            ₹{item.price}
          </p>
        </div>
        <p className="mt-2 font-sans text-sm leading-relaxed text-cream/55">{item.description}</p>

        <div className="mt-5 flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-cream/40">
          <span>{item.categories.join(' · ')}</span>
          <ArrowUpRight
            className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
            strokeWidth={2}
          />
        </div>
      </div>
    </motion.article>
  );
}
