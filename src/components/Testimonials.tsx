const testimonials = [
  {
    name: 'Rohan Mehta',
    role: 'Founder, ScaleOps SaaS',
    outcome: '+310% Inbound Demo Calls in 90 Days',
    text: 'Before Xdits Media, I hadn’t posted consistently in six months. Now I spend two hours a month recording their scripts, and they handle all the editing, carousels, and daily posting.',
  },
  {
    name: 'Aryan Sharma',
    role: 'Tech Founder & Educator',
    outcome: '3.4M+ Organic Reel Views',
    text: 'Their research and 3-second hook scripts changed everything for our channel. Watch time jumped by 40% in the first month and our reels actually bring in qualified leads.',
  },
  {
    name: 'Priya Verma',
    role: 'CEO, GrowthBridge Agency',
    outcome: '25+ Monthly Content Pieces Done-For-You',
    text: 'Having one team handle research, scripting, video editing, thumbnails, and scheduling saved me at least 15 hours every week. The quality is rock solid.',
  },
];

export default function Testimonials() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
          Client Feedback
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
          Trusted by Founders & Creators
        </h2>
        <p className="text-base text-zinc-400">
          Real outcomes from founders using our 5-step personal branding system.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="p-7 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-amber-300 mb-4">
                {t.outcome}
              </p>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-800/80">
              <div className="text-sm font-bold text-white">{t.name}</div>
              <div className="text-xs text-zinc-400">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
