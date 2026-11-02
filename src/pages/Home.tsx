import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, ChevronDown, Check } from 'lucide-react';
import VideoSlider from '../components/VideoSlider';
import Testimonials from '../components/Testimonials';
import {
  CONFIG,
  PROTOCOL_STEPS,
  AGENCY_STATS,
  FOUNDER_FAQS,
} from '../config';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollToShowcase = () => {
    const el = document.getElementById('video-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-24 pb-20 overflow-x-hidden">
      {/* =====================================================================
          SECTION 1: HERO
      ===================================================================== */}
      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-12 pb-10 text-center">
        {/* Subtle top ambient light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[260px] bg-gradient-to-tr from-violet-600/20 via-purple-500/15 to-amber-500/10 blur-[110px] -z-10 rounded-full"
        />

        {/* Top Pill Badge */}
        <div className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-zinc-900/90 border border-zinc-800 text-violet-300 text-xs sm:text-sm font-medium tracking-wide">
          Done-For-You Personal Branding Agency
        </div>

        {/* Hero Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto mb-6"
          style={{ textWrap: 'balance' }}
        >
          We make your personal brand{' '}
          <span className="relative inline-block bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300">
            impossible to ignore.
            <svg
              aria-hidden="true"
              viewBox="0 0 320 14"
              fill="none"
              className="absolute -bottom-2 left-0 w-full h-3 text-violet-400/80"
            >
              <path
                d="M3 10.5C82 3.5 225 2.5 317 9.5"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Hero Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-9">
          You focus on running your business. We handle the research, scripting,
          design, video editing, and daily posting to turn strangers into
          clients.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to={CONFIG.strategyCallUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-base shadow-[0_0_30px_rgba(139,92,246,0.35)] transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <span>Book a Free Strategy Call</span>
            <ArrowRight size={18} />
          </Link>

          <button
            type="button"
            onClick={scrollToShowcase}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-semibold text-base transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <Play size={16} className="fill-current text-violet-400" />
            <span>See Our Work</span>
          </button>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: IMMEDIATE 3-PHONE VIDEO SHOWCASE + FILTERABLE GRID
      ===================================================================== */}
      <section
        id="video-showcase"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-20"
      >
        <VideoSlider showHeroPhones={true} showFilterGrid={true} />
      </section>

      {/* =====================================================================
          SECTION 3: SIMPLE 3-CARD STATS BAR
      ===================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AGENCY_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 flex flex-col justify-between"
            >
              <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight tabular-nums mb-3">
                {stat.value}
              </div>
              <div>
                <div className="text-base font-semibold text-zinc-100 mb-1">
                  {stat.label}
                </div>
                <p className="text-sm text-zinc-400">{stat.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: OUR 5-STEP PERSONAL BRANDING PROTOCOL
      ===================================================================== */}
      <section
        id="protocol"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
            How We Work Together
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            From zero ideas to daily authority in just a few hours a month.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Our 5-Step Personal Branding Protocol removes all the guesswork. You
            show up to record once or twice a month—our team handles everything
            before and after.
          </p>
        </div>

        <div className="space-y-5">
          {PROTOCOL_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-6 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 hover:border-zinc-700 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-sm font-bold text-violet-400 tabular-nums">
                      {item.step}.
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <span className="text-xs text-zinc-400">
                      · {item.timeRequired}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-amber-300/90 mb-3">
                    {item.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="lg:w-80 shrink-0 pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-zinc-800/80">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                    What We Handle
                  </p>
                  <ul className="space-y-2.5">
                    {item.deliverables.map((del, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <Check
                          size={16}
                          className="text-violet-400 shrink-0 mt-0.5"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: TESTIMONIALS & FOUNDER FAQ
      ===================================================================== */}
      <Testimonials />

      <section
        id="faq"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
            Answers for Busy Founders
          </h2>
          <p className="text-base text-zinc-400">
            Clear answers on how our done-for-you system fits into your schedule.
          </p>
        </div>

        <div className="space-y-3.5">
          {FOUNDER_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-zinc-900/80 border-zinc-700'
                    : 'bg-zinc-900/40 border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className="text-base sm:text-lg font-semibold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-zinc-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-violet-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-zinc-400 leading-relaxed border-t border-zinc-800/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          BOTTOM CONVERSION BANNER
      ===================================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-900/80 border border-zinc-800 p-8 sm:p-14 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-gradient-to-r from-amber-500/15 via-violet-600/25 to-purple-500/15 blur-3xl"
          />

          <h2
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 max-w-2xl mx-auto"
            style={{ textWrap: 'balance' }}
          >
            Ready to build a personal brand that brings clients to you?
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Book a free 20-minute strategy call. We will audit your current
            presence and map out a 90-day content plan tailored to your niche.
          </p>

          <Link
            to={CONFIG.strategyCallUrl}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-base shadow-[0_0_30px_rgba(139,92,246,0.35)] transition-all duration-200 whitespace-nowrap"
          >
            <span>Book a Free Strategy Call</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
