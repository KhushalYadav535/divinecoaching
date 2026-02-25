import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const courses = [
  {
    icon: '📚',
    title: 'Class 9th – 12th',
    subtitle: 'Hindi & English Medium',
    description: 'Comprehensive board preparation for 9th, 10th, 11th & 12th. Strong foundation in all subjects with regular tests and practice sessions.',
    duration: 'Full Year',
    lectures: 'Daily Classes',
    students: '8,000+',
    badge: '🆕 New Batch',
    badgeColor: '#10b981',
    price: '₹ Call for Fee',
    features: ['Hindi & English Medium', 'All Subjects Covered', 'Regular Practice Tests', 'Board Exam Focus'],
    gradient: 'from-emerald-600/20 via-teal-600/10 to-transparent',
  },
  {
    icon: '⚗️',
    title: 'NEET & JEE',
    subtitle: 'Medical & Engineering Entrance',
    description: 'Complete coaching for NEET, JEE Main & Advanced, CUET, AIIMS & State Nursing, ICAR AIEEA, B.Pharma, Veterinary, IAT, NEST, VITEEE, BITSAT.',
    duration: '1–2 Years',
    lectures: '1000+ Lectures',
    students: '15,000+',
    badge: '⭐ Most Popular',
    badgeColor: '#8b5cf6',
    price: '₹ Call for Fee',
    features: ['NEET • JEE Main & Advanced', 'CUET • AIIMS • State Nursing', 'ICAR AIEEA • B.Pharma • Vet', 'IAT • NEST • NDA • VITEEE • BITSAT'],
    gradient: 'from-purple-600/20 via-blue-600/10 to-transparent',
  },
  {
    icon: '🏛️',
    title: 'Police, दरोगा, लेखपाल',
    subtitle: 'Government & State Exams',
    description: 'Targeted preparation for Police, SI/दरोगा, Lekhpal, SSC, Railway, Bank, NDA & all One Day Exams. New batch starting 9th March.',
    duration: '6–12 Months',
    lectures: '600+ Lectures',
    students: '10,000+',
    badge: '🔥 9 March Batch',
    badgeColor: '#f59e0b',
    price: '₹ Call for Fee',
    features: ['Police • SI / दरोगा', 'लेखपाल • NDA', 'SSC • Railway • Bank', 'सभी One Day Exams'],
    gradient: 'from-amber-600/20 via-orange-600/10 to-transparent',
  },
  {
    icon: '🏦',
    title: 'Bank & SSC',
    subtitle: 'Banking & Staff Selection',
    description: 'Intensive coaching for IBPS PO/Clerk, SBI, RRB, SSC CGL/CHSL, SSC MTS and all banking exams with mock tests and current affairs.',
    duration: '4–8 Months',
    lectures: '400+ Lectures',
    students: '5,000+',
    badge: '✨ Running',
    badgeColor: '#06b6d4',
    price: '₹ Call for Fee',
    features: ['IBPS PO / Clerk', 'SBI • RRB • RRC', 'SSC CGL • CHSL • MTS', 'Current Affairs Daily'],
    gradient: 'from-cyan-600/20 via-blue-600/10 to-transparent',
  },
];

export default function Courses() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="courses"
      ref={ref}
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0A0F 0%, #0d0820 50%, #0A0A0F 100%)' }}
    >
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-10 pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.5) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="neon-tag-cyan mb-4 inline-block">Our Programs</div>
          <h2 className="section-title text-white mb-4">
            Choose Your{' '}
            <span style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Path
            </span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg font-light">
            From school boards to NEET, JEE, Government jobs — DIVINE covers every dream.
          </p>
        </motion.div>

        {/* Course grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course, i) => (
            <CourseCard key={i} course={course} index={i} inView={inView} />
          ))}
        </div>

        {/* All exams banner */}
        <motion.div
          className="mt-10 glass rounded-2xl p-6 text-center"
          style={{ border: '1px solid rgba(139,92,246,0.2)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm text-white/50 mb-3 font-medium">We also prepare for:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['CUET', 'AIIMS', 'State Nursing', 'ICAR AIEEA', 'B.Pharma', 'Veterinary', 'IAT', 'NEST', 'NDA', 'VITEEE', 'BITSAT', 'IBPS PO', 'SBI Clerk', 'RRB NTPC', 'SSC CGL', 'SSC CHSL', 'UP Police', 'दरोगा SI', 'लेखपाल', 'Lekhpal', 'RRC Group D'].map((tag, i) => (
              <span key={i} className="neon-tag">{tag}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CourseCard({ course, index, inView }: { course: (typeof courses)[0]; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `perspective(1200px) rotateX(${(-y / rect.height) * 8}deg) rotateY(${(x / rect.width) * 8}deg) translateZ(8px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.1s ease' }}
      className="group relative rounded-3xl overflow-hidden glass cursor-default"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: `0 0 0 1px ${course.badgeColor}30, 0 0 60px ${course.badgeColor}10` }} />

      <div className="relative p-7">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110" style={{ background: `linear-gradient(135deg, ${course.badgeColor}30, ${course.badgeColor}10)`, border: `1px solid ${course.badgeColor}30` }}>
              {course.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{course.title}</h3>
              <p className="text-xs text-white/40 font-medium">{course.subtitle}</p>
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-full text-xs font-bold shrink-0" style={{ background: `${course.badgeColor}20`, border: `1px solid ${course.badgeColor}40`, color: course.badgeColor }}>
            {course.badge}
          </div>
        </div>

        <p className="text-sm text-white/40 leading-relaxed mb-5">{course.description}</p>

        <div className="flex items-center gap-4 mb-5">
          {[{ label: 'Duration', value: course.duration }, { label: 'Classes', value: course.lectures }, { label: 'Students', value: course.students }].map((stat, i) => (
            <div key={i} className="text-center flex-1 py-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <div className="text-sm font-bold text-white">{stat.value}</div>
              <div className="text-[10px] text-white/30">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 mb-6">
          {course.features.map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-white/50">
              <span style={{ color: course.badgeColor }}>✓</span>
              {f}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-white/30 mb-0.5">Fee Structure</div>
            <div className="text-base font-bold text-white/70">{course.price}</div>
          </div>
          <motion.a
            href="tel:7237879687"
            className="px-5 py-2.5 rounded-full text-sm font-bold text-white flex items-center gap-2"
            style={{ background: `linear-gradient(135deg, ${course.badgeColor}, ${course.badgeColor}aa)`, boxShadow: `0 0 20px ${course.badgeColor}40` }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            📞 Enquire
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
