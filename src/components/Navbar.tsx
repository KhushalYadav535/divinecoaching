import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Results', href: '#results' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        className="fixed left-0 right-0 z-50 transition-all duration-500"
        style={{
          top: '36px',
          background: scrolled ? 'rgba(10,10,15,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
          boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.4)' : 'none',
        }}
        initial={{ y: -136, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1], delay: 2.5 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a href="#home" className="flex items-center gap-3 group" whileHover={{ scale: 1.02 }}>
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg transition-all duration-300 group-hover:scale-110"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', boxShadow: '0 0 20px rgba(139,92,246,0.5)' }}
            >
              ✨
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-black tracking-tight gradient-text" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                DIVINE
              </span>
              <span className="text-[9px] text-white/40 font-medium tracking-[0.2em] hidden sm:block">COACHING INSTITUTE</span>
            </div>
          </motion.a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="relative text-sm font-medium text-white/60 hover:text-white transition-colors duration-300 group"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.7 + i * 0.05 }}
                onClick={() => setActiveLink(link.label)}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 h-[2px] rounded-full transition-all duration-300"
                  style={{ width: activeLink === link.label ? '100%' : '0%', background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)' }}
                />
                <span
                  className="absolute -bottom-1 left-0 h-[2px] rounded-full w-0 group-hover:w-full transition-all duration-300 opacity-60"
                  style={{ background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)' }}
                />
              </motion.a>
            ))}
          </div>

          {/* CTA & mobile toggle */}
          <div className="flex items-center gap-4">
            <motion.a
              href="tel:7237879687"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white/60 hover:text-white glass transition-all"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              <span className="text-green-400">📞</span>
              <span>7237879687</span>
            </motion.a>

            <motion.a
              href="#contact"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white btn-neon relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3.1, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="relative z-10">Enroll Now</span>
              <span className="relative z-10">🚀</span>
            </motion.a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl glass"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map(i => (
                <motion.span
                  key={i}
                  className="block h-[2px] rounded-full"
                  style={{ background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)' }}
                  animate={{
                    width: mobileOpen ? (i === 1 ? '0px' : '20px') : '20px',
                    rotate: mobileOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                    y: mobileOpen ? (i === 0 ? 7 : i === 2 ? -7 : 0) : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              className="absolute right-4 top-20 w-72 glass rounded-2xl p-6 border border-white/10"
              style={{ boxShadow: '0 0 40px rgba(139,92,246,0.2)' }}
              initial={{ opacity: 0, scale: 0.9, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ ease: [0.34, 1.56, 0.64, 1] }}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-3 py-3 text-white/70 hover:text-white transition-colors border-b border-white/5 last:border-0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }} />
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-4 space-y-3">
                <a href="tel:7237879687" className="flex items-center gap-2 text-sm text-green-400 font-medium">
                  📞 7237879687
                </a>
                <a href="tel:6388183766" className="flex items-center gap-2 text-sm text-green-400 font-medium">
                  📞 6388183766
                </a>
                <motion.a
                  href="#contact"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-white btn-neon"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  onClick={() => setMobileOpen(false)}
                >
                  Enroll Now 🚀
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
