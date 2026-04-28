import { useState, useEffect } from 'react';

export default function BackgroundAnimation() {
  const faviconUrl = "https://lh3.googleusercontent.com/d/1KU5aWJRwmnUSiq8G9qrksvjG22nlqEoE";
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Background colored layout */}
      <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-accent-purple/10 blur-[120px] rounded-full mix-blend-screen" />
      <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] bg-accent-blue/10 blur-[120px] rounded-full mix-blend-screen" />
      
      {/* Large Favicon Background Elements - Static on mobile, slow spin on desktop via CSS */}
      <div 
        className={`absolute top-[5%] -left-[10%] w-[70%] md:w-[50%] aspect-square opacity-[0.02] grayscale brightness-200 blur-[2px] ${!isMobile && 'animate-slow-spin-reverse'}`}
      >
        <img 
          src={faviconUrl} 
          alt="" 
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      <div 
        className={`absolute bottom-[10%] -right-[15%] w-[80%] md:w-[60%] aspect-square opacity-[0.01] grayscale brightness-200 blur-[4px] ${!isMobile && 'animate-slow-spin'}`}
      >
        <img 
          src={faviconUrl} 
          alt="" 
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.015] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-50"></div>
    </div>
  );
}
