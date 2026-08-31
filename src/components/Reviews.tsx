import { motion } from 'framer-motion';
import { Star, ExternalLink } from 'lucide-react';
import { reviews } from '@/data/reviews';
import { GOOGLE_REVIEWS_URL } from '@/data/restaurant';
import { useMotion } from '@/hooks/useMotion';

export default function Reviews() {
  const { fadeUp, stagger, reduced } = useMotion();

  return (
    <section id="reviews" className="bg-near-charcoal py-24 md:py-32">
      <div className="container-editorial">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <motion.p variants={fadeUp} className="eyebrow">
              Good Food. Good People.
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="display-heading mt-5 text-4xl text-cream sm:text-5xl md:text-6xl text-balance"
            >
              What guests <span className="italic text-gold">say.</span>
            </motion.h2>
          </div>

          {/* Rating block */}
          <motion.div variants={fadeUp} className="flex items-center gap-5">
            <div className="flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-gold" strokeWidth={0} />
              ))}
            </div>
            <div className="border-l border-white/15 pl-5">
              <p className="font-display text-4xl font-semibold text-cream">4.8</p>
              <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.2em] text-cream/50">
                3,293+ Google Reviews
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Reviews list - editorial */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="mt-16 divide-y divide-white/10 border-y border-white/10"
        >
          {reviews.map((r) => (
            <motion.figure
              key={r.id}
              variants={fadeUp}
              className="grid gap-6 py-10 md:grid-cols-12 md:gap-10"
            >
              <div className="flex gap-1 md:col-span-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="font-display text-xl font-medium leading-snug text-cream md:col-span-8 md:text-2xl md:leading-snug">
                “{r.quote}”
              </blockquote>
              <figcaption className="md:col-span-2 md:text-right">
                <p className="font-sans text-sm font-semibold text-cream">{r.name}</p>
                {r.context && (
                  <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.15em] text-cream/40">
                    {r.context}
                  </p>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex justify-center"
        >
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline group"
          >
            Read all reviews
            <ExternalLink className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
