import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

function useCountdown(targetDate: Date) {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    useEffect(() => {
        const calc = () => {
            const diff = targetDate.getTime() - Date.now();
            if (diff <= 0) return;
            setTimeLeft({
                days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((diff / (1000 * 60)) % 60),
                seconds: Math.floor((diff / 1000) % 60),
            });
        };
        calc();
        const t = setInterval(calc, 1000);
        return () => clearInterval(t);
    }, [targetDate]);
    return timeLeft;
}

// Deadline: 9 March 2026
const deadline = new Date('2026-03-09T00:00:00');

export default function CTA() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    const timeLeft = useCountdown(deadline);

    return (
        <section id="contact" ref={ref} className="relative py-32 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0d0820 0%, #0A0A0F 100%)' }}>
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(139,92,246,0.12) 0%, transparent 70%)' }} />
                {[...Array(3)].map((_, i) => (
                    <motion.div key={i} className="absolute inset-x-0 h-px opacity-20" style={{ top: `${30 + i * 20}%`, background: 'linear-gradient(90deg, transparent, #8b5cf6, transparent)' }}
                        animate={{ opacity: [0.1, 0.4, 0.1], scaleX: [0.5, 1, 0.5] }} transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.8 }} />
                ))}
            </div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                {/* Urgency badge */}
                <motion.div className="flex justify-center mb-8" initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}>
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full" style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', boxShadow: '0 0 20px rgba(239,68,68,0.2)' }}>
                        <motion.span className="w-2.5 h-2.5 rounded-full bg-red-400" animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1, repeat: Infinity }} />
                        <span className="text-sm font-bold text-red-400 tracking-wide">🔥 नई बैच 9 मार्च से — सीमित सीटें शेष हैं!</span>
                    </div>
                </motion.div>

                {/* Heading */}
                <motion.h2 className="section-title text-white mb-6" initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}>
                    अपना{' '}
                    <span style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                        सपना पूरा करें
                    </span>
                    <br /><span className="text-3xl md:text-4xl">DIVINE के साथ</span>
                </motion.h2>

                <motion.p className="text-xl text-white/40 font-light mb-10 max-w-xl mx-auto" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
                    Join India's most trusted coaching institute. Seats are limited — your competitors are already enrolling.
                </motion.p>

                {/* Countdown */}
                <motion.div className="flex items-center justify-center gap-4 mb-12" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }}>
                    {[{ val: timeLeft.days, label: 'Days' }, { val: timeLeft.hours, label: 'Hours' }, { val: timeLeft.minutes, label: 'Mins' }, { val: timeLeft.seconds, label: 'Secs' }].map((item, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <div className="text-center glass rounded-2xl px-5 py-4" style={{ border: '1px solid rgba(139,92,246,0.3)', minWidth: '72px' }}>
                                <div className="text-3xl font-black tabular-nums" style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontFamily: "'Space Grotesk', sans-serif" }}>
                                    {String(item.val).padStart(2, '0')}
                                </div>
                                <div className="text-[10px] text-white/30 font-medium tracking-widest mt-1">{item.label}</div>
                            </div>
                            {i < 3 && <span className="text-2xl font-bold text-purple-500 opacity-60">:</span>}
                        </div>
                    ))}
                </motion.div>

                {/* Contact info */}
                <motion.div className="glass rounded-3xl p-8 mb-8" style={{ border: '1px solid rgba(139,92,246,0.2)' }} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.45 }}>
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center justify-center gap-2">
                        <span>📍</span> Contact & Location
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Phone 1 */}
                        <motion.a href="tel:7237879687" className="flex flex-col items-center gap-3 p-4 rounded-2xl glass-hover group cursor-pointer" style={{ border: '1px solid rgba(255,255,255,0.05)' }} whileHover={{ scale: 1.04 }}>
                            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl" style={{ background: 'rgba(37,211,102,0.2)', border: '1px solid rgba(37,211,102,0.4)' }}>📞</div>
                            <div>
                                <div className="text-xs text-white/40 mb-1">Call / WhatsApp</div>
                                <div className="text-lg font-bold text-green-400">7237879687</div>
                            </div>
                        </motion.a>

                        {/* Phone 2 */}
                        <motion.a href="tel:6388183766" className="flex flex-col items-center gap-3 p-4 rounded-2xl glass-hover group cursor-pointer" style={{ border: '1px solid rgba(255,255,255,0.05)' }} whileHover={{ scale: 1.04 }}>
                            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl" style={{ background: 'rgba(37,211,102,0.2)', border: '1px solid rgba(37,211,102,0.4)' }}>📱</div>
                            <div>
                                <div className="text-xs text-white/40 mb-1">Alternate Number</div>
                                <div className="text-lg font-bold text-green-400">6388183766</div>
                            </div>
                        </motion.a>

                        {/* Address */}
                        <div className="flex flex-col items-center gap-3 p-4 rounded-2xl" style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl" style={{ background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.4)' }}>🏫</div>
                            <div className="text-center">
                                <div className="text-xs text-white/40 mb-1">Address / पता</div>
                                <div className="text-sm font-semibold text-white/80 leading-relaxed">
                                    अष्टभुजा गेट के अन्दर<br />
                                    दशमी बाग (गुरुकुलम),<br />
                                    <span className="text-purple-400">जंघई</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* CTA buttons */}
                <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}>
                    <motion.a
                        href="tel:7237879687"
                        id="enroll-now-cta"
                        className="group relative flex items-center gap-3 px-10 py-5 rounded-full text-lg font-bold text-white btn-neon overflow-hidden"
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <span className="relative z-10">📞 Call Now to Enroll</span>
                        <motion.div className="absolute inset-0 rounded-full border-2 border-purple-400/30" animate={{ scale: [1, 1.15], opacity: [0.4, 0] }} transition={{ duration: 2, repeat: Infinity }} />
                    </motion.a>

                    <motion.a
                        href={`https://wa.me/917237879687?text=${encodeURIComponent('Hello, I want to know about admission in Divine Coaching Institute')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-8 py-4 rounded-full text-base font-semibold text-white btn-ghost-neon"
                        whileHover={{ scale: 1.04 }}
                    >
                        <span>💬</span>
                        <span>WhatsApp करें</span>
                    </motion.a>
                </motion.div>

                {/* Trust badges */}
                <motion.div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/30" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}>
                    {['✅ Experienced Faculty', '✅ Regular Tests', '✅ Doubt Sessions', '✅ Affordable Fees'].map((item, i) => (
                        <span key={i} className="flex items-center gap-1.5 font-medium text-white/40">{item}</span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
