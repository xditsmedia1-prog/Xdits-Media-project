import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mic, Smartphone, Sparkles, BarChart3, Youtube, Film } from 'lucide-react';

const services = [
  {
    icon: <Mic size={32} />,
    title: 'Podcast Management',
    desc: 'End-to-end podcast production to establish your industry authority.',
    features: [
      'Strategic content planning',
      'Audio & video production',
      'Professional post-production',
      'Multi-platform distribution',
      'Guest outreach & management',
    ],
  },
  {
    icon: <Smartphone size={32} />,
    title: 'Short Form Growth',
    desc: 'Viral short form strategies optimized for massive audience acquisition.',
    features: [
      'Data-driven hook scripting',
      'High retention editing',
      'Platform specific strategy (TikTok/IG)',
      'Community management',
      'Trend hijacking',
    ],
  },
  {
    icon: <Sparkles size={32} />,
    title: 'Brand Identity',
    desc: 'Crafting a unique and authoritative visual identity for your personal brand.',
    features: [
      'Custom visual guidelines',
      'Premium motion graphics',
      'Logo & typography design',
      'Social media packaging',
      'Thumbnails & cover art',
    ],
  },
  {
    icon: <BarChart3 size={32} />,
    title: 'Paid Acquisition',
    desc: 'High converting ad campaigns designed to monetize your brand.',
    features: [
      'Direct response copywriting',
      'High-ticket funnel strategy',
      'Video ad production',
      'A/B testing & scaling',
      'Performance optimization',
    ],
  },
  {
    icon: <Youtube size={32} />,
    title: 'Long Form Strategy',
    desc: 'YouTube ecosystem management for deep audience connection.',
    features: [
      'SEO & topic research',
      'Scripting & storyboarding',
      'Retention focused editing',
      'Thumbnail & title optimization',
      'Channel growth analytics',
    ],
  },
  {
    icon: <Film size={32} />,
    title: 'Full-Service Management',
    desc: 'Complete done-for-you personal branding for elite founders.',
    features: [
      'Dedicated brand manager',
      'Omnichannel strategy',
      'In-person content shoots',
      'PR & media placements',
      'Monetization consulting',
    ],
  },
];

export default function Services() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-black mb-6">Our Services</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Comprehensive personal branding and growth strategies tailored to scale your empire.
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
