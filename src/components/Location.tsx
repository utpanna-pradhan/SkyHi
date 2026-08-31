import { motion } from 'framer-motion';
import { MapPin, Clock, Navigation, MessageCircle, Phone } from 'lucide-react';
import {
  ADDRESS,
  PHONE,
  PHONE_TEL,
  whatsappLink,
  mapsLink,
} from '@/data/restaurant';
import { useMotion } from '@/hooks/useMotion';

export default function Location() {
  const { fadeUp, stagger } = useMotion();

  return (
    <section id="visit" className="bg-cream py-24 text-near-black md:py-32">
      <div className="container-editorial grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: info */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.p variants={fadeUp} className="eyebrow text-copper">
            Find Us
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="display-heading mt-5 text-4xl sm:text-5xl md:text-6xl text-balance"
          >
            Meet us <span className="italic text-copper">up here.</span>
          </motion.h2>

          <motion.div variants={fadeUp} className="mt-10 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-copper" strokeWidth={1.5} />
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-near-black/45">
                  Address
                </p>
                <p className="mt-1.5 max-w-sm font-sans text-base leading-relaxed text-near-black/80">
                  {ADDRESS}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-copper" strokeWidth={1.5} />
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-near-black/45">
                  Opening Hours
                </p>
                <p className="mt-1.5 font-sans text-base text-near-black/80">
                  Open daily · Closes at 11:00 PM
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-3">
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-near-black px-6 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:bg-copper"
            >
              <Navigation className="h-4 w-4" strokeWidth={2} />
              Get Directions
            </a>
            <a
              href={whatsappLink('Hi SKY HI, I would like to know more.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-near-black/20 px-6 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-near-black transition-colors hover:border-copper hover:text-copper"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              WhatsApp
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="group inline-flex items-center gap-2 rounded-full border border-near-black/20 px-6 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-near-black transition-colors hover:border-copper hover:text-copper"
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
              Call
            </a>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-6 font-sans text-sm text-near-black/50">
            {PHONE}
          </motion.p>
        </motion.div>

        {/* Right: compact map */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative min-h-[340px] overflow-hidden rounded-sm border border-near-black/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]"
        >
          <iframe
            title="SKY HI location map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              'SKY HI Rooftop Restaurant Ghatikia Bhubaneswar Odisha 751029'
            )}&output=embed`}
            className="h-full w-full"
            style={{ border: 0, minHeight: 340, filter: 'grayscale(0.3) contrast(1.05)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Marker overlay */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
            <div className="flex flex-col items-center">
              <div className="rounded-sm border border-gold/40 bg-near-black/90 px-4 py-2 text-center backdrop-blur-sm">
                <p className="font-display text-sm font-semibold text-cream">SKY HI</p>
                <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-gold">Bhubaneswar</p>
              </div>
              <div className="mt-1 h-3 w-3 rotate-45 border-b border-r border-gold/40 bg-near-black/90" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
