import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import VideoSlider from '../components/VideoSlider';
import { CONFIG } from '../config';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
            Client Results & Portfolio
          </p>
          <h1
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4"
            style={{ textWrap: 'balance' }}
          >
            Content engineered to hold attention and build trust.
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Hover or tap any video below to listen with sound. Every piece is
            researched, scripted, edited, and packaged by our in-house team.
          </p>
        </div>

        {/* Render both the 3-phone hero showcase and the filterable grid */}
        <VideoSlider showHeroPhones={true} showFilterGrid={true} />

        {/* Bottom CTA */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-zinc-900/80 border border-zinc-800 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Want content like this for your personal brand?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-7">
            Book a free strategy call and let&apos;s map out your next 90 days
            of content.
          </p>
          <Link
            to={CONFIG.strategyCallUrl}
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-base transition-colors whitespace-nowrap"
          >
            <span>Book a Free Strategy Call</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
