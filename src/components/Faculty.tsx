import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const faculty = [
    {
        name: 'Dr. Aakash Mehta',
        role: 'Physics — IIT Bombay Alumnus',
        bio: 'Former ISRO scientist. 18 years of JEE coaching with 3000+ IIT selections.',
        avatar: '👨‍🔬',
        rating: 4.9,
        students: '12K+',
        color: '#8b5cf6',
        tags: ['Mechanics', 'Optics', 'Modern Physics'],
    },
    {
        name: 'Dr. Priya Sharma',
        role: 'Biology — AIIMS Gold Medalist',
        bio: 'Ex-AIIMS doctor turned educator. Author of 5 best-selling NEET prep books.',
        avatar: '👩‍⚕️',
        rating: 4.95,
        students: '15K+',
        color: '#06b6d4',
        tags: ['Genetics', 'Physiology', 'Ecology'],
    },
    {
        name: 'Rahul Verma IAS',
        role: 'GS & Ethics — UPSC Rank 7',
        bio: 'Batch 2019 IAS officer. Mentored 500+ UPSC aspirants to the final list.',
        avatar: '👨‍💼',
        rating: 4.9,
        students: '8K+',
        color: '#f59e0b',
        tags: ['Polity', 'Essay', 'Ethics', 'Interview'],
    },
    {
        name: 'Neha Kapoor',
        role: 'Chemistry — NIT Trichy, PhD',
        bio: 'Researcher turned educator. Known for her unique "story-based" chemistry approach.',
        avatar: '👩‍🏫',
        rating: 4.8,
        students: '10K+',
        color: '#10b981',
        tags: ['Organic', 'Inorganic', 'Physical Chem'],
    },
];

export default function Faculty() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="faculty" ref={ref} className="relative py-32 overflow-hidden" style={{ background: '#0A0A0F' }}>
            <div
                className="absolute top-1/2 -translate-y-1/2 left-0 w-[400px] h-[400px] opacity-10 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.5) 0%, transparent 70%)' }}
            />

            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <div className="neon-tag mb-4 inline-block">Our Mentors</div>
                    <h2 className="section-title text-white mb-4">
                        Learn From{' '}
                        <span
                            style={{
                                background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            The Best
                        </span>
                    </h2>
                    <p className="text-white/40 max-w-xl mx-auto text-lg font-light">
                        Our faculty aren't just teachers—they're legends in their fields who've lived the journey you're on.
                    </p>
                </motion.div>

                {/* Faculty grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {faculty.map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 60, scale: 0.9 }}
                            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                            className="group relative glass rounded-3xl p-6 overflow-hidden card-hover"
                        >
                            {/* Hover glow bg */}
                            <div
                                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ background: `radial-gradient(circle at 50% -20%, ${member.color}15 0%, transparent 70%)` }}
                            />
                            <div
                                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ boxShadow: `inset 0 0 0 1px ${member.color}30` }}
                            />

                            {/* Avatar with glow ring */}
                            <div className="relative flex justify-center mb-5">
                                {/* Animated rotating gradient ring */}
                                <div className="relative w-20 h-20">
                                    <motion.div
                                        className="absolute inset-[-3px] rounded-full"
                                        style={{
                                            background: `conic-gradient(${member.color}, transparent, ${member.color})`,
                                        }}
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                    />
                                    <div className="absolute inset-[2px] rounded-full" style={{ background: '#0d0d18' }} />
                                    <div
                                        className="absolute inset-[6px] rounded-full flex items-center justify-center text-3xl"
                                        style={{
                                            background: `linear-gradient(135deg, ${member.color}30, ${member.color}10)`,
                                        }}
                                    >
                                        {member.avatar}
                                    </div>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="text-center">
                                <h3 className="text-base font-bold text-white mb-1">{member.name}</h3>
                                <p className="text-xs text-white/40 mb-3 font-medium">{member.role}</p>
                                <p className="text-xs text-white/30 leading-relaxed mb-4">{member.bio}</p>

                                {/* Stats */}
                                <div className="flex items-center justify-center gap-4 mb-4">
                                    <div className="text-center">
                                        <div className="text-sm font-bold" style={{ color: member.color }}>
                                            ⭐ {member.rating}
                                        </div>
                                        <div className="text-[10px] text-white/30">Rating</div>
                                    </div>
                                    <div className="w-px h-6 bg-white/10" />
                                    <div className="text-center">
                                        <div className="text-sm font-bold text-white">{member.students}</div>
                                        <div className="text-[10px] text-white/30">Students</div>
                                    </div>
                                </div>

                                {/* Tags */}
                                <div className="flex flex-wrap justify-center gap-1">
                                    {member.tags.map((tag, j) => (
                                        <span
                                            key={j}
                                            className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                                            style={{
                                                background: `${member.color}15`,
                                                border: `1px solid ${member.color}25`,
                                                color: member.color,
                                            }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
