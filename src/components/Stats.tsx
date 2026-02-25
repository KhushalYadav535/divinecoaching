import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: string;
  color: string;
  description: string;
}

const stats: StatItem[] = [
  { value: 50, suffix: 'K+', label: 'Students Enrolled', icon: '👨‍🎓', color: '#8b5cf6', description: 'Across all batches' },
  { value: 98, suffix: '%', label: 'Selection Rate', icon: '🎯', color: '#06b6d4', description: 'Exam crack rate' },
  { value: 500, suffix: '+', label: 'Expert Mentors', icon: '🧑‍🏫', color: '#3b82f6', description: 'Subject specialists' },
  { value: 15, suffix: '+', label: 'Years Excellence', icon: '🏆', color: '#f59e0b', description: 'Trusted since 2010' },
  { value: 12000, suffix: '+', label: 'IIT/NIT/AIIMS', icon: '🚀', color: '#10b981', description: 'Top college selections' },
  { value: 99, suffix: '%', label: 'Satisfaction Rate', icon: '⭐', color: '#ec4899', description: 'Student reviews' },
];

function CircleProgress({ value, color, size = 80 }: { value: number; color: string; size?: number }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const ref = useRef<SVGCircleElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <svg width={size} height={size} className="absolute -inset-2 -z-0" style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={3} />
      <motion.circle
        ref={ref}
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={inView ? { strokeDashoffset: circ - (circ * (value / 100)) } : {}}
        transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </svg>
  );
}

function AnimatedCounter({ value, suffix, color }: { value: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        setDone(true);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <div ref={ref} className="relative tabular-nums">
      <motion.span animate={done ? { scale: [1, 1.2, 1], filter: [`drop-shadow(0 0 8px ${color})`, 'drop-shadow(0 0 0px transparent)'] } : {}} transition={{ duration: 0.5 }}>
        {count.toLocaleString()}
      </motion.span>
      <span style={{ color }}>{suffix}</span>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="results" ref={ref} className="relative py-32 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0d0820 0%, #0A0A0F 100%)' }}>
      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating orbs */}
      {[
        { x: '10%', y: '20%', color: 'rgba(139,92,246,0.15)', size: 300 },
        { x: '80%', y: '60%', color: 'rgba(6,182,212,0.1)', size: 250 },
      ].map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{ left: orb.x, top: orb.y, width: orb.size, height: orb.size, background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)` }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 5 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6">
        {/* Animated heading */}
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <motion.div className="neon-tag mb-4 inline-block" initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}>
            Our Impact
          </motion.div>
          <h2 className="section-title text-white mb-4">
            Numbers That{' '}
            <span style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Speak
            </span>
          </h2>
          <motion.p className="text-white/40 max-w-xl mx-auto text-lg font-light" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}>
            Every number represents a dream realized, an exam cracked, a life transformed.
          </motion.p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="group relative glass rounded-3xl p-7 overflow-hidden"
              initial={{ opacity: 0, scale: 0.7, y: 50 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.09, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ y: -8, boxShadow: `0 20px 60px ${stat.color}25` }}
            >
              {/* Animated glow on hover */}
              <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{ background: `radial-gradient(circle at 50% 100%, ${stat.color}15 0%, transparent 70%)`, boxShadow: `inset 0 0 0 1px ${stat.color}30` }}
              />

              {/* Pulse ring */}
              <motion.div
                className="absolute inset-0 rounded-3xl border opacity-0 group-hover:opacity-100"
                style={{ borderColor: stat.color + '30' }}
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Icon + circle progress (for percentage stats) */}
              <div className="relative flex items-center gap-3 mb-4">
                <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                  {stat.suffix === '%' && (
                    <CircleProgress value={stat.value} color={stat.color} size={52} />
                  )}
                  <span className="text-2xl relative z-10">{stat.icon}</span>
                </div>
              </div>

              {/* Counter */}
              <div
                className="text-4xl md:text-5xl font-black mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", background: `linear-gradient(135deg, white, ${stat.color})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} color={stat.color} />
              </div>

              <div className="text-sm text-white/50 font-semibold mb-1">{stat.label}</div>
              <div className="text-xs text-white/25">{stat.description}</div>

              {/* Animated accent bar */}
              <motion.div
                className="mt-4 h-px rounded-full"
                style={{ background: `linear-gradient(90deg, ${stat.color}70, transparent)` }}
                initial={{ scaleX: 0, transformOrigin: 'left' }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 1, delay: 0.5 + i * 0.09 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
