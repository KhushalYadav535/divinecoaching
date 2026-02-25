import { motion } from 'framer-motion';

const items = [
    '⚡ NEET 2025', '🏆 JEE Advanced', '🎯 UPSC CSE', '📚 Class 9–12',
    '🚀 Police Bharti', '💡 SSC CGL', '🏦 IBPS PO', '🚂 Railway RRB',
    '🧬 AIIMS MBBS', '🎓 CUET', '⚔️ NDA', '📊 BITSAT', '🌟 VITEEE',
    '🔬 B.Pharma', '🐄 Veterinary', '🏛️ लेखपाल', '🪖 दरोगा SI', '🏫 10th Board',
];

export default function MarqueeStrip() {
    return (
        <div className="relative overflow-hidden py-4" style={{ background: 'rgba(139,92,246,0.06)', borderTop: '1px solid rgba(139,92,246,0.12)', borderBottom: '1px solid rgba(139,92,246,0.12)' }}>
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 z-10" style={{ background: 'linear-gradient(90deg, #0A0A0F, transparent)' }} />
            <div className="absolute right-0 top-0 bottom-0 w-24 z-10" style={{ background: 'linear-gradient(-90deg, #0A0A0F, transparent)' }} />

            {/* Row 1 — left scroll */}
            <motion.div
                className="flex items-center gap-8 whitespace-nowrap mb-3"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            >
                {[...items, ...items].map((item, i) => (
                    <span key={i} className="flex items-center gap-2 text-sm font-semibold text-white/50 shrink-0">
                        <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}
                        />
                        {item}
                    </span>
                ))}
            </motion.div>

            {/* Row 2 — right scroll */}
            <motion.div
                className="flex items-center gap-8 whitespace-nowrap"
                animate={{ x: ['-50%', '0%'] }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
                {[...items.reverse(), ...items].map((item, i) => (
                    <span key={i} className="flex items-center gap-2 text-sm font-semibold text-white/30 shrink-0">
                        <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
                        />
                        {item}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
