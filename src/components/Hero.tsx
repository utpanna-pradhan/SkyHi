import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { whatsappLink } from '@/data/restaurant';

interface HeroProps {
  onReserve: () => void;
}

export default function Hero({ onReserve }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* Background image with zoom + parallax */}
      <motion.div
        style={reduced ? undefined : { y, scale }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.img
          src="https://images.pexels.com/photos/14471525/pexels-photo-14471525.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Rooftop restaurant at night with city skyline view"
          className="h-full w-full object-cover"
          initial={reduced ? false : { scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          loading="eager"
          fetchPriority="high"
        />
      </motion.div>

      {/* Cinematic overlay */}
      <motion.div
        style={reduced ? undefined : { opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-near-black/70 via-near-black/40 to-near-black"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-near-black via-transparent to-near-black/30" />

      {/* Grain texture */}
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay" />

      {/* Floating decorative ring */}
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease, delay: 0.6 }}
        className="pointer-events-none absolute right-[8%] top-[22%] hidden h-40 w-40 rounded-full border border-gold/20 lg:block"
      />
      <motion.div
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute right-[10%] top-[24%] hidden h-32 w-32 rounded-full border border-dashed border-white/10 lg:block"
      />

      {/* Content */}
      <div className="container-editorial relative flex h-full flex-col justify-center">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.5 }}
          className="eyebrow"
        >
          Rooftop Dining · Bhubaneswar
        </motion.p>

        <h1 className="mt-5 font-display font-semibold leading-[0.92] tracking-tight text-cream">
          <motion.span
            initial={reduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.7 }}
            className="block text-[19vw] sm:text-[16vw] md:text-[13vw] lg:text-[11rem]"
          >
            SKY
          </motion.span>
          <motion.span
            initial={reduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1 }}
            className="block text-[19vw] italic text-gold sm:text-[16vw] md:text-[13vw] lg:text-[11rem]"
          >
            HI.
          </motion.span>
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1.3 }}
          className="mt-7 max-w-md font-sans text-base leading-relaxed text-cream/75 md:text-lg"
        >
          A rooftop escape where bold flavours, golden-hour views and an electric
          evening come together.
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1.55 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline group"
          >
            Explore Menu
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button onClick={onReserve} className="btn-gold group">
            Reserve a Table
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <a
            href={whatsappLink('Hi SKY HI, I would like to know more about your rooftop dining.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with SKY HI on WhatsApp"
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-cream transition-all duration-500 hover:border-gold hover:text-gold"
          >
            <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-cream/50">
          Scroll to Discover
        </span>
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-gold" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
