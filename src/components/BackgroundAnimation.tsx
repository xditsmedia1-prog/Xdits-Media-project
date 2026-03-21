import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Scissors, Play, Square, Film, Layers, MousePointer2 } from 'lucide-react';
import { CONFIG } from '../config';

export default function BackgroundAnimation() {
  const faviconUrl = "https://lh3.googleusercontent.com/d/1KU5aWJRwmnUSiq8G9qrksvjG22nlqEoE";
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Large Favicon Background Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ 
          opacity: isMobile ? [0.01, 0.02, 0.01] : [0.02, 0.04, 0.02],
          scale: [0.8, 0.85, 0.8],
          rotate: [-10, -5, -10],
          y: [0, -30, 0]
        }}
        transition={{
          duration: isMobile ? 30 : 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[5%] -left-[10%] w-[70%] md:w-[50%] aspect-square opacity-[0.02] grayscale brightness-200 blur-[2px]"
      >
        <img 
          src={faviconUrl} 
          alt="" 
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.7, rotate: 15 }}
        animate={{ 
          opacity: isMobile ? [0.005, 0.015, 0.005] : [0.01, 0.03, 0.01],
          scale: [0.7, 0.75, 0.7],
          rotate: [15, 20, 15],
          y: [0, 40, 0]
        }}
        transition={{
          duration: isMobile ? 35 : 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-[10%] -right-[15%] w-[80%] md:w-[60%] aspect-square opacity-[0.01] grayscale brightness-200 blur-[4px]"
      >
        <img 
          src={faviconUrl} 
          alt="" 
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Large Blurred Blobs - Reduced to 1 for performance */}
      <motion.div
        animate={isMobile ? { opacity: [0.05, 0.1, 0.05] } : {
          x: [0, 50, -25, 0],
          y: [0, -50, 25, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-accent-purple/10 blur-[120px] rounded-full"
      />

      {/* Video Editing Elements: Floating Film Strips - Simplified */}
      <div className="absolute inset-0 opacity-[0.03]">
        <motion.div
          initial={{ x: -100, y: '30%', rotate: -5 }}
          animate={{ x: '110%' }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute h-12 border-y border-dashed border-white flex items-center space-x-4 px-4"
        >
          {[...Array(isMobile ? 4 : 8)].map((_, j) => (
            <div key={j} className="w-8 h-8 border border-white/20 rounded-sm flex items-center justify-center">
              <div className="w-4 h-2 bg-white/10 rounded-xs" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Floating UI Icons - Reduced count */}
      <div className="absolute inset-0 opacity-[0.02]">
        {[
          { Icon: Scissors, delay: 0 },
          { Icon: Play, delay: 10 },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: (20 + i * 40) + '%', 
              y: '110%', 
              rotate: 0 
            }}
            animate={{ 
              y: '-10%',
              rotate: 360
            }}
            transition={{
              duration: 50,
              repeat: Infinity,
              delay: item.delay,
              ease: "linear"
            }}
            className="absolute text-white"
          >
            <item.Icon size={30} />
          </motion.div>
        ))}
      </div>

      {/* Timeline Lines - Removed for performance */}

      {/* Scanline Effect */}
      <div className={`absolute inset-0 pointer-events-none opacity-[0.015] ${isMobile ? 'bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px]' : 'bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]'} z-50`}></div>

      {/* Moving Grid Overlay */}
      <motion.div 
        initial={{ y: 0 }}
        animate={{ y: isMobile ? -100 : -60 }}
        transition={{
          duration: isMobile ? 60 : 40,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 opacity-[0.02]" 
        style={{ 
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: isMobile ? '100px 100px' : '60px 60px',
          height: '200%'
        }}
      ></motion.div>

      {/* Flowing Timecodes & Data - Reduced */}
      <div className="absolute inset-0 overflow-hidden opacity-[0.03]">
        {[...Array(isMobile ? 1 : 2)].map((_, i) => (
          <motion.div
            key={`flow-${i}`}
            initial={{ x: '-20%', y: (30 + i * 40) + '%' }}
            animate={{ x: '120%' }}
            transition={{
              duration: 50 + i * 15,
              repeat: Infinity,
              ease: "linear",
              delay: i * 10
            }}
            className="absolute flex items-center space-x-8 whitespace-nowrap font-mono text-[10px] tracking-[0.2em] text-white/40"
          >
            <span>00:0{i}:45:12</span>
            <div className="w-24 h-[1px] bg-white/20" />
            <span>REC ●</span>
            <span>4K 60FPS</span>
            <span>LOG_V3</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
