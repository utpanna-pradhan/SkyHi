import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';
import { useMotion } from '@/hooks/useMotion';

const stats = [
  { value: '4.8', label: 'Google Rating' },
  { value: '3.2K+', label: 'Reviews' },
  { value: '11 PM', label: 'Closing Time' },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { fadeUp, stagger, reduced } = useMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="experience" ref={ref} className="bg-cream py-24 text-near-black md:py-32">
      <div className="container-editorial grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: editorial copy */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.p variants={fadeUp} className="eyebrow text-copper">
            The SKY HI Experience
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="display-heading mt-5 text-4xl sm:text-5xl md:text-6xl text-balance"
          >
            Come for the view.
            <br />
            <span className="italic text-copper">Stay for the story.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-md font-sans text-base leading-relaxed text-near-black/70 md:text-lg"
          >
            From sunlit lunches to late-night conversations, SKY HI is designed
            around the moments that make dining memorable. Expect generous plates,
            warm service and an atmosphere that keeps changing with the sky.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-12 grid grid-cols-3 gap-4 sm:gap-8">
            {stats.map((s) => (
              <div key={s.label} className="border-l border-near-black/15 pl-4">
                <p className="font-display text-3xl font-semibold text-near-black md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.2em] text-near-black/50">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: image with floating review card */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="group relative aspect-[4/5] overflow-hidden rounded-sm">
            <motion.img
              style={reduced ? undefined : { y: imageY }}
              src="https://images.pexels.com/photos/3204577/pexels-photo-3204577.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Rooftop garden seating overlooking an illuminated cityscape at night"
              className="h-[112%] w-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-near-black/40 to-transparent" />
          </div>

          {/* Floating review card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="absolute -bottom-6 -left-3 max-w-[220px] rounded-sm border border-near-black/10 bg-soft p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.3)] sm:-left-6"
          >
            <div className="flex gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-3 font-display text-lg italic leading-snug text-near-black">
              Beautiful ambience, amazing food.
            </p>
            <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.2em] text-near-black/45">
              Guest Review
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
