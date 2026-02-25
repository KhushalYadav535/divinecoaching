import { motion } from 'framer-motion';

const links = {
  Programs: ['Class 9th–12th', 'NEET & JEE', 'CUET & AIIMS', 'Police & Daroga', 'SSC & Railway', 'Bank & IBPS'],
  Exams: ['NDA', 'VITEEE', 'BITSAT', 'NEST', 'IAT', 'B.Pharma', 'Veterinary', 'Lekhpal'],
  Connect: ['About Us', 'Our Faculty', 'Results', 'Testimonials', 'Contact Us'],
};

const socials = [
  { icon: '🐦', label: 'Twitter', href: '#' },
  { icon: '📸', label: 'Instagram', href: '#' },
  { icon: '▶️', label: 'YouTube', href: '#' },
  { icon: '💬', label: 'WhatsApp', href: 'https://wa.me/917237879687' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#060609', borderTop: '1px solid rgba(139,92,246,0.1)' }}>
      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', boxShadow: '0 0 20px rgba(139,92,246,0.4)' }}>
                ✨
              </div>
              <div>
                <div className="text-xl font-black gradient-text" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>DIVINE</div>
                <div className="text-[10px] text-white/30 tracking-[0.15em]">COACHING INSTITUTE</div>
              </div>
            </div>

            <p className="text-sm text-white/30 leading-relaxed mb-4 max-w-xs">
              India's trusted coaching institute for school boards, NEET, JEE, and all Government exams. Excellence since 15+ years.
            </p>

            {/* Address */}
            <div className="glass rounded-xl p-4 mb-5" style={{ border: '1px solid rgba(139,92,246,0.15)' }}>
              <div className="flex items-start gap-3">
                <span className="text-lg shrink-0 mt-0.5">📍</span>
                <div>
                  <div className="text-xs font-bold text-purple-400 mb-1 tracking-widest uppercase">Address / पता</div>
                  <div className="text-sm text-white/50 leading-relaxed">
                    अष्टभुजा गेट के अन्दर<br />
                    दशमी बाग (गुरुकुलम), <span className="text-white/70 font-medium">जंघई</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone numbers */}
            <div className="space-y-2 mb-5">
              <a href="tel:7237879687" className="flex items-center gap-3 text-green-400 hover:text-green-300 transition-colors group">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: 'rgba(37,211,102,0.15)', border: '1px solid rgba(37,211,102,0.3)' }}>📞</div>
                <span className="text-sm font-semibold">7237879687</span>
                <span className="text-xs text-white/20 group-hover:text-white/40 transition-colors">Call / WhatsApp</span>
              </a>
              <a href="tel:6388183766" className="flex items-center gap-3 text-green-400 hover:text-green-300 transition-colors group">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: 'rgba(37,211,102,0.15)', border: '1px solid rgba(37,211,102,0.3)' }}>📱</div>
                <span className="text-sm font-semibold">6388183766</span>
                <span className="text-xs text-white/20 group-hover:text-white/40 transition-colors">Alternate</span>
              </a>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socials.map((s, i) => (
                <motion.a key={i} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={s.label}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-base"
                  style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                  whileHover={{ scale: 1.1, borderColor: 'rgba(139,92,246,0.4)', boxShadow: '0 0 15px rgba(139,92,246,0.2)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-xs font-bold tracking-widest text-white/50 mb-4 uppercase" style={{ letterSpacing: '0.15em' }}>
                {title}
              </h4>
              <ul className="space-y-3">
                {items.map((item, i) => (
                  <li key={i}>
                    <a href="#courses" className="text-sm text-white/30 hover:text-white transition-colors duration-300 flex items-center gap-2 group">
                      <span className="w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }} />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-xs text-white/20">
            © 2025 Divine Coaching Institute, जंघई. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="tel:7237879687" className="text-xs text-green-400/60 hover:text-green-400 transition-colors">📞 7237879687</a>
            <span className="text-white/10">|</span>
            <a href="tel:6388183766" className="text-xs text-green-400/60 hover:text-green-400 transition-colors">📞 6388183766</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
