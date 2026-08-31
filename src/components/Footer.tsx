import { ArrowUpRight, MessageCircle, Phone, Instagram as IgIcon } from 'lucide-react';
import {
  ADDRESS,
  PHONE,
  PHONE_TEL,
  whatsappLink,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from '@/data/restaurant';

interface FooterProps {
  onReserve: () => void;
}

const navLinks = [
  { label: 'Experience', href: '#experience' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
];

export default function Footer({ onReserve }: FooterProps) {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="border-t border-white/10 bg-near-black pt-20 pb-10">
      <div className="container-editorial">
        {/* Top: brand */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 pb-14 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-5xl font-semibold tracking-tight text-cream md:text-7xl">
              SKY HI
            </h2>
            <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.4em] text-gold">
              Elevated Dining
            </p>
          </div>
          <button onClick={onReserve} className="btn-gold group">
            Reserve a Table
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Middle: columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Explore */}
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/40">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="font-sans text-sm text-cream/70 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={onReserve}
                  className="font-sans text-sm text-cream/70 transition-colors hover:text-gold"
                >
                  Reserve
                </button>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/40">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-sans text-sm text-cream/70 transition-colors hover:text-gold"
                >
                  <IgIcon className="h-4 w-4" strokeWidth={1.5} />
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink('Hi SKY HI, I would like to enquire.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-sans text-sm text-cream/70 transition-colors hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-2 font-sans text-sm text-cream/70 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  {PHONE}
                </a>
              </li>
            </ul>
          </div>

          {/* Visit */}
          <div className="sm:col-span-2 lg:col-span-2">
            <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/40">
              Visit
            </p>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-cream/70">
              {ADDRESS}
            </p>
            <p className="mt-3 font-sans text-sm text-cream/50">
              Open daily · Closes at 11:00 PM
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 sm:flex-row">
          <p className="font-sans text-[11px] uppercase tracking-[0.15em] text-cream/40">
            © {new Date().getFullYear()} SKY HI · Elevated Dining
          </p>
          <p className="font-sans text-[11px] uppercase tracking-[0.15em] text-cream/40">
            Bhubaneswar, Odisha
          </p>
        </div>
      </div>
    </footer>
  );
}
