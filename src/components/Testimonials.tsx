import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Aryan Sharma',
    role: 'Tech YouTuber',
    text: 'Xdits Media changed the game. Retention focused editing increased my watch time by 40%.',
    avatar: 'https://picsum.photos/seed/aryan/100/100',
    rating: 5
  },
  {
    name: 'Priya Verma',
    role: 'Marketing Head',
    text: 'We needed high converting ads. The team delivered cinematic quality that drove massive ROI.',
    avatar: 'https://picsum.photos/seed/priya/100/100',
    rating: 5
  },
  {
    name: 'Kabir Singh',
    role: 'Podcast Host',
    text: 'World class sound design. They understand the audience vibe perfectly. Highly recommended.',
    avatar: 'https://picsum.photos/seed/kabir/100/100',
    rating: 5
  },
  {
    name: 'Ananya Goel',
    role: 'Lifestyle Creator',
    text: 'My vlogs look so professional now. Storytelling is on point and turnaround is super fast!',
    avatar: 'https://picsum.photos/seed/ananya/100/100',
    rating: 5
  },
  {
    name: 'Rohan Mehta',
    role: 'Startup Founder',
    text: 'Educational content was engaging and clear. Professional team that delivers on every promise.',
    avatar: 'https://picsum.photos/seed/rohan/100/100',
    rating: 5
  },
  {
    name: 'Ishaan Gupta',
    role: 'Finance Creator',
    text: 'The most reliable post production partner. They truly understand viral hooks.',
    avatar: 'https://picsum.photos/seed/ishaan/100/100',
    rating: 5
  },
  {
    name: 'Meera Reddy',
    role: 'Fashion Influencer',
    text: 'The aesthetic they bring to my reels is unmatched. My engagement has doubled since we started.',
    avatar: 'https://picsum.photos/seed/meera/100/100',
    rating: 5
  },
  {
    name: 'Arjun Kapoor',
    role: 'Gaming Creator',
    text: 'High energy edits that keep my audience glued. Best in the business for gaming content.',
    avatar: 'https://picsum.photos/seed/arjun/100/100',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-12 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
      <div className="text-center mb-8 md:mb-16 relative z-10">
        <h2 className="text-3xl md:text-5xl font-black mb-3 md:mb-4 tracking-tight">What Our <span className="text-gradient-purple">Partners</span> Say</h2>
        <p className="text-gray-400 text-xs md:text-lg">Real results from leading brands and creators.</p>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="py-4 md:py-12 animate-marquee flex whitespace-nowrap gap-3 md:gap-8">
          {[...testimonials, ...testimonials].map((t, idx) => (
            <div
              key={idx}
              className="w-[200px] md:w-[320px] flex-shrink-0 p-4 md:p-8 bg-secondary-bg/40 backdrop-blur-xl rounded-2xl md:rounded-[2rem] border border-white/5 hover:border-accent-purple/30 transition-all duration-500 relative shadow-2xl group/card"
            >
              <div className="flex mb-2 md:mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={10} className="text-yellow-500 fill-yellow-500 md:w-4 md:h-4" />
                ))}
              </div>
              
              <p className="text-gray-300 italic mb-4 md:mb-6 text-[10px] md:text-base leading-relaxed line-clamp-3 whitespace-normal group-hover/card:text-white transition-colors">
                "{t.text}"
              </p>
              
              <div className="flex items-center space-x-2 md:space-x-3 pt-3 md:pt-4 border-t border-white/5">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-6 h-6 md:w-12 md:h-12 rounded-full border border-accent-purple/30 object-cover group-hover/card:scale-110 transition-transform"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-white text-[10px] md:text-sm">{t.name}</h4>
                  <p className="text-[7px] md:text-[10px] text-accent-purple font-bold uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
