import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import ExperienceStrip from '@/components/ExperienceStrip';
import Menu from '@/components/Menu';
import FoodStory from '@/components/FoodStory';
import Reviews from '@/components/Reviews';
import Gallery from '@/components/Gallery';
import Reservation from '@/components/Reservation';
import Location from '@/components/Location';
import Instagram from '@/components/Instagram';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import MenuModal from '@/components/MenuModal';
import ReservationModal from '@/components/ReservationModal';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 30, mass: 0.4 });

  return (
    <div className="relative min-h-screen bg-near-black">
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-gold/70"
      />

      <Navbar onReserve={() => setReserveOpen(true)} />

      <main>
        <Hero onReserve={() => setReserveOpen(true)} />
        <Experience />
        <ExperienceStrip />
        <Menu onOpenFullMenu={() => setMenuOpen(true)} />
        <FoodStory onReserve={() => setReserveOpen(true)} />
        <Reviews />
        <Gallery />
        <Reservation onReserve={() => setReserveOpen(true)} />
        <Location />
        <Instagram />
      </main>

      <Footer onReserve={() => setReserveOpen(true)} />

      <WhatsAppButton />

      <MenuModal open={menuOpen} onClose={() => setMenuOpen(false)} />
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </div>
  );
}
