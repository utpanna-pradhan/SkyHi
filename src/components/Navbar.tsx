import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu as MenuIcon, X, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface NavbarProps {
  onReserve: () => void;
}

const links = [
  { label: 'Experience', href: '#experience' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
];

export default function Navbar({ onReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={reduced ? false : { y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe ${
          scrolled
            ? 'border-b border-white/10 bg-near-black/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent backdrop-blur-sm'
        }`}
      >
        <nav className="container-editorial flex h-16 items-center justify-between md:h-20">
          {/* Brand */}
          <button
            onClick={() => handleNav('#top')}
            className="group flex flex-col items-start leading-none"
            aria-label="SKY HI home"
          >
            <span className="font-display text-xl font-semibold tracking-tight text-cream md:text-2xl">
              SKY HI
            </span>
            <span
              className={`mt-0.5 font-sans text-[8px] uppercase tracking-[0.4em] transition-colors duration-500 ${
                scrolled ? 'text-gold' : 'text-cream/50'
              }`}
            >
              Elevated Dining
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => handleNav(l.href)}
                className="link-underline"
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button onClick={onReserve} className="btn-gold group">
              <span>Reserve a Table</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center text-cream md:hidden"
            aria-label="Open menu"
          >
            <MenuIcon className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </nav>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-near-black/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-display text-xl font-semibold text-cream">SKY HI</span>
              <button
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center text-cream"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
              }}
              className="flex h-[calc(100%-4rem)] flex-col px-5"
            >
              {links.map((l, i) => (
                <motion.button
                  key={l.label}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                  }}
                  onClick={() => handleNav(l.href)}
                  className="flex items-baseline justify-between border-b border-white/10 py-6 text-left"
                >
                  <span className="font-display text-4xl font-medium text-cream">{l.label}</span>
                  <span className="font-sans text-xs text-gold/70">0{i + 1}</span>
                </motion.button>
              ))}

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="mt-auto pb-10 pt-8"
              >
                <button
                  onClick={() => {
                    setOpen(false);
                    onReserve();
                  }}
                  className="btn-gold w-full"
                >
                  Reserve a Table
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
