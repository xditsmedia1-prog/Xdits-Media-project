import { useState, useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'motion/react';
import { Sparkles, Zap, Target } from 'lucide-react';

function Counter({ value, duration = 2, suffix = "", decimals = 0 }: { value: number, duration?: number, suffix?: string, decimals?: number }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        onUpdate: (latest) => setDisplayValue(latest),
      });
      return () => controls.stop();
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{displayValue.toFixed(decimals)}{suffix}</span>;
}

export default function About() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-black mb-6">About Xdits Media</h1>
        <div className="w-24 h-1 bg-accent-purple mx-auto rounded-full"></div>
      </div>

      {/* Who We Are */}
      <section className="grid lg:grid-cols-2 gap-16 items-center mb-32">
        <div>
          <h2 className="text-4xl font-bold mb-8">Who We Are</h2>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>
              Xdits Media is a premier personal branding agency dedicated to helping founders and creators build empires. We specialize in end-to-end strategies that turn your expertise into undeniable authority.
            </p>
            <p>
              With years of experience in the digital content landscape, we understand the nuances of different platforms—from the fast paced virality of short form to the long form storytelling of YouTube and Podcasts. We don't just edit; we architect your brand.
            </p>
            <p>
              Our mission is simple: to provide visionaries with the strategic support they need to scale their influence. We handle the content strategy, production, and distribution so you can focus on leading your industry.
            </p>
          </div>
        </div>
        <div className="bg-secondary-bg aspect-square rounded-3xl flex items-center justify-center text-[120px] border border-white/5 shadow-2xl">
          🎬
        </div>
      </section>

      {/* Our Values */}
      <section className="mb-32">
        <h2 className="text-4xl font-bold mb-12 text-center">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Sparkles className="text-accent-purple" size={32} />,
              title: 'Excellence',
              desc: 'We deliver premium quality brand positioning on every project, no matter the scope.',
            },
            {
              icon: <Zap className="text-accent-blue" size={32} />,
              title: 'Speed',
              desc: 'Fast turnarounds and rapid growth strategies without compromising on quality.',
            },
            {
              icon: <Target className="text-neon-purple" size={32} />,
              title: 'Authority',
              desc: 'Every piece of content is designed to position you as the top leader in your niche.',
            },
          ].map((value, idx) => (
            <div key={idx} className="p-8 bg-secondary-bg rounded-3xl border border-white/5 text-center">
              <div className="mb-6 mx-auto p-4 bg-white/5 rounded-2xl w-fit">
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
              <p className="text-gray-400">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* By The Numbers */}
      <section className="mb-32 py-16 bg-secondary-bg rounded-[40px] border border-white/5 px-8">
        <h2 className="text-4xl font-bold mb-16 text-center">By The Numbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { label: 'video created', value: 550, suffix: '+' },
            { label: 'happy client', value: 120, suffix: '+' },
            { label: 'TOTAL VIEWS', value: 260, suffix: 'M+' },
          ].map((stat, idx) => (
            <div key={idx}>
              <div className="text-5xl md:text-6xl font-black text-gradient-purple mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Meet The Team */}
      <section className="mb-24 relative">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple text-xs font-bold uppercase tracking-widest"
          >
            Meet the Team
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
          >
            The Minds Behind the <span className="text-gradient-purple">Magic</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: 'Ayan Bhattacharya',
              role: 'Founder',
              desc: 'Visionary leader with a passion for storytelling and strategic content creation. Ayan drives the creative vision that helps our clients thrive.',
              image: 'https://picsum.photos/seed/ayan/200/200',
              type: 'image'
            },
            {
              name: 'Strategy Team',
              role: 'Content Strategists',
              desc: 'Our strategic minds who analyze trends, understand audiences, and craft content strategies that deliver measurable results.',
              initial: 'S',
              type: 'initial'
            },
            {
              name: 'Creative Team',
              role: 'Video Editors & Designers',
              desc: 'Talented creators who bring ideas to life through exceptional video editing, graphic design, and multimedia production.',
              initial: 'C',
              type: 'initial'
            }
          ].map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-secondary-bg/50 backdrop-blur-xl rounded-[2.5rem] border border-white/5 text-center group hover:border-accent-purple/30 transition-all duration-500"
            >
              <div className="mb-8 relative inline-block">
                {member.type === 'image' ? (
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-accent-purple/20 overflow-hidden mx-auto group-hover:scale-105 transition-transform duration-500">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ) : (
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-linear-to-br from-accent-purple/40 to-accent-blue/40 flex items-center justify-center text-4xl md:text-5xl font-black text-white shadow-xl mx-auto group-hover:scale-105 transition-transform duration-500">
                    {member.initial}
                  </div>
                )}
              </div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-accent-purple transition-colors">{member.name}</h3>
              <p className="text-accent-purple text-sm font-bold uppercase tracking-widest mb-6">{member.role}</p>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                {member.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
