import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const creators = [
  { name: 'Ranveer Allahbadia', icon: '🎙️', pfp: 'https://picsum.photos/seed/ranveer/100/100' },
  { name: 'Technical Guruji', icon: '📱', pfp: 'https://picsum.photos/seed/guruji/100/100' },
  { name: 'Flying Beast', icon: '✈️', pfp: 'https://picsum.photos/seed/flying/100/100' },
  { name: 'CarryMinati', icon: '🎮', pfp: 'https://picsum.photos/seed/carry/100/100' },
  { name: 'Bhuvan Bam', icon: '🎭', pfp: 'https://picsum.photos/seed/bb/100/100' },
  { name: 'Ankur Warikoo', icon: '📈', pfp: 'https://picsum.photos/seed/warikoo/100/100' },
  { name: 'Sandeep Maheshwari', icon: '💡', pfp: 'https://picsum.photos/seed/sandeep/100/100' },
  { name: 'Dhruv Rathee', icon: '🌍', pfp: 'https://picsum.photos/seed/dhruv/100/100' },
  { name: 'MostlySane', icon: '💁‍♀️', pfp: 'https://picsum.photos/seed/prajakta/100/100' },
  { name: 'Ashish Chanchlani', icon: '🎬', pfp: 'https://picsum.photos/seed/ashish/100/100' },
  { name: 'Mumbiker Nikhil', icon: '🏍️', pfp: 'https://picsum.photos/seed/nikhil/100/100' },
  { name: 'Naman Mathur', icon: '🔥', pfp: 'https://picsum.photos/seed/mortal/100/100' },
];

export default function CreatorCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const row1 = isMobile 
    ? [...creators.slice(0, 6), ...creators.slice(0, 6)] 
    : [...creators.slice(0, 6), ...creators.slice(0, 6), ...creators.slice(0, 6)];
  
  const row2 = isMobile
    ? [...creators.slice(6), ...creators.slice(6)]
    : [...creators.slice(6), ...creators.slice(6), ...creators.slice(6)];

  return (
    <div className="py-24 bg-secondary-bg/30 overflow-hidden border-y border-white/5 relative">
      {/* Background Glow for the section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent-purple/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 mb-20 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
        >
          Trusted by <span className="text-gradient-purple">Elite</span> Creators
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 max-w-2xl mx-auto text-xl leading-relaxed"
        >
          We power the post-production for the most influential voices in the digital landscape.
        </motion.p>
      </div>
      
      <div 
        className="flex flex-col space-y-16"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Row 1: Right to Left */}
        <div className="relative flex">
          <motion.div
            animate={{ x: isPaused ? 0 : [0, -1800] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
            className="flex space-x-16 whitespace-nowrap px-4"
          >
            {row1.map((creator, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.1, y: -10 }}
                className="flex flex-col items-center space-y-4 group cursor-pointer"
              >
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-accent-purple transition-all duration-500 shadow-2xl">
                    <img 
                      src={creator.pfp} 
                      alt={creator.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-accent-purple rounded-full p-2 border border-white/10 shadow-lg scale-0 group-hover:scale-100 transition-transform duration-300">
                    <span className="text-sm">{creator.icon}</span>
                  </div>
                </div>
                <span className="text-sm md:text-base font-bold text-gray-400 group-hover:text-white transition-colors tracking-wide uppercase">{creator.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Row 2: Left to Right */}
        <div className="relative flex">
          <motion.div
            animate={{ x: isPaused ? 0 : [-1800, 0] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 45,
                ease: "linear",
              },
            }}
            className="flex space-x-16 whitespace-nowrap px-4"
          >
            {row2.map((creator, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.1, y: -10 }}
                className="flex flex-col items-center space-y-4 group cursor-pointer"
              >
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-accent-blue transition-all duration-500 shadow-2xl">
                    <img 
                      src={creator.pfp} 
                      alt={creator.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-accent-blue rounded-full p-2 border border-white/10 shadow-lg scale-0 group-hover:scale-100 transition-transform duration-300">
                    <span className="text-sm">{creator.icon}</span>
                  </div>
                </div>
                <span className="text-sm md:text-base font-bold text-gray-400 group-hover:text-white transition-colors tracking-wide uppercase">{creator.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
