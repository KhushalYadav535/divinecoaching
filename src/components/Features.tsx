import { useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';

const features = [
    { icon: '🎥', title: 'Live + Recorded Classes', desc: '4K quality streams with dual-screen view and speed control.' },
    { icon: '🤖', title: 'AI Doubt Engine', desc: 'Resolve any doubt in under 60 seconds, 24 hours a day.' },
    { icon: '📱', title: 'Multi-Device Access', desc: 'Seamlessly switch between phone, tablet, and desktop.' },
    { icon: '📊', title: 'Smart Analytics', desc: 'Deep performance insights with peer comparison charts.' },
    { icon: '🧩', title: 'Adaptive Test Series', desc: 'Exams that adapt difficulty to your skill level in real-time.' },
    { icon: '💬', title: 'Community Forums', desc: 'Collaborate with 50K+ peers and top rankers.' },
    { icon: '🎯', title: 'Target-Based Plans', desc: 'Customized roadmaps aligned to your exam date.' },
    { icon: '🏅', title: 'Certificate', desc: 'Globally recognized completion certificates.' },
    { icon: '📖', title: 'Digital Library', desc: '10,000+ curated PDFs, notes, and reference books.' },
    { icon: '🌟', title: 'Mentorship Sessions', desc: 'Monthly 1:1 calls with subject toppers and alumni.' },
    { icon: '⚡', title: 'Speed Revision', desc: 'Compact last-minute revision packs for exam day.' },
    { icon: '🔔', title: 'Exam Alerts', desc: 'Real-time notifications for admit cards and dates.' },
];

// Wave animation variant — cards enter in a wave
function getWaveVariant(i: number): Variants {
    const col = i % 4;
    const row = Math.floor(i / 4);
    return {
        hidden: { opacity: 0, y: 60, scale: 0.8, rotate: col % 2 === 0 ? -5 : 5 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            transition: {
                duration: 0.6,
                delay: row * 0.1 + col * 0.05,
                ease: 'backOut',
            },
        },
    };
}


export default function Features() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="features" ref={ref} className="relative py-32 overflow-hidden" style={{ background: '#0A0A0F' }}>
            {/* Moving gradient orb */}
            <motion.div
                className="absolute pointer-events-none"
                style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)', right: '-100px', top: '50%', translateY: '-50%' }}
                animate={{ y: ['-10%', '10%', '-10%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute pointer-events-none"
                style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)', left: '-80px', top: '30%' }}
                animate={{ y: ['10%', '-10%', '10%'] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
                    <motion.div className="neon-tag-cyan mb-4 inline-block" initial={{ scale: 0, rotate: -10 }} animate={inView ? { scale: 1, rotate: 0 } : {}} transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}>
                        Platform Features
                    </motion.div>
                    <h2 className="section-title text-white mb-4">
                        Everything You{' '}
                        <span style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                            Need to Win
                        </span>
                    </h2>
                    <motion.p className="text-white/40 max-w-xl mx-auto text-lg font-light" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}>
                        One platform. Infinite possibilities. Every tool you need to crack your dream exam.
                    </motion.p>
                </motion.div>

                {/* Wave-animated features grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            variants={getWaveVariant(i)}
                            initial="hidden"
                            animate={inView ? 'visible' : 'hidden'}
                            className="group relative glass rounded-2xl p-5 overflow-hidden"
                            whileHover={{ y: -6, scale: 1.03 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                            {/* Animated hover backdrop */}
                            <motion.div
                                className="absolute inset-0 rounded-2xl pointer-events-none"
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                style={{ background: 'radial-gradient(circle at 0% 0%, rgba(139,92,246,0.12) 0%, transparent 60%)', boxShadow: 'inset 0 0 0 1px rgba(139,92,246,0.2)' }}
                            />

                            {/* Icon with spin-in */}
                            <motion.div
                                className="text-2xl mb-3 inline-block"
                                initial={{ rotate: -20, scale: 0 }}
                                animate={inView ? { rotate: 0, scale: 1 } : {}}
                                transition={{ type: 'spring', stiffness: 250, delay: 0.3 + i * 0.04 }}
                                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                            >
                                {f.icon}
                            </motion.div>

                            <h3 className="text-sm font-bold text-white mb-1.5">{f.title}</h3>
                            <p className="text-xs text-white/35 leading-relaxed">{f.desc}</p>

                            {/* Bottom accent — draws in on view */}
                            <motion.div
                                className="absolute bottom-0 left-0 h-[2px] rounded-b-2xl"
                                style={{ background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)' }}
                                initial={{ scaleX: 0, transformOrigin: 'left' }}
                                animate={inView ? { scaleX: 1 } : {}}
                                transition={{ duration: 0.6, delay: 0.4 + i * 0.03 }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
