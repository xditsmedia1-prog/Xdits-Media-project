import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mic, Smartphone, Sparkles, BarChart3, Youtube, Film } from 'lucide-react';

const services = [
  {
    icon: <Mic size={32} />,
    title: 'Podcast Editing',
    desc: 'Professional podcast editing with clear audio and smooth transitions.',
    features: [
      'Audio enhancement & noise removal',
      'Intro/outro music integration',
      'Chapter breaks & timestamps',
      'Multi track editing',
      'Fast turnaround',
    ],
  },
  {
    icon: <Smartphone size={32} />,
    title: 'Shorts & Reels',
    desc: 'Viral ready short form content optimized for engagement.',
    features: [
      'Hook optimization',
      'Trending audio integration',
      'Text overlay & graphics',
      'Platform specific formatting',
      'High retention editing',
    ],
  },
  {
    icon: <Sparkles size={32} />,
    title: 'Motion Graphics',
    desc: 'Stunning animations and motion graphics for your brand.',
    features: [
      'Custom animations',
      'Logo animations',
      'Kinetic typography',
      'Visual effects',
      'Explainer videos',
    ],
  },
  {
    icon: <BarChart3 size={32} />,
    title: 'Ads Campaign',
    desc: 'High converting advertisement videos designed to drive sales.',
    features: [
      'Ad copywriting',
      'Product showcase editing',
      'Multiple format delivery',
      'A/B testing versions',
      'Performance optimization',
    ],
  },
  {
    icon: <Youtube size={32} />,
    title: 'YouTube Content',
    desc: 'YouTube optimized editing for maximum audience retention.',
    features: [
      'Retention focused editing',
      'Custom thumbnails',
      'Pattern interrupts',
      'End screen optimization',
      'SEO friendly titles',
    ],
  },
  {
    icon: <Film size={32} />,
    title: 'Custom Projects',
    desc: 'Tailored services for unique video production requirements.',
    features: [
      'Custom editing styles',
      'Color grading',
      'Sound design',
      'VFX & compositing',
      'Full production support',
    ],
  },
];

export default function Services() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-black mb-6">Our Services</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Professional video editing and production services tailored to your specific needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 bg-secondary-bg rounded-3xl border border-white/5 hover:border-accent-purple/50 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="p-4 bg-white/5 rounded-2xl text-accent-purple group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <Link
                to="/contact"
                className="px-6 py-2 bg-accent-purple/10 text-accent-purple rounded-full text-sm font-bold hover:bg-accent-purple hover:text-white transition-all"
              >
                Book a Call
              </Link>
            </div>
            
            <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">{service.desc}</p>
            
            <ul className="space-y-4">
              {service.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-center text-gray-300">
                  <CheckCircle2 size={18} className="text-accent-purple mr-3 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
