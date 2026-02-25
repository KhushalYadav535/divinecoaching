import { useEffect } from 'react';
import { motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import CursorGlow from './components/CursorGlow';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Courses from './components/Courses';
import Faculty from './components/Faculty';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Features from './components/Features';
import CTA from './components/CTA';
import Footer from './components/Footer';
import MarqueeStrip from './components/MarqueeStrip';

// WhatsApp floating button
function WhatsAppFloat() {
  return (
    <motion.a
      href={`https://wa.me/917237879687?text=${encodeURIComponent('Hello, I want to know about admission in Divine Coaching Institute')}`}
      target="_blank"
      rel="noopener noreferrer"
      id="whatsapp-float"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-2xl"
      style={{
        background: 'linear-gradient(135deg, #25D366, #128C7E)',
        boxShadow: '0 0 25px rgba(37,211,102,0.5), 0 4px 20px rgba(0,0,0,0.4)',
      }}
      whileHover={{ scale: 1.15, y: -4 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 4, type: 'spring', stiffness: 200 }}
      aria-label="Chat on WhatsApp"
    >
      💬
      {/* Pulse ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: 'rgba(37,211,102,0.4)' }}
        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.a>
  );
}

// Sticky mobile enroll button
function StickyEnroll() {
  return (
    <motion.div
      className="fixed bottom-6 left-0 right-0 z-40 flex justify-center md:hidden px-6"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 4.5 }}
    >
      <motion.a
        href="#cta"
        id="sticky-enroll-btn"
        className="w-full max-w-xs px-8 py-4 rounded-full text-center text-base font-bold text-white btn-neon"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        🚀 Enroll Now — Limited Seats
      </motion.a>
    </motion.div>
  );
}

// Top urgency banner
function UrgencyBanner() {
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] py-2 text-center text-xs font-semibold text-white flex items-center justify-center gap-3"
      style={{
        background: 'linear-gradient(90deg, #7c3aed, #2563eb, #0891b2)',
        backgroundSize: '200% 100%',
        animation: 'gradient-shift 4s ease infinite',
      }}
      initial={{ y: -40 }}
      animate={{ y: 0 }}
      transition={{ delay: 2.8, type: 'spring', stiffness: 100 }}
    >
      <motion.span
        className="w-2 h-2 rounded-full bg-yellow-300"
        animate={{ scale: [1, 1.5, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
      <span className="tracking-wide">
        🔥 Divine Coaching — नई बैच <span className="text-yellow-300 font-black">9 मार्च</span> से | 📞 <span className="text-yellow-300">7237879687</span>
      </span>
      <span>→</span>
      <a href="#contact" className="underline font-bold text-yellow-300 hover:text-white transition-colors">
        Enroll Now
      </a>
    </motion.div>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => { document.documentElement.style.scrollBehavior = 'auto'; };
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0F] relative">
      {/* Global effects */}
      <LoadingScreen />
      <CursorGlow />
      <ScrollProgress />
      <UrgencyBanner />
      <WhatsAppFloat />
      <StickyEnroll />

      {/* Main site content — pt-[36px] reserves space for urgency banner */}
      <div className="pt-[36px]">
        <Navbar />
        <main>
          <Hero />
          <MarqueeStrip />
          <WhyChooseUs />
          <Courses />
          <MarqueeStrip />
          <Faculty />
          <Stats />
          <MarqueeStrip />
          <Testimonials />
          <Features />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
