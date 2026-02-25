import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Arjun Sharma',
    rank: 'JEE Advanced AIR 47',
    avatar: '👨‍🎓',
    year: '2024',
    quote:
      "NEXUS completely changed how I study. The AI-personalized plans hit every weak spot. I went from AIR 4500 to AIR 47 in 8 months. The faculty here are simply on another level.",
    course: 'JEE Advanced',
    color: '#8b5cf6',
  },
  {
    name: 'Priya Nair',
    rank: 'NEET — 720/720',
    avatar: '👩‍⚕️',
    year: '2024',
    quote:
      "Scored a perfect 720! The doubt resolution system is insane — every question answered within minutes. NEXUS made Biology feel like a story, not a textbook. Dream come true!",
    course: 'NEET UG',
    color: '#06b6d4',
  },
  {
    name: 'Rohit Gupta',
    rank: 'IAS — UPSC Rank 23',
    avatar: '👨‍💼',
    year: '2023',
    quote:
      "As a working professional, I needed flexible coaching. NEXUS delivered beyond expectations. Rahul Sir's mentorship and the daily current affairs sessions were game-changers.",
    course: 'UPSC CSE',
    color: '#f59e0b',
  },
  {
    name: 'Sneha Patel',
    rank: 'IIT Bombay — CS',
    avatar: '👩‍💻',
    year: '2024',
    quote:
      "The 24/7 doubt engine is literally magical. Got my doubt resolved at 2 AM before my exam. The faculty at NEXUS invest personally in your success. 100% worth every rupee!",
    course: 'JEE Advanced',
    color: '#10b981',
  },
  {
    name: 'Karan Singh',
    rank: 'NEET AIR 312',
    avatar: '🧑‍⚕️',
    year: '2024',
    quote:
      "The mock test analysis is unmatched. It doesn't just tell you what you got wrong — it explains why and prescribes what to study next. This AI-driven approach is the future of coaching.",
    course: 'NEET UG',
    color: '#ec4899',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[active];

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0A0F 0%, #0d0820 100%)' }}
    >
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.5) 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="neon-tag mb-4 inline-block">Success Stories</div>
          <h2 className="section-title text-white mb-4">
            Real Students,{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Real Results
            </span>
          </h2>
        </motion.div>

        {/* Main testimonial card */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -60, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative glass rounded-3xl p-10 overflow-hidden"
              style={{ border: `1px solid ${t.color}30` }}
            >
              {/* Bg glow */}
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ background: `radial-gradient(circle at 0% 100%, ${t.color}10 0%, transparent 60%)` }}
              />

              {/* Quote mark */}
              <div
                className="absolute top-6 right-8 text-8xl font-serif leading-none opacity-10 select-none"
                style={{ color: t.color }}
              >
                "
              </div>

              <div className="relative z-10">
                {/* Stars */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                  <span className="ml-2 text-xs text-white/30 font-medium">Verified Student</span>
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-white/80 font-light leading-relaxed mb-8 italic">
                  "{t.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                      style={{
                        background: `linear-gradient(135deg, ${t.color}30, ${t.color}10)`,
                        border: `2px solid ${t.color}40`,
                        boxShadow: `0 0 20px ${t.color}30`,
                      }}
                    >
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-white">{t.name}</div>
                      <div className="text-sm font-semibold" style={{ color: t.color }}>{t.rank}</div>
                      <div className="text-xs text-white/30">{t.course} • Batch {t.year}</div>
                    </div>
                  </div>

                  <div
                    className="px-4 py-2 rounded-full text-xs font-bold"
                    style={{ background: `${t.color}20`, border: `1px solid ${t.color}40`, color: t.color }}
                  >
                    🏆 NEXUS Alumni
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots & controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={() => setActive(prev => (prev - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white transition-colors btn-ghost-neon"
            >
              ←
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === active ? '28px' : '8px',
                    height: '8px',
                    background: i === active
                      ? 'linear-gradient(90deg, #8b5cf6, #06b6d4)'
                      : 'rgba(255,255,255,0.2)',
                  }}
                />
              ))}
            </div>

            <button
              onClick={() => setActive(prev => (prev + 1) % testimonials.length)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white transition-colors btn-ghost-neon"
            >
              →
            </button>
          </div>
        </motion.div>

        {/* Bottom mini cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-10">
          {testimonials.map((item, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              className="glass rounded-xl p-3 text-center transition-all duration-300"
              style={{
                border: `1px solid ${i === active ? item.color + '50' : 'rgba(255,255,255,0.05)'}`,
                boxShadow: i === active ? `0 0 15px ${item.color}20` : 'none',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.05 }}
              whileHover={{ scale: 1.04 }}
            >
              <div className="text-xl mb-1">{item.avatar}</div>
              <div className="text-[10px] text-white/50 font-medium truncate">{item.name}</div>
              <div className="text-[9px]" style={{ color: item.color }}>{item.rank.split('—').pop()?.trim()}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
