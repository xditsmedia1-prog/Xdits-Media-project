import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const creators = [
  { name: 'Pilot Podcast', icon: '🎙️', logo: 'https://unavatar.io/youtube/PilotPodcast?fallback=https://ui-avatars.com/api/?name=Pilot+Podcast&background=a855f7&color=fff' },
  { name: 'Healthyy Podcast', icon: '🍎', logo: 'https://unavatar.io/youtube/HealthyPodcastOfficial?fallback=https://ui-avatars.com/api/?name=Healthyy+Podcast&background=3b82f6&color=fff' },
  { name: 'Pawan Sinha Guruji', icon: '🧘', logo: 'https://unavatar.io/youtube/PawanSinhaGuruji?fallback=https://ui-avatars.com/api/?name=Pawan+Sinha+Guruji&background=a855f7&color=fff' },
  { name: 'WedFM India', icon: '📻', logo: 'https://unavatar.io/youtube/WedFMIndia?fallback=https://ui-avatars.com/api/?name=WedFM+India&background=3b82f6&color=fff' },
  { name: 'The Tech Talk', icon: '💻', logo: 'https://ui-avatars.com/api/?name=The+Tech+Talk&background=a855f7&color=fff' },
  { name: 'Creative Canvas', icon: '🎨', logo: 'https://ui-avatars.com/api/?name=Creative+Canvas&background=3b82f6&color=fff' },
  { name: 'Insight Daily', icon: '💡', logo: 'https://ui-avatars.com/api/?name=Insight+Daily&background=a855f7&color=fff' },
  { name: 'Future Focus', icon: '🚀', logo: 'https://ui-avatars.com/api/?name=Future+Focus&background=10b981&color=fff' },
  { name: 'Global Voices', icon: '🌍', logo: 'https://ui-avatars.com/api/?name=Global+Voices&background=f59e0b&color=fff' },
  { name: 'Business Beat', icon: '📈', logo: 'https://ui-avatars.com/api/?name=Business+Beat&background=ec4899&color=fff' },
  { name: 'Cinema Scope', icon: '🎬', logo: 'https://ui-avatars.com/api/?name=Cinema+Scope&background=8b5cf6&color=fff' },
  { name: 'Urban Pulse', icon: '🏙️', logo: 'https://ui-avatars.com/api/?name=Urban+Pulse&background=06b6d4&color=fff' },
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
          Trusted by <span className="text-gradient-purple">Elite</span> Brands
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 max-w-2xl mx-auto text-xl leading-relaxed"
        >
          We power the post-production for the most influential brands in the digital landscape.
        </motion.p>
      </div>
      
      <div 
        className="flex flex-col space-y-16"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Row 1: Right to Left */}
        <div className="relative flex">
          <div className="flex space-x-16 whitespace-nowrap px-4 animate-marquee group-hover:[animation-play-state:paused]">
            {row1.map((creator, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.1, y: -10 }}
                className="flex flex-col items-center space-y-4 group/item cursor-pointer"
              >
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-white/10 group-hover/item:border-accent-purple transition-all duration-500 shadow-2xl bg-white flex items-center justify-center relative">
                    <img 
                      src={creator.logo} 
                      alt={creator.name} 
                      className="absolute inset-0 w-full h-full object-contain p-4 grayscale group-hover/item:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(creator.name)}&background=a855f7&color=fff`;
                      }}
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-accent-purple rounded-full p-2 border border-white/10 shadow-lg scale-0 group-hover/item:scale-100 transition-transform duration-300 z-10">
                    <span className="text-sm">{creator.icon}</span>
                  </div>
                </div>
                <span className="text-sm md:text-base font-bold text-gray-400 group-hover/item:text-white transition-colors tracking-wide uppercase">{creator.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Row 2: Left to Right */}
        <div className="relative flex">
          <div className="flex space-x-16 whitespace-nowrap px-4 animate-marquee-reverse group-hover:[animation-play-state:paused]">
            {row2.map((creator, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.1, y: -10 }}
                className="flex flex-col items-center space-y-4 group/item cursor-pointer"
              >
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-white/10 group-hover/item:border-accent-blue transition-all duration-500 shadow-2xl bg-white flex items-center justify-center relative">
                    <img 
                      src={creator.logo} 
                      alt={creator.name} 
                      className="absolute inset-0 w-full h-full object-contain p-4 grayscale group-hover/item:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(creator.name)}&background=3b82f6&color=fff`;
                      }}
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-accent-blue rounded-full p-2 border border-white/10 shadow-lg scale-0 group-hover/item:scale-100 transition-transform duration-300 z-10">
                    <span className="text-sm">{creator.icon}</span>
                  </div>
                </div>
                <span className="text-sm md:text-base font-bold text-gray-400 group-hover/item:text-white transition-colors tracking-wide uppercase">{creator.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
