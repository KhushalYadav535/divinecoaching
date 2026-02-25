import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform } from 'framer-motion';

const features = [
    { icon: '🤖', title: 'AI-Powered Learning', description: 'Personalized study plans crafted by AI. Adapts to your pace, strengths, and weaknesses in real time.', color: '#8b5cf6', stat: '3x faster' },
    { icon: '🧑‍🏫', title: 'World-Class Faculty', description: 'Learn from IITians, doctors, and UPSC toppers. Expert mentors with decades of experience.', color: '#3b82f6', stat: '500+ experts' },
    { icon: '📊', title: 'Real-Time Analytics', description: 'Track your performance with advanced dashboards. Know exactly where you stand vs. the competition.', color: '#06b6d4', stat: 'Live tracking' },
    { icon: '🎯', title: '100% Result Focus', description: '98% of our students crack their target exam. Our proven methodology leaves nothing to chance.', color: '#10b981', stat: '98% rate' },
    { icon: '🌐', title: 'Anytime, Anywhere', description: 'Study from any device, any location. Access 10,000+ recorded lectures and live sessions.', color: '#f59e0b', stat: '10K+ videos' },
    { icon: '🔒', title: 'Doubt Resolution 24/7', description: 'Never get stuck. Our doubt engine connects you to an expert within 60 seconds, round the clock.', color: '#ec4899', stat: '< 60s reply' },
];

// Magnetic button hook
function useMagnetic(strength = 0.3) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        x.set((e.clientX - cx) * strength);
        y.set((e.clientY - cy) * strength);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return { x, y, handleMouseMove, handleMouseLeave };
}

export default function WhyChooseUs() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="why-us" ref={ref} className="relative py-32 overflow-hidden" style={{ background: '#0A0A0F' }}>
            {/* Animated blob bg */}
            <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] opacity-15 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.6) 0%, transparent 70%)' }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Animated grid */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(rgba(139,92,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,1) 1px, transparent 1px)',
                    backgroundSize: '50px 50px',
                }}
            />

            <div className="max-w-7xl mx-auto px-6">
                {/* Animated header */}
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 60 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}>
                    <motion.div className="neon-tag mb-4 inline-block" initial={{ opacity: 0, scale: 0.5 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}>
                        Why DIVINE?
                    </motion.div>
                    <h2 className="section-title text-white mb-4">
                        {'Built for '.split('').map((char, i) => (
                            <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + i * 0.03 }}>
                                {char === ' ' ? '\u00a0' : char}
                            </motion.span>
                        ))}
                        <span style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                            {' Champions'.split('').map((char, i) => (
                                <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6 + i * 0.04 }}>
                                    {char === ' ' ? '\u00a0' : char}
                                </motion.span>
                            ))}
                        </span>
                    </h2>
                    <motion.p className="text-white/40 max-w-xl mx-auto text-lg font-light" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1.0 }}>
                        We don't just teach — we transform. Every feature engineered for your success.
                    </motion.p>
                </motion.div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feat, i) => (
                        <FeatureCard key={i} feature={feat} index={i} inView={inView} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function FeatureCard({ feature, index, inView }: { feature: (typeof features)[0]; index: number; inView: boolean }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [hovered, setHovered] = useState(false);
    const { x, y, handleMouseMove, handleMouseLeave: magLeave } = useMagnetic(0.15);

    const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const rx = e.clientX - rect.left - rect.width / 2;
        const ry = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `perspective(1000px) rotateX(${(-ry / rect.height) * 15}deg) rotateY(${(rx / rect.width) * 15}deg) translateZ(15px)`;
    };

    const handleLeave = () => {
        if (cardRef.current) cardRef.current.style.transform = '';
        setHovered(false);
        magLeave();
    };

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 80, scale: 0.85, rotateX: 15 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 0.7, delay: index * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
            onMouseMove={(e) => { handleTilt(e); setHovered(true); }}
            onMouseLeave={handleLeave}
            style={{ transition: 'transform 0.15s ease', transformStyle: 'preserve-3d' }}
            className="group relative rounded-2xl p-6 glass overflow-hidden cursor-default"
        >
            {/* Animated shimmer on hover */}
            {hovered && (
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%)',
                        backgroundSize: '200% 100%',
                    }}
                    animate={{ backgroundPosition: ['-100% 0', '200% 0'] }}
                    transition={{ duration: 0.7, ease: 'easeInOut' }}
                />
            )}

            {/* Hover glow backdrop */}
            <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                animate={hovered ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ background: `radial-gradient(circle at 50% 0%, ${feature.color}18 0%, transparent 70%)`, boxShadow: `inset 0 0 0 1px ${feature.color}35` }}
            />

            {/* Floating particles on hover */}
            {hovered && [...Array(4)].map((_, pi) => (
                <motion.div
                    key={pi}
                    className="absolute w-1 h-1 rounded-full pointer-events-none"
                    style={{ background: feature.color, left: `${20 + pi * 20}%`, bottom: '10%' }}
                    animate={{ y: [-0, -60], opacity: [1, 0], scale: [1, 0.3] }}
                    transition={{ duration: 1 + pi * 0.2, delay: pi * 0.1, ease: 'easeOut' }}
                />
            ))}

            {/* Icon with bounce */}
            <motion.div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                style={{ background: `linear-gradient(135deg, ${feature.color}25, ${feature.color}08)`, border: `1px solid ${feature.color}30` }}
                animate={hovered ? { scale: 1.15, rotate: [0, -8, 8, 0] } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.4, type: 'spring', stiffness: 250 }}
            >
                {feature.icon}
            </motion.div>

            {/* Stat badge */}
            <motion.div
                className="absolute top-4 right-4 px-2 py-1 rounded-full text-[9px] font-bold"
                style={{ background: `${feature.color}20`, border: `1px solid ${feature.color}40`, color: feature.color }}
                animate={hovered ? { scale: 1.1, y: -2 } : { scale: 1, y: 0 }}
            >
                {feature.stat}
            </motion.div>

            <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
            <p className="text-sm text-white/40 leading-relaxed group-hover:text-white/60 transition-colors duration-300">{feature.description}</p>

            {/* Animated bottom arrow */}
            <motion.div
                className="mt-5 flex items-center gap-2 text-xs font-semibold"
                style={{ color: feature.color }}
                animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
            >
                <span>Explore</span>
                <motion.span animate={hovered ? { x: [0, 4, 0] } : {}} transition={{ duration: 0.6, repeat: Infinity }}>→</motion.span>
            </motion.div>
        </motion.div>
    );
}
