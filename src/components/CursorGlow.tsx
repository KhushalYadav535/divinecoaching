import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CursorGlow() {
    const [isVisible, setIsVisible] = useState(false);
    const [clicking, setClicking] = useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
    const glowX = useSpring(mouseX, { damping: 30, stiffness: 150 });
    const glowY = useSpring(mouseY, { damping: 30, stiffness: 150 });
    const dotX = useSpring(mouseX, { damping: 10, stiffness: 400 });
    const dotY = useSpring(mouseY, { damping: 10, stiffness: 400 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            setIsVisible(true);
        };
        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseDown = () => setClicking(true);
        const handleMouseUp = () => setClicking(false);

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [mouseX, mouseY, springConfig]);

    if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

    return (
        <>
            {/* Large glow orb */}
            <motion.div
                className="pointer-events-none fixed z-[9998] rounded-full"
                style={{
                    width: clicking ? 60 : 40,
                    height: clicking ? 60 : 40,
                    x: glowX,
                    y: glowY,
                    translateX: '-50%',
                    translateY: '-50%',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(59,130,246,0.15) 50%, transparent 70%)',
                    filter: 'blur(8px)',
                    opacity: isVisible ? 1 : 0,
                    transition: 'width 0.2s, height 0.2s, opacity 0.2s',
                }}
            />
            {/* Small precise dot */}
            <motion.div
                className="pointer-events-none fixed z-[9999] rounded-full"
                style={{
                    width: 8,
                    height: 8,
                    x: dotX,
                    y: dotY,
                    translateX: '-50%',
                    translateY: '-50%',
                    background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                    boxShadow: '0 0 10px rgba(139,92,246,0.8)',
                    opacity: isVisible ? 1 : 0,
                    scale: clicking ? 0.5 : 1,
                    transition: 'opacity 0.2s',
                }}
            />
        </>
    );
}
