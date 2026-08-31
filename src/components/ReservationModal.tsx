import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { whatsappLink } from '@/data/restaurant';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  guests: string;
  date: string;
  time: string;
  request: string;
}

const empty: FormData = { name: '', guests: '2', date: '', time: '', request: '' };

export default function ReservationModal({ open, onClose }: ReservationModalProps) {
  const reduced = useReducedMotion();
  const [form, setForm] = useState<FormData>(empty);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      'Hi SKY HI, I would like to make a reservation.',
      `Name: ${form.name}`,
      `Guests: ${form.guests}`,
      `Date: ${form.date}`,
      `Time: ${form.time}`,
      form.request ? `Special Request: ${form.request}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
  };

  const reset = () => {
    setForm(empty);
    setSubmitted(false);
    onClose();
  };

  const fieldClass =
    'w-full rounded-sm border border-white/15 bg-transparent px-4 py-3 font-sans text-sm text-cream placeholder-cream/40 outline-none transition-colors focus:border-gold';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-near-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-sm border border-white/10 bg-near-charcoal p-6 shadow-2xl sm:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close reservation"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream transition-colors hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <p className="eyebrow">Reserve a Table</p>
            <h3 className="mt-2 font-display text-2xl font-medium text-cream">Book your evening</h3>
            <p className="mt-2 font-sans text-sm text-cream/55">
              We will confirm your table over WhatsApp.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-sm border border-gold/30 bg-gold/5 p-6 text-center">
                <p className="font-display text-lg text-cream">
                  Opening WhatsApp with your reservation…
                </p>
                <p className="mt-2 font-sans text-sm text-cream/55">
                  If it did not open, tap the button below.
                </p>
                <button onClick={reset} className="btn-outline mt-5">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-cream/50">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-cream/50">
                      Guests
                    </label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className={fieldClass}
                    >
                      {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => (
                        <option key={n} value={n} className="bg-near-charcoal">
                          {n} {n === '1' ? 'guest' : 'guests'}
                        </option>
                      ))}
                      <option value="8+" className="bg-near-charcoal">
                        8+ guests
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-cream/50">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-cream/50">
                    Time
                  </label>
                  <input
                    type="time"
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-cream/50">
                    Special Request
                  </label>
                  <textarea
                    value={form.request}
                    onChange={(e) => setForm({ ...form, request: e.target.value })}
                    placeholder="Window seat, birthday, dietary needs…"
                    rows={2}
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                <button type="submit" className="btn-gold w-full group">
                  Reserve on WhatsApp
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
