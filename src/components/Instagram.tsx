import { motion } from 'framer-motion';
import { Instagram as IgIcon, ArrowUpRight } from 'lucide-react';
import { instagramImages } from '@/data/gallery';
import { INSTAGRAM_URL, INSTAGRAM_HANDLE } from '@/data/restaurant';
import { useMotion } from '@/hooks/useMotion';

export default function Instagram() {
  const { fadeUp, stagger } = useMotion();

  return (
    <section className="bg-near-charcoal py-24 md:py-28">
      <div className="container-editorial">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="flex flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="eyebrow">
            Follow the Experience
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="display-heading mt-4 text-3xl text-cream sm:text-4xl md:text-5xl"
          >
            <span className="italic text-gold">@SKYHI</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6"
        >
          {instagramImages.map((src, i) => (
            <motion.a
              key={i}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className="group relative aspect-square overflow-hidden rounded-sm"
              aria-label="View on Instagram"
            >
              <img
                src={src}
                alt="SKY HI on Instagram"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.1s] ease-luxe group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-near-black/0 transition-colors duration-500 group-hover:bg-near-black/50" />
              <IgIcon
                className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                strokeWidth={1.5}
              />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline group"
          >
            <IgIcon className="h-4 w-4" strokeWidth={1.5} />
            Follow {INSTAGRAM_HANDLE}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
