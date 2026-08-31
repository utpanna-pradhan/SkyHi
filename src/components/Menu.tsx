import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { menuFilters, filterItems, type MenuFilter } from '@/data/menu';
import { useMotion } from '@/hooks/useMotion';
import MenuCard from './MenuCard';

interface MenuProps {
  onOpenFullMenu: () => void;
}

export default function Menu({ onOpenFullMenu }: MenuProps) {
  const [active, setActive] = useState<MenuFilter>('All');
  const { stagger, reduced } = useMotion();
  const items = filterItems(active);

  return (
    <section id="menu" className="relative bg-near-black py-24 md:py-32">
      {/* subtle grain */}
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />

      <div className="container-editorial relative">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="eyebrow">From Our Kitchen</p>
          <h2 className="display-heading mt-5 text-4xl text-cream sm:text-5xl md:text-6xl text-balance">
            Made to be <span className="italic text-gold">remembered.</span>
          </h2>
        </div>

        {/* Filters */}
        <div className="no-scrollbar mt-10 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {menuFilters.map((f) => {
              const isActive = active === f;
              return (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  className={`relative whitespace-nowrap rounded-full border px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] transition-all duration-500 ease-luxe ${
                    isActive
                      ? 'border-gold bg-gold text-near-black'
                      : 'border-white/15 text-cream/70 hover:border-gold/50 hover:text-cream'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <motion.div
          layout
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Full menu CTA */}
        <div className="mt-20 flex flex-col items-center text-center">
          <p className="font-display text-3xl font-medium text-cream md:text-4xl">Hungry already?</p>
          <p className="mt-3 max-w-sm font-sans text-sm text-cream/55">
            Explore the complete SKY HI menu.
          </p>
          <button onClick={onOpenFullMenu} className="btn-gold mt-7 group">
            <BookOpen className="h-4 w-4" strokeWidth={2} />
            View Full Menu
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
