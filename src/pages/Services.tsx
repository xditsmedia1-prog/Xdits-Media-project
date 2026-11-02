import { Link } from 'react-router-dom';
import {
  Search,
  FileText,
  Palette,
  Film,
  Share2,
  Check,
  ArrowRight,
} from 'lucide-react';
import { CORE_SERVICES, PROTOCOL_STEPS, CONFIG } from '../config';

const serviceIcons = [
  <Search size={24} className="text-violet-400" />,
  <FileText size={24} className="text-amber-300" />,
  <Palette size={24} className="text-violet-400" />,
  <Film size={24} className="text-amber-300" />,
  <Share2 size={24} className="text-violet-400" />,
];

export default function Services() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
            Done-For-You Personal Branding Services
          </p>
          <h1
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5"
            style={{ textWrap: 'balance' }}
          >
            Everything you need to grow an authoritative personal brand.
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Most agencies only edit raw files and leave you to figure out the
            rest. We handle the complete pipeline—from researching what your
            market wants to hear, to writing scripts, designing graphics,
            editing high-retention videos, and posting daily.
          </p>
        </div>

        {/* 5 Core Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
          {CORE_SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className={`p-7 sm:p-9 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors flex flex-col justify-between ${
                idx === CORE_SERVICES.length - 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-zinc-800/80 border border-zinc-700/70 flex items-center justify-center shrink-0">
                      {serviceIcons[idx] || serviceIcons[0]}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-violet-400 tabular-nums">
                        SERVICE {service.number}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-white">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <Link
                    to={CONFIG.strategyCallUrl}
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-violet-600 text-xs font-semibold text-zinc-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Inquire</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <p className="text-sm font-medium text-amber-300/90 mb-3">
                  {service.tagline}
                </p>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-5 border-t border-zinc-800/80">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                  Included Deliverables
                </p>
                <ul
                  className={`grid gap-2.5 ${
                    idx === CORE_SERVICES.length - 1
                      ? 'sm:grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {service.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check
                        size={16}
                        className="text-violet-400 shrink-0 mt-0.5"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Summary of the 5-Step Workflow */}
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 mb-16">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-2">
              Simple Monthly Rhythm
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              How all 5 services fit together each month
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              You don&apos;t have to manage five separate freelancers. Our team
              runs a single, streamlined monthly system for you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROTOCOL_STEPS.map((step) => (
              <div
                key={step.step}
                className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800/80"
              >
                <div className="text-xs font-bold text-violet-400 tabular-nums mb-1.5">
                  STEP {step.step}
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {step.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900/80 border border-zinc-800 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Want us to build and run your content engine?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-7">
            Let&apos;s hop on a quick strategy call to look at your current
            channels and see how our done-for-you system can work for you.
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
