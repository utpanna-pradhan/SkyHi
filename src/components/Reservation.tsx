import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { whatsappLink, PHONE_TEL } from '@/data/restaurant';

interface ReservationProps {
  onReserve: () => void;
}

export default function Reservation({ onReserve }: ReservationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} className="relative overflow-hidden bg-near-black py-24 md:py-32">
      <motion.img
        style={reduced ? undefined : { y }}
        src="https://images.pexels.com/photos/30684880/pexels-photo-30684880.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Stylish rooftop dining area at night"
        className="absolute inset-0 h-[116%] w-full object-cover opacity-30"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-near-black via-near-black/70 to-near-black" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <div className="container-editorial relative flex flex-col items-center text-center">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow"
        >
          Reservations
        </motion.p>

        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="display-heading mt-5 max-w-3xl text-4xl text-cream sm:text-5xl md:text-6xl lg:text-7xl text-balance"
        >
          Your next <span className="italic text-gold">good evening</span> starts here.
        </motion.h2>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button onClick={onReserve} className="btn-gold group">
            Reserve on WhatsApp
            <MessageCircle className="h-4 w-4 transition-transform duration-500 group-hover:scale-110" />
          </button>
          <a href={`tel:${PHONE_TEL}`} className="btn-outline group">
            <Phone className="h-4 w-4" />
            Call Us
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-7 font-sans text-sm text-cream/45"
        >
          Or message us directly —{' '}
          <a
            href={whatsappLink('Hi SKY HI, I would like to enquire about a table.')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold underline-offset-4 hover:underline"
          >
            chat on WhatsApp
          </a>
        </motion.p>
      </div>
    </section>
  );
}
