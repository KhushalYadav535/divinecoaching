import { useRef, useState, useEffect } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import ParticlesBackground from './ParticlesBackground';

const floatingIcons = [
  { icon: '🚀', delay: 0, x: '8%', y: '18%' },
  { icon: '🧠', delay: 0.5, x: '85%', y: '12%' },
  { icon: '🏆', delay: 1, x: '91%', y: '68%' },
  { icon: '📚', delay: 0.3, x: '4%', y: '62%' },
  { icon: '⭐', delay: 0.8, x: '74%', y: '82%' },
  { icon: '💡', delay: 1.2, x: '14%', y: '82%' },
];

const statsData = [
  { value: '50K+', label: 'Students Enrolled' },
  { value: '98%', label: 'Selection Rate' },
  { value: '15+', label: 'Years Excellence' },
  { value: '500+', label: 'Top Results' },
];

// Typewriter hook
function useTypewriter(text: string, speed = 80, delay = 500) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) { clearInterval(interval); setDone(true); }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, speed, delay]);
  return { displayed, done };
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const { displayed: divineText, done: divineDone } = useTypewriter('DIVINE', 110, 800);
  const { displayed: subtitleText } = useTypewriter('COACHING INSTITUTE', 60, 1600);

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 2.2 } },
  };

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28" style={{ background: '#0A0A0F' }}>
      {/* Animated morphing blobs */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 700, height: 700, top: '-200px', left: '50%', translateX: '-50%', background: 'radial-gradient(ellipse, rgba(120,60,240,0.18) 0%, transparent 65%)', borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}
        animate={{ borderRadius: ['40% 60% 70% 30%/40% 50% 60% 50%', '60% 40% 30% 70%/60% 30% 70% 40%', '40% 60% 70% 30%/40% 50% 60% 50%'], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 400, height: 400, bottom: '-100px', right: '5%', background: 'radial-gradient(ellipse, rgba(6,182,212,0.1) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 300, height: 300, bottom: '20%', left: '5%', background: 'radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />

      {/* Light rays */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 w-px"
            style={{ left: `${10 + i * 16}%`, height: '70%', background: `linear-gradient(180deg, ${i % 3 === 0 ? 'rgba(139,92,246,0.9)' : i % 3 === 1 ? 'rgba(6,182,212,0.7)' : 'rgba(59,130,246,0.7)'}, transparent)` }}
            animate={{ scaleY: [0.2, 1, 0.2], opacity: [0.1, 0.9, 0.1] }}
            transition={{ duration: 3 + i * 0.8, repeat: Infinity, delay: i * 0.6, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <ParticlesBackground />

      {/* Floating icons */}
      {floatingIcons.map((item, i) => (
        <motion.div
          key={i}
          className="absolute select-none pointer-events-none hidden lg:block"
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0, scale: 0, rotate: -30 }}
          animate={{ opacity: 0.7, scale: 1, rotate: 0 }}
          transition={{ delay: 2.5 + item.delay, duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <motion.div
            animate={{ y: [0, -18, 0], rotate: [0, 6, -4, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
            className="glass rounded-2xl p-3 text-3xl neon-border-purple"
            style={{ boxShadow: '0 0 25px rgba(139,92,246,0.25)' }}
          >
            {item.icon}
          </motion.div>
        </motion.div>
      ))}

      {/* Main Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass neon-border-purple"
            animate={{ boxShadow: ['0 0 10px rgba(139,92,246,0.2)', '0 0 30px rgba(139,92,246,0.5)', '0 0 10px rgba(139,92,246,0.2)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-white/70 uppercase">
              🔥 नई बैच 9 मार्च से प्रारम्भ — सीमित सीटें
            </span>
          </motion.div>
        </motion.div>

        {/* Typewriter heading */}
        <motion.div variants={itemVariants} className="mb-3">
          <h1 className="section-title text-white leading-none">
            <span
              className="block text-5xl md:text-7xl font-black tracking-tight mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif", background: 'linear-gradient(270deg, #8b5cf6, #3b82f6, #06b6d4, #8b5cf6)', backgroundSize: '400% 400%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', animation: 'gradient-shift 4s ease infinite' }}
            >
              {divineText}
              {/* Blinking cursor */}
              {!divineDone && (
                <motion.span
                  style={{ WebkitTextFillColor: '#8b5cf6', display: 'inline-block' }}
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                >
                  |
                </motion.span>
              )}
            </span>
            <motion.span
              className="block text-white text-2xl md:text-3xl font-bold tracking-[0.15em]"
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.15em' }}
              transition={{ delay: 2, duration: 1 }}
            >
              {subtitleText}
              {subtitleText.length < 18 && (
                <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.7, repeat: Infinity }}>|</motion.span>
              )}
            </motion.span>
          </h1>
        </motion.div>

        {/* Location */}
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <motion.div
            className="inline-flex items-center gap-2 text-white/40 text-sm glass px-4 py-2 rounded-full"
            whileHover={{ scale: 1.04, color: 'rgba(255,255,255,0.7)' }}
          >
            <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }}>📍</motion.span>
            <span>अष्टभुजा गेट के अन्दर दशमी बाग (गुरुकुलम), जंघई</span>
          </motion.div>
        </motion.div>

        {/* Course tags */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-8">
          {['9th–12th (H&E Medium)', 'NEET & JEE', 'CUET • AIIMS • B.Pharma', 'Police • SSC • Railway', 'Bank • लेखपाल', 'NDA • BITSAT'].map((tag, i) => (
            <motion.span
              key={i}
              className="neon-tag text-xs cursor-default"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 2.5 + i * 0.08, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.1, y: -3 }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        {/* Subheading */}
        <motion.p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed font-light" variants={itemVariants}>
          India's most trusted coaching for{' '}
          <span className="text-purple-400 font-medium">school, medical, engineering & govt. exams</span>.
          Join thousands of students who cracked their dream with DIVINE.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8" variants={itemVariants}>
          <motion.a
            href="#contact"
            className="group relative px-8 py-4 rounded-full text-base font-bold text-white btn-neon flex items-center gap-3 overflow-hidden"
            whileHover={{ scale: 1.07, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Enroll Now</span>
            <motion.span className="relative z-10 text-lg" animate={{ x: [0, 5, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>→</motion.span>
            <motion.div className="absolute inset-0 rounded-full border-2 border-purple-400/50" animate={{ scale: [1, 1.35], opacity: [0.6, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
            <motion.div className="absolute inset-0 rounded-full border border-cyan-400/30" animate={{ scale: [1, 1.6], opacity: [0.3, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }} />
          </motion.a>

          <motion.a
            href="tel:7237879687"
            className="px-8 py-4 rounded-full text-base font-semibold text-white btn-ghost-neon flex items-center gap-3"
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.span animate={{ rotate: [0, 15, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }}>📞</motion.span>
            <span>7237879687</span>
          </motion.a>
        </motion.div>

        {/* Quick stats */}
        <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto" variants={itemVariants}>
          {statsData.map((stat, i) => (
            <motion.div
              key={i}
              className="glass rounded-2xl p-4 text-center relative overflow-hidden group cursor-default"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}
              whileHover={{ scale: 1.07, y: -5 }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 3 + i * 0.1, type: 'spring', stiffness: 200 }}
            >
              <motion.div
                className="text-2xl md:text-3xl font-black gradient-text mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-xs text-white/40 font-medium">{stat.label}</div>
              {/* Glow overlay */}
              <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" style={{ background: 'radial-gradient(circle at center, rgba(139,92,246,0.1), transparent)' }} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        initial={{ opacity: 0 }}
      >
        <span className="text-[10px] text-white/30 tracking-[0.3em] font-medium">SCROLL</span>
        <motion.div className="w-px h-12 rounded-full" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.8), transparent)' }} />
        <motion.div className="w-4 h-4 rounded-full border-2 border-purple-400/40 flex items-center justify-center" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <div className="w-1.5 h-1.5 rounded-full bg-purple-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
