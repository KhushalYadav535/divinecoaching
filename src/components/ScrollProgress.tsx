import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 z-[100] h-[3px] origin-left"
            style={{
                scaleX,
                background: 'linear-gradient(90deg, #8b5cf6, #3b82f6, #06b6d4)',
                boxShadow: '0 0 10px rgba(139,92,246,0.8), 0 0 20px rgba(59,130,246,0.4)',
            }}
        />
    );
}
