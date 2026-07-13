import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Zap, Target, Diamond, Film, Video, Camera, Play, ArrowRight, ChevronDown, Plus, Minus } from 'lucide-react';
import CreatorCarousel from '../components/ClientCarousel';
import Testimonials from '../components/Testimonials';
import Typewriter from '../components/Typewriter';

const adjectives = [
  "Cinematic Precision",
  "Viral Impact",
  "Strategic Growth",
  "Creative Excellence",
  "Visual Storytelling",
  "Dynamic Engagement",
  "Global Reach",
  "Bespoke Artistry",
  "Unrivaled Quality"
];

const faqs = [
  {
    question: "How quickly will I see results?",
    answer: "Our clients typically see a massive spike in engagement and authority within the first 30 to 60 days of implementing our tailored personal branding strategies."
  },
  {
    question: "Do you offer full-service brand management?",
    answer: "Absolutely! Most of our clients are on monthly retainers. We handle everything from content strategy to post-production and distribution."
  },
  {
    question: "What does your personal branding process look like?",
    answer: "We start with a deep dive into your unique value proposition, then craft a tailored content strategy, followed by high-end production and strategic distribution across all major platforms."
  },
  {
    question: "Do you manage the content creation?",
    answer: "Yes, we handle the entire pipeline. We analyze your audience data, script hooks, direct production, and edit the final assets to maximize your brand's impact."
  }
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const featuresRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: featuresRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const springLineHeight = useSpring(lineHeight, { stiffness: 100, damping: 30 });

  return (
    <div className="pt-16 md:pt-20 overflow-x-hidden relative">
      {/* Hero Section */}
      <section className="min-h-[calc(100vh-80px)] flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 md:py-12 lg:py-0 gap-8 md:gap-12">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 mb-4 md:mb-6 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple text-[10px] md:text-sm font-semibold tracking-wide uppercase"
          >
            Elite Personal Branding Agency
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-5xl xl:text-6xl font-extrabold mb-6 md:mb-8 leading-[1.1] tracking-tight min-h-[4em] sm:min-h-[3em] lg:min-h-[auto]"
          >
            Elevate Your <span className="text-gradient-purple">Brand</span> with{" "}
            <span className="block lg:inline relative">
              <Typewriter words={adjectives} className="text-gradient-blue" />
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-xl text-gray-400 mb-8 md:mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            We don't just build audiences; we build empires. From high energy podcasts to viral short form content, our personal branding strategies power the world's top creators and founders.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 md:space-x-6"
          >
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }} 
              whileTap={{ scale: 0.95 }}
              className="relative group w-full sm:w-auto"
            >
              <Link
                to="/portfolio"
                className="relative px-8 md:px-10 py-4 md:py-5 bg-accent-purple rounded-xl md:rounded-2xl font-bold text-base md:text-lg flex items-center justify-center space-x-2 overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition-shadow duration-500"
              >
                <span className="relative z-10">Explore Our Work</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                />
              </Link>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }} 
              whileTap={{ scale: 0.95 }}
              className="relative group w-full sm:w-auto"
            >
              <Link
                to="/contact"
                className="px-8 md:px-10 py-4 md:py-5 border border-white/10 bg-white/5 backdrop-blur-md rounded-xl md:rounded-2xl font-bold text-base md:text-lg hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center space-x-2 group"
              >
                <span className="group-hover:text-accent-purple transition-colors">Book a Call</span>
                <div className="w-2 h-2 bg-accent-purple rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="flex-1 relative w-full max-w-2xl mt-8 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative z-10 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-white/10 bg-secondary-bg shadow-2xl group"
          >
            <div className="aspect-video bg-linear-to-br from-accent-purple/20 to-accent-blue/20 flex items-center justify-center cursor-pointer">
              <motion.div 
                whileHover={{ scale: 1.2, rotate: 90 }}
                className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center text-black shadow-xl z-20"
              >
                <Play fill="currentColor" size={28} />
              </motion.div>
              <img 
                src="https://picsum.photos/seed/editing/800/450" 
                alt="Showreel Preview" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </motion.div>
          
          {/* Floating elements */}
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 z-20 p-4 md:p-6 bg-secondary-bg border border-white/10 rounded-xl md:rounded-2xl shadow-xl backdrop-blur-md hidden sm:block"
          >
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-accent-purple/20 rounded-lg">
                <Zap className="text-accent-purple" size={18} />
              </div>
              <div>
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Growth Rate</div>
                <div className="text-xs md:text-sm font-bold">Exponential</div>
              </div>
            </div>
          </motion.div>

          {/* New Floating Cards */}
          <motion.div
            animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -top-10 -right-6 z-20 p-3 md:p-4 bg-secondary-bg/80 border border-white/10 rounded-xl md:rounded-2xl shadow-xl backdrop-blur-md hidden md:block"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <Target className="text-green-500" size={14} />
              </div>
              <div>
                <div className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Retention</div>
                <div className="text-xs font-bold text-green-500">+85% Avg</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 25, 0], x: [0, -15, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute top-1/2 -right-12 z-0 p-2 bg-secondary-bg/40 border border-white/5 rounded-xl shadow-2xl backdrop-blur-sm hidden lg:block transform -translate-y-1/2"
          >
            <div className="w-32 h-20 rounded-lg overflow-hidden relative group">
              <img src="https://picsum.photos/seed/vlog/200/120" alt="Thumbnail" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" loading="lazy" />
              <div className="absolute inset-0 bg-accent-purple/20 flex items-center justify-center">
                <Play size={16} className="text-white opacity-60" />
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-12 -right-4 z-10 p-4 bg-secondary-bg/90 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-md hidden sm:block"
          >
            <div className="flex flex-col items-center">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Total Views</div>
              <div className="text-xl font-black text-gradient-purple">550M+</div>
            </div>
          </motion.div>

          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent-purple/10 blur-[80px] md:blur-[120px] rounded-full -z-10"></div>
        </div>
      </section>

      {/* Creator Carousel */}
      <CreatorCarousel />

      {/* Features Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
        <div ref={featuresRef} className="absolute inset-0 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-accent-purple/5 blur-[100px] md:blur-[150px] rounded-full -z-10"></div>
        
        {/* Connected Wavy Dotted Line Animation */}
        <div className="absolute left-1/2 top-0 bottom-0 w-24 -translate-x-1/2 hidden lg:block pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 100 2000" preserveAspectRatio="none" className="overflow-visible">
            <path
              d="M 50 0 Q 70 100 50 200 Q 30 300 50 400 Q 70 500 50 600 Q 30 700 50 800 Q 70 900 50 1000 Q 30 1100 50 1200 Q 70 1300 50 1400 Q 30 1500 50 1600 Q 70 1700 50 1800 Q 30 1900 50 2000"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
              strokeDasharray="8 8"
            />
            <motion.path
              d="M 50 0 Q 70 100 50 200 Q 30 300 50 400 Q 70 500 50 600 Q 30 700 50 800 Q 70 900 50 1000 Q 30 1100 50 1200 Q 70 1300 50 1400 Q 30 1500 50 1600 Q 70 1700 50 1800 Q 30 1900 50 2000"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeDasharray="8 8"
              style={{ pathLength: springLineHeight }}
            />
          </svg>
          
          {/* Animated Dot following the line */}
          <motion.div
            style={{ 
              top: useTransform(springLineHeight, [0, 1], ["0%", "100%"]),
              left: useTransform(springLineHeight, (val) => {
                // Approximate the wavy path's X position
                const phase = val * 2000;
                return `${50 + Math.sin(phase / 100 * Math.PI) * 20}px`;
              })
            }}
            className="absolute w-4 h-4 bg-white rounded-full shadow-[0_0_15px_#fff] z-20 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="absolute inset-0 bg-accent-purple animate-ping rounded-full opacity-50" />
          </motion.div>
        </div>

        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Why Choose <span className="text-gradient-purple">Xdits Media</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Premium personal branding services engineered for maximum authority, audience retention, and growth.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10 relative z-10">
          {[
            {
              icon: <Zap className="text-accent-purple" size={32} />,
              title: 'Rapid Growth',
              desc: 'Scale your personal brand in record time. We build authoritative presences that command attention.',
              color: 'from-accent-purple/20 to-transparent'
            },
            {
              icon: <Target className="text-accent-blue" size={32} />,
              title: 'Authority Focused',
              desc: 'Every piece of content is crafted strategically to position you as the undeniable leader in your industry.',
              color: 'from-accent-blue/20 to-transparent'
            },
            {
              icon: <Diamond className="text-neon-purple" size={32} />,
              title: 'Premium Identity',
              desc: 'Cinematic visual design and high end content strategies that set your personal brand apart from the rest.',
              color: 'from-neon-purple/20 to-transparent'
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="relative p-8 md:p-10 bg-secondary-bg/50 backdrop-blur-xl rounded-[2rem] border border-white/5 hover:border-accent-purple/50 transition-all duration-500 group overflow-hidden cursor-default hover:-translate-y-5 hover:scale-105 hover:shadow-[0_20px_40px_rgba(168,85,247,0.2)]"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="mb-6 md:mb-8 p-4 md:p-5 bg-white/5 rounded-2xl w-fit group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-xl group-hover:bg-accent-purple/20">
                  {feature.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-5 group-hover:text-accent-purple transition-colors">{feature.title}</h3>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed group-hover:text-gray-200 transition-colors">{feature.desc}</p>
                
                <div className="mt-6 md:mt-8 w-0 h-1 bg-accent-purple group-hover:w-full transition-all duration-700 rounded-full opacity-50" />
              </div>
            </div>
          ))}
        </div>
      </section>
      <Testimonials />

      {/* FAQ Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple text-xs font-bold uppercase tracking-widest">
            Support Center
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Common <span className="text-gradient-purple">Questions</span>
          </h2>
          <p className="text-gray-400 text-lg">Everything you need to know about working with Xdits Media.</p>
        </div>

        <div className="grid md:grid-cols-1 gap-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`group border border-white/5 rounded-3xl bg-secondary-bg/30 backdrop-blur-md overflow-hidden transition-all duration-500 ${openFaq === idx ? 'border-accent-purple/30 bg-secondary-bg/50 shadow-[0_0_30px_rgba(168,85,247,0.1)]' : 'hover:border-white/10'}`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-6 md:p-8 text-left flex items-center justify-between transition-all"
              >
                <span className={`text-lg md:text-xl font-bold transition-colors duration-300 ${openFaq === idx ? 'text-accent-purple' : 'text-white'}`}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${openFaq === idx ? 'bg-accent-purple text-white rotate-180' : 'bg-white/5 text-gray-400'}`}>
                  <ChevronDown size={20} />
                </div>
              </button>
              <motion.div
                initial={false}
                animate={{ 
                  height: openFaq === idx ? 'auto' : 0, 
                  opacity: openFaq === idx ? 1 : 0,
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="px-6 md:px-8 pb-8 text-gray-400 text-base md:text-lg leading-relaxed border-t border-white/5 pt-6">
                  {faq.answer}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="relative p-12 md:p-20 bg-linear-to-br from-accent-purple/20 via-secondary-bg to-accent-blue/20 rounded-[3rem] border border-white/10 overflow-hidden text-center">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
          
          <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">
            Ready to <span className="text-gradient-purple">Dominate</span> Your Niche?
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto relative z-10">
            Join the elite founders and creators who are scaling their empire with our premium personal branding agency.
          </p>
          
          <div className="relative z-10 inline-block w-full sm:w-auto">
            <Link
              to="/contact"
              className="inline-block w-full sm:w-auto px-8 md:px-12 py-5 md:py-6 bg-white text-black rounded-2xl font-black text-lg md:text-xl hover:bg-accent-purple hover:text-white transition-all duration-300 shadow-2xl whitespace-nowrap"
            >
              Book a Call Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
