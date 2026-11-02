import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CONFIG, AGENCY_STATS, CORE_SERVICES } from '../config';

export default function About() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
            About Xdits Media
          </p>
          <h1
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-6"
            style={{ textWrap: 'balance' }}
          >
            We help busy founders turn their expertise into daily content that brings in clients.
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Most founders know they should be building a personal brand, but
            they get stuck because researching topics, writing scripts, editing
            videos, designing thumbnails, and posting every day feels like a
            second full-time job. We built Xdits Media to take that entire
            workload off your plate.
          </p>
        </div>

        {/* Story & Evolution Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 space-y-4 text-zinc-300 leading-relaxed">
            <h2 className="text-2xl font-bold text-white mb-2">
              Why we do more than just video editing
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              A great video edit won&apos;t save a weak topic or a confusing
              hook. Early on, we realized that when clients only had an editor,
              they still struggled with what to say on camera, how to package
              their ideas visually, and how to stay consistent with daily
              publishing.
            </p>
            <p className="text-sm sm:text-base text-zinc-400">
              That&apos;s why Xdits Media operates as a full-service,
              Done-For-You Personal Branding Agency. We combine deep niche
              research, viral scripting, graphic design, high-retention video
              editing, and daily social media management under one roof.
            </p>
            <p className="text-sm sm:text-base text-zinc-400">
              You bring your industry knowledge and a couple of hours a month to
              record. Our team handles everything else so your brand grows
              consistently while you run your company.
            </p>
          </div>

          {/* 5 Pillars Quick Card */}
          <div className="lg:col-span-5 p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/90 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-400 mb-2">
                Our 5 Core Capabilities
              </p>
              <h3 className="text-xl font-bold text-white mb-5">
                One team handling your entire personal brand
              </h3>
              <ul className="space-y-3.5">
                {CORE_SERVICES.map((service) => (
                  <li
                    key={service.id}
                    className="flex items-start gap-3 text-sm text-zinc-300"
                  >
                    <Check
                      size={16}
                      className="text-violet-400 shrink-0 mt-0.5"
                    />
                    <div>
                      <span className="font-semibold text-white">
                        {service.title}:
                      </span>{' '}
                      <span className="text-zinc-400">{service.tagline}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-800">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
              >
                <span>See full service breakdown</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {AGENCY_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-zinc-900/60 border border-zinc-800/90"
            >
              <div className="text-4xl font-extrabold text-white tabular-nums mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-zinc-200 mb-1">
                {stat.label}
              </div>
              <p className="text-xs text-zinc-400">{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* Team / Leadership */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            The Team Behind Your Content
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Ayan Bhattacharya',
                role: 'Founder & Brand Strategist',
                desc: 'Leads brand positioning, content angle research, and overall growth strategy for every founder we partner with.',
              },
              {
                name: 'Research & Scripting Desk',
                role: 'Content Strategists & Copywriters',
                desc: 'Studies your niche daily, tracks outlier topics, and writes natural scripts and 3-second hooks in your voice.',
              },
              {
                name: 'Production & Growth Desk',
                role: 'Video Editors, Designers & Managers',
                desc: 'Turns raw recordings into high-retention reels, carousels, and thumbnails, and manages daily publishing.',
              },
            ].map((member, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-zinc-900/50 border border-zinc-800/90"
              >
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-sm font-bold text-violet-300 mb-4">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-amber-300/90 mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900/80 border border-zinc-800 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Let&apos;s build your personal brand together.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-7">
            Book a free strategy call to talk through your goals and see how our
            5-step personal branding system works.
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
