import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(true); // Default to true to prevent hydration mismatch/initial load lag
  
  const mouseX = useSpring(0, { stiffness: 500, damping: 28 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 28 });
  
  // For the trailing effect
  const trailX = useSpring(0, { stiffness: 100, damping: 20 });
  const trailY = useSpring(0, { stiffness: 100, damping: 20 });

  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return; // Don't bind events on mobile

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      trailX.set(e.clientX);
      trailY.set(e.clientY);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') ||
        target.closest('a') ||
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

  if (isMobile) return null; // Don't render anything on mobile

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {/* Trailing Color Glow */}
      <motion.div
        style={{ x: trailX, y: trailY }}
        animate={{
          scale: isHovering ? 5 : 3,
          opacity: isHovering ? 0.4 : 0.15,
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-accent-purple blur-[60px] rounded-full mix-blend-screen"
      />

      {/* Secondary Trail (Blue) */}
      <motion.div
        style={{ x: trailX, y: trailY }}
        animate={{
          scale: isHovering ? 3 : 2,
          opacity: isHovering ? 0.3 : 0.1,
        }}
        transition={{ delay: 0.1 }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-accent-blue blur-[50px] rounded-full mix-blend-screen"
      />
      
      {/* Outer Ring */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: isClicked ? 0.8 : (isHovering ? 2.5 : 1),
          backgroundColor: isHovering ? 'rgba(168, 85, 247, 0.2)' : 'rgba(255, 255, 255, 0.05)',
          border: isHovering ? '2px solid rgba(168, 85, 247, 0.6)' : '1px solid rgba(255, 255, 255, 0.2)',
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full backdrop-blur-[2px]"
      />

      {/* Main Cursor Dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: isClicked ? 0.5 : 1,
          backgroundColor: isHovering ? '#A855F7' : '#FFFFFF',
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"
      />

      {/* Click Ripple Effect */}
      {isClicked && (
        <motion.div
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{ x: mouseX, y: mouseY }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 border-2 border-accent-purple rounded-full"
        />
      )}
    </div>
  );
}
