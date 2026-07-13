import { useState } from 'react';
import { motion } from 'motion/react';
import { Mic, Smartphone, Sparkles, BarChart3, Youtube } from 'lucide-react';
import VideoSlider from '../components/VideoSlider';
import { CONFIG } from '../config';

const categories = [
  {
    id: 'podcast',
    icon: <Mic size={32} />,
    title: 'Podcast & Show Management',
    category: 'PODCAST & LONG FORM',
    desc: 'High-authority podcast strategy, production, and distribution.',
    videos: CONFIG.videos.podcast.map((id, i) => ({
      title: `Podcast Episode #${i + 1}`,
      desc: 'Strategic multi-cam podcast production and brand positioning.',
      url: `https://www.youtube.com/embed/${id}`,
    })),
  },
  {
    id: 'shorts',
    icon: <Smartphone size={32} />,
    title: 'Short Form Growth',
    category: 'VIRAL CONTENT',
    desc: 'High-converting short form strategies optimized for massive brand reach.',
    videos: CONFIG.videos.shorts.map((item, i) => {
      const isObject = typeof item === 'object';
      const id = isObject ? item.id : item;
      const type = isObject ? item.type : 'youtube';
      let url = `https://www.youtube.com/embed/${id}`;
      if (type === 'instagram') {
        url = `https://www.instagram.com/reel/${id}/embed/`;
      } else if (type === 'vimeo') {
        url = `https://player.vimeo.com/video/${id}`;
      }
      return {
        title: `Viral Short #${i + 1}`,
        desc: 'Authority-building short form content for TikTok, IG, and YouTube.',
        url,
      };
    }),
  },
  {
    id: 'motion',
    icon: <Sparkles size={32} />,
    title: 'Brand Identity & Visuals',
    category: 'BRAND PACKAGING',
    desc: 'Premium motion graphics and visual identity for top-tier creators.',
    videos: CONFIG.videos.motion.map((item, i) => {
      const isObject = typeof item === 'object';
      const id = isObject ? item.id : item;
      const type = isObject ? item.type : 'youtube';
      let url = `https://www.youtube.com/embed/${id}`;
      if (type === 'instagram') {
        url = `https://www.instagram.com/reel/${id}/embed/`;
      } else if (type === 'vimeo') {
        url = `https://player.vimeo.com/video/${id}`;
      }
      return {
        title: `Brand Visuals #${i + 1}`,
        desc: 'Custom visual language, identity design, and motion graphics.',
        url,
      };
    }),
  },
  {
    id: 'ads',
    icon: <BarChart3 size={32} />,
    title: 'Paid Acquisition & Funnels',
    category: 'GROWTH CAMPAIGNS',
    desc: 'High-converting ad campaigns engineered to scale your personal brand revenue.',
    videos: CONFIG.videos.ads.map((item, i) => {
      const isObject = typeof item === 'object';
      const id = isObject ? item.id : item;
      const type = isObject ? item.type : 'youtube';
      let url = `https://www.youtube.com/embed/${id}`;
      if (type === 'vimeo') {
        url = `https://player.vimeo.com/video/${id}`;
      }
      return {
        title: `Acquisition Campaign #${i + 1}`,
        desc: 'Direct response video ads designed to maximize ROAS.',
        url,
      };
    }),
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[0] | null>(null);

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-black mb-6">Our Portfolio</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Explore our work across different categories. Click any category to view our featured edits.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            onClick={() => setSelectedCategory(cat)}
            className="p-8 bg-secondary-bg rounded-3xl border border-white/5 hover:border-accent-purple/50 transition-all duration-300 cursor-pointer group"
          >
            <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform text-accent-purple">
              {cat.icon}
            </div>
            <span className="text-xs font-bold tracking-widest text-accent-purple uppercase mb-2 block">
              {cat.category}
            </span>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-accent-purple transition-colors">
              {cat.title}
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">{cat.desc}</p>
            <div className="flex items-center text-sm font-bold text-gray-300 group-hover:text-white">
              View Projects <ChevronRight size={16} className="ml-1" />
            </div>
          </motion.div>
        ))}
      </div>

      {selectedCategory && (
        <VideoSlider
          isOpen={!!selectedCategory}
          onClose={() => setSelectedCategory(null)}
          videos={selectedCategory.videos}
          categoryTitle={selectedCategory.title}
        />
      )}
    </div>
  );
}

function ChevronRight({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
