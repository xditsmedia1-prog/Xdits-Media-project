import { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const mouseX = useSpring(0, { stiffness: 600, damping: 32 });
  const mouseY = useSpring(0, { stiffness: 600, damping: 32 });

  const trailX = useSpring(0, { stiffness: 140, damping: 24 });
  const trailY = useSpring(0, { stiffness: 140, damping: 24 });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      trailX.set(e.clientX);
      trailY.set(e.clientY);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'VIDEO' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('.cursor-pointer') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, trailX, trailY, isMobile]);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {/* Ambient Violet Glow Trail */}
      <motion.div
        style={{ x: trailX, y: trailY }}
        animate={{
          scale: isHovering ? 3.8 : 2.2,
          opacity: isHovering ? 0.32 : 0.14,
        }}
        transition={{ duration: 0.2 }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-violet-500 blur-[55px] rounded-full mix-blend-screen"
      />

      {/* Secondary Warm Amber Glow Trail */}
      <motion.div
        style={{ x: trailX, y: trailY }}
        animate={{
          scale: isHovering ? 2.5 : 1.5,
          opacity: isHovering ? 0.22 : 0.08,
        }}
        transition={{ duration: 0.25 }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-amber-400 blur-[45px] rounded-full mix-blend-screen"
      />

      {/* Interactive Outer Hover Ring */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: isClicked ? 0.85 : isHovering ? 1.85 : 1,
          backgroundColor: isHovering
            ? 'rgba(139, 92, 246, 0.18)'
            : 'rgba(255, 255, 255, 0.04)',
          borderColor: isHovering
            ? 'rgba(167, 139, 250, 0.75)'
            : 'rgba(255, 255, 255, 0.22)',
        }}
        transition={{ duration: 0.15 }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border backdrop-blur-[1px]"
      />

      {/* Center Precision Dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: isClicked ? 0.5 : isHovering ? 1.3 : 1,
          backgroundColor: isHovering ? '#a78bfa' : '#ffffff',
        }}
        transition={{ duration: 0.1 }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full shadow-[0_0_10px_rgba(167,139,250,0.8)]"
      />
    </div>
  );
}
