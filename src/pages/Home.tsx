import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Play,
  ChevronDown,
  Check,
  Instagram,
  Linkedin,
  Star,
  Eye,
  Sparkles,
  Camera,
  Image as ImageIcon,
  TrendingUp,
  FileText,
  Film,
  Palette,
  Share2,
} from 'lucide-react';
import VideoSlider from '../components/VideoSlider';
import Testimonials from '../components/Testimonials';
import {
  CONFIG,
  PROTOCOL_STEPS,
  AGENCY_STATS,
  FOUNDER_FAQS,
  ProtocolStep,
} from '../config';

const LOCAL_FOUNDER_PHOTO_KEY = 'xdits_custom_founder_photo_v1';
const LOCAL_STEP_IMAGES_KEY = 'xdits_custom_step_images_v1';

/**
 * Built-in sleek visual graphics for each of the 5 Protocol Steps
 * (Displayed inside the right-hand image slot when `step.imageUrl` is empty,
 * or replaced immediately when a custom image URL / upload is provided).
 */
function ProtocolStepVisual({ stepNumber }: { stepNumber: string }) {
  switch (stepNumber) {
    case '01':
      return (
        <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-violet-950/40 via-zinc-950 to-zinc-900">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-violet-300 bg-violet-500/15 border border-violet-500/30 px-2.5 py-1 rounded-full">
              <TrendingUp size={12} /> Niche Outlier Radar
            </span>
            <span className="text-[11px] text-emerald-400 font-semibold tabular-nums">
              +420% Demand
            </span>
          </div>
          <div className="space-y-2 my-3">
            {[
              { label: 'Competitor Gap: B2B SaaS Hooks', score: '94% Match', w: 'w-[92%]' },
              { label: 'Outlier Topic: Founder Mistakes', score: '88% Match', w: 'w-[78%]' },
              { label: 'Buyer Objection: ROI Timeline', score: '82% Match', w: 'w-[66%]' },
            ].map((bar, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800/80">
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-zinc-200 font-medium">{bar.label}</span>
                  <span className="text-amber-300 font-semibold">{bar.score}</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r from-violet-500 to-fuchsia-400 rounded-full ${bar.w}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-zinc-800/80">
            <span>Xdits Research Engine</span>
            <span className="text-zinc-300 font-medium">30 Winning Angles Ready</span>
          </div>
        </div>
      );

    case '02':
      return (
        <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-fuchsia-950/35 via-zinc-950 to-zinc-900">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-fuchsia-300 bg-fuchsia-500/15 border border-fuchsia-500/30 px-2.5 py-1 rounded-full">
              <FileText size={12} /> 3-Second Viral Script
            </span>
            <span className="text-[11px] text-amber-300 font-medium">Batch Guide</span>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-900/95 border border-violet-500/30 space-y-2 my-2">
            <div className="text-[10px] uppercase tracking-wider font-bold text-violet-400">
              HOOK (0:00 – 0:03)
            </div>
            <p className="text-xs text-white font-medium leading-relaxed">
              &ldquo;Stop hiring freelance editors if you still don&apos;t know what to say on camera...&rdquo;
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-semibold">
                91% Hook Hold Rate
              </span>
              <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 text-[10px]">
                45s Spoken
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-zinc-800/80">
            <span>Written in your voice</span>
            <span className="text-zinc-300 font-medium">Record in 2 hrs/mo</span>
          </div>
        </div>
      );

    case '03':
      return (
        <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-amber-950/25 via-zinc-950 to-violet-950/30">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded-full">
              <Film size={12} /> High-Retention Timeline
            </span>
            <span className="text-[11px] text-violet-300 font-semibold">4K 60FPS</span>
          </div>
          <div className="my-2 space-y-2">
            {/* Simulated Timeline Tracks */}
            <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-500 w-12">CAPTIONS</span>
                <div className="flex-1 flex gap-1">
                  <div className="h-3 flex-1 rounded bg-violet-500/70" />
                  <div className="h-3 flex-1 rounded bg-fuchsia-500/70" />
                  <div className="h-3 flex-1 rounded bg-violet-500/70" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-500 w-12">MOTION</span>
                <div className="flex-1 flex gap-1.5">
                  <div className="h-3 w-1/3 rounded bg-amber-400/70" />
                  <div className="h-3 w-2/3 rounded bg-amber-500/50" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-500 w-12">SFX / EQ</span>
                <div className="flex-1 h-3 rounded bg-emerald-500/50" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-zinc-800/80">
            <span>Avg Watch Time</span>
            <span className="text-emerald-400 font-semibold">+85% Retention Boost</span>
          </div>
        </div>
      );

    case '04':
      return (
        <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-violet-950/40 via-zinc-950 to-amber-950/20">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-violet-300 bg-violet-500/15 border border-violet-500/30 px-2.5 py-1 rounded-full">
              <Palette size={12} /> Brand Packaging Suite
            </span>
            <span className="text-[11px] text-amber-300 font-semibold">11.4% CTR</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-2">
            <div className="p-3 rounded-xl bg-gradient-to-br from-violet-600/30 to-zinc-900 border border-violet-500/30 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase text-violet-300">Thumbnail</span>
              <div className="text-xs font-extrabold text-white mt-2">
                &ldquo;$0 TO $100K MRR&rdquo;
              </div>
              <span className="text-[10px] text-emerald-300 mt-1">High-Contrast Design</span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase text-amber-300">Carousel</span>
              <div className="text-xs font-bold text-white mt-2">
                7 Slides · LinkedIn & IG
              </div>
              <span className="text-[10px] text-zinc-400 mt-1">Custom Brand System</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-zinc-800/80">
            <span>Cohesive Identity</span>
            <span className="text-zinc-300 font-medium">Thumbnails + Carousels</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-emerald-950/25 via-zinc-950 to-violet-950/35">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 rounded-full">
              <Share2 size={12} /> Omnichannel Publishing
            </span>
            <span className="text-[11px] text-violet-300 font-semibold">Daily Active</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-2">
            {[
              { platform: 'Instagram Reels', status: 'Scheduled Daily' },
              { platform: 'LinkedIn Authority', status: 'Optimized Funnel' },
              { platform: 'YouTube Shorts & Long', status: 'SEO Packaged' },
              { platform: 'Inbound Lead Bio', status: 'Converting 24/7' },
            ].map((item, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
                <div className="text-xs font-bold text-white">{item.platform}</div>
                <div className="text-[10px] text-emerald-400 mt-0.5">{item.status}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-zinc-800/80">
            <span>100% Hands-Free</span>
            <span className="text-zinc-300 font-medium">30+ Posts / Month</span>
          </div>
        </div>
      );
  }
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [founderPhoto, setFounderPhoto] = useState<string>(
    CONFIG.founder.imageUrl || ''
  );
  const [stepImages, setStepImages] = useState<Record<string, string>>({});

  const founderFileInputRef = useRef<HTMLInputElement | null>(null);
  const stepFileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  // Load any user-selected custom photos from localStorage so they persist while previewing
  useEffect(() => {
    try {
      const savedFounder = localStorage.getItem(LOCAL_FOUNDER_PHOTO_KEY);
      if (savedFounder && !CONFIG.founder.imageUrl) {
        setFounderPhoto(savedFounder);
      }
      const savedSteps = localStorage.getItem(LOCAL_STEP_IMAGES_KEY);
      if (savedSteps) {
        setStepImages(JSON.parse(savedSteps));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleFounderPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setFounderPhoto(result);
      try {
        localStorage.setItem(LOCAL_FOUNDER_PHOTO_KEY, result);
      } catch {
        // Ignore storage quota errors
      }
    };
    reader.readAsDataURL(file);
  };

  const handleStepImageUpload = (
    stepNum: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setStepImages((prev) => {
        const updated = { ...prev, [stepNum]: result };
        try {
          localStorage.setItem(LOCAL_STEP_IMAGES_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors
        }
        return updated;
      });
    };
    reader.readAsDataURL(file);
  };

  const scrollToShowcase = () => {
    const el = document.getElementById('video-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-24 pb-20 overflow-x-hidden">
      {/* =====================================================================
          SECTION 1: 2-COLUMN HERO WITH FOUNDER AUTHORITY CARD (FOBET STYLE)
      ===================================================================== */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-10 pb-16">
        {/* Ambient radial purple spotlights matching Fobet reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-24 w-[420px] h-[420px] bg-violet-600/20 blur-[130px] -z-10 rounded-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-0 w-[380px] h-[380px] bg-fuchsia-600/15 blur-[130px] -z-10 rounded-full"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Headline, Copy & CTAs (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-200 text-xs font-semibold tracking-wider uppercase">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center text-[10px] font-black text-white">
                𝕏
              </span>
              <span>XDITS MEDIA · DONE-FOR-YOU AGENCY</span>
            </div>

            {/* Headline */}
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.06] mb-6"
              style={{ textWrap: 'balance' }}
            >
              We make your personal brand{' '}
              <span className="relative inline-block bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 via-violet-400 to-amber-300">
                impossible to ignore.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 14"
                  fill="none"
                  className="absolute -bottom-2 left-0 w-full h-3 text-white/90"
                >
                  <path
                    d="M3 10.5C82 3.5 225 2.5 317 9.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-3">
              Done-for-you Personal Branding Agency that converts strangers into
              clients. You focus on your business—we handle research, scripting,
              design, video editing, and daily posting.
            </p>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto lg:mx-0 mb-8">
              We position you as the{' '}
              <strong className="text-white font-semibold">
                authority in your niche.
              </strong>
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to={CONFIG.strategyCallUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 hover:from-fuchsia-400 hover:to-violet-500 text-white font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>Start Growing Now</span>
                <ArrowRight size={18} />
              </Link>

              <button
                type="button"
                onClick={scrollToShowcase}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-semibold text-sm sm:text-base transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play size={15} className="fill-current text-white" />
                <span>See Results</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Arched Founder Authority Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[350px] sm:max-w-[370px] mx-auto">
              {/* Top-Left Floating Authority Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-3 sm:-left-8 top-10 z-30 px-3.5 py-2.5 rounded-2xl bg-zinc-900/90 backdrop-blur-md border border-violet-500/40 shadow-2xl flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center text-white shrink-0">
                  <Star size={15} className="fill-current" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white leading-tight">
                    {CONFIG.founder.topLeftBadge.title}
                  </div>
                  <div className="text-[10px] font-semibold text-emerald-400">
                    {CONFIG.founder.topLeftBadge.subtitle}
                  </div>
                </div>
              </motion.div>

              {/* Top-Right Floating Views Badge */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
                className="absolute -right-3 sm:-right-8 top-6 z-30 px-3.5 py-2.5 rounded-2xl bg-zinc-900/90 backdrop-blur-md border border-zinc-700/80 shadow-2xl flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                  <Eye size={15} />
                </div>
                <div className="text-left">
                  <div className="text-xs font-extrabold text-white leading-tight tabular-nums">
                    {CONFIG.founder.topRightBadge.title}
                  </div>
                  <div className="text-[10px] font-semibold text-emerald-400">
                    ▲ {CONFIG.founder.topRightBadge.subtitle}
                  </div>
                </div>
              </motion.div>

              {/* Right-Side Floating Social Pill (Instagram & LinkedIn) */}
              <div className="absolute -right-3 sm:-right-5 bottom-16 z-30 flex flex-col gap-2 p-2 rounded-2xl bg-zinc-900/90 backdrop-blur-md border border-violet-500/35 shadow-xl">
                <a
                  href={CONFIG.founder.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Founder Instagram"
                  className="w-8 h-8 rounded-xl bg-zinc-800 hover:bg-violet-600 text-zinc-200 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Instagram size={15} />
                </a>
                <a
                  href={CONFIG.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Founder LinkedIn"
                  className="w-8 h-8 rounded-xl bg-zinc-800 hover:bg-violet-600 text-zinc-200 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Linkedin size={15} />
                </a>
              </div>

              {/* Arched Portrait Frame */}
              <div className="relative w-full aspect-[4/5] rounded-t-full rounded-b-3xl border border-violet-500/35 bg-gradient-to-b from-[#2e1756]/80 via-[#1b1132]/90 to-[#0e0c14] overflow-hidden shadow-[0_25px_70px_rgba(139,92,246,0.22)] flex flex-col justify-end group">
                {/* Subtle studio arch glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-3/4 h-3/4 rounded-full bg-violet-500/20 blur-2xl"
                />

                {founderPhoto ? (
                  <img
                    src={founderPhoto}
                    alt={CONFIG.founder.name}
                    referrerPolicy="no-referrer"
                    className="relative z-10 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  /* Built-in Studio Founder Portrait Visual + 1-Click Photo Upload Preview */
                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-end pt-10 px-6 text-center">
                    {/* Stylized Founder Studio Silhouette / Avatar */}
                    <svg
                      viewBox="0 0 300 340"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full max-w-[270px] h-auto drop-shadow-[0_12px_30px_rgba(0,0,0,0.6)]"
                    >
                      {/* Rim light halo */}
                      <circle cx="150" cy="120" r="78" fill="url(#violetHalo)" opacity="0.45" />
                      {/* Shoulders / Crisp Button-Down Shirt */}
                      <path
                        d="M35 340C38 265 82 230 150 230C218 230 262 265 265 340H35Z"
                        fill="url(#shirtGrad)"
                        stroke="rgba(167,139,250,0.35)"
                        strokeWidth="2"
                      />
                      {/* Collar V-neck */}
                      <path
                        d="M122 230L150 278L178 230"
                        fill="#18122B"
                        stroke="rgba(255,255,255,0.25)"
                        strokeWidth="2"
                      />
                      {/* Neck & Head */}
                      <rect x="132" y="185" width="36" height="52" rx="16" fill="#D9A17C" />
                      <circle cx="150" cy="128" r="52" fill="#E6B18E" />
                      {/* Modern Hairstyle */}
                      <path
                        d="M98 122C96 82 122 62 154 64C186 66 206 86 202 122C196 102 178 92 150 92C122 92 106 104 98 122Z"
                        fill="#18141F"
                      />
                      {/* Designer Glasses */}
                      <rect
                        x="114"
                        y="116"
                        width="30"
                        height="20"
                        rx="6"
                        fill="rgba(255,255,255,0.08)"
                        stroke="#18141F"
                        strokeWidth="3"
                      />
                      <rect
                        x="156"
                        y="116"
                        width="30"
                        height="20"
                        rx="6"
                        fill="rgba(255,255,255,0.08)"
                        stroke="#18141F"
                        strokeWidth="3"
                      />
                      <line x1="144" y1="124" x2="156" y2="124" stroke="#18141F" strokeWidth="3" />
                      {/* Warm confident smile */}
                      <path
                        d="M134 152C140 160 160 160 166 152"
                        stroke="#18141F"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <defs>
                        <radialGradient id="violetHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(150 120) scale(78)">
                          <stop stopColor="#A855F7" />
                          <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="shirtGrad" x1="150" y1="230" x2="150" y2="340" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#F8FAFC" />
                          <stop offset="1" stopColor="#CBD5E1" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                )}

                {/* Bottom Studio Desk Edge Overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-transparent z-20" />

                {/* Interactive "Upload Your Photo" button (lets you test your own PC photo immediately) */}
                <input
                  ref={founderFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFounderPhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => founderFileInputRef.current?.click()}
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-violet-600 text-zinc-200 hover:text-white border border-white/15 text-[11px] font-medium backdrop-blur-md opacity-85 group-hover:opacity-100 transition-all cursor-pointer whitespace-nowrap"
                >
                  <Camera size={12} />
                  <span>{founderPhoto ? 'Change Your Photo' : 'Add Your Photo from PC'}</span>
                </button>
              </div>

              {/* Founder Name & Role Below Arch */}
              <div className="text-center mt-4">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  {CONFIG.founder.role}
                </div>
                <div className="text-lg font-extrabold text-white tracking-tight">
                  {CONFIG.founder.name}
                </div>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                  <span className="w-2 h-2 rounded-full bg-fuchsia-400" />
                </div>
              </div>
            </div>
          </div>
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
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AGENCY_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 flex flex-col justify-between"
            >
              <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight tabular-nums mb-2">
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
          SECTION 4: COMPACT STICKY SCROLL-STACKING 5-STEP PROTOCOL WITH IMAGES
      ===================================================================== */}
      <section
        id="protocol"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        {/* Fobet Media-Inspired Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full bg-zinc-900 border border-zinc-800 text-fuchsia-300 text-xs font-semibold uppercase tracking-widest">
            <Sparkles size={13} className="text-fuchsia-400" />
            <span>DONE FOR YOU SERVICES</span>
          </div>
          <h2
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Just 2 Days In A Month
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            for creating an impactful personal brand—scroll through our 5-step
            protocol.
          </p>
        </div>

        {/* Sticky Scroll-Stacking Cards Container */}
        <div className="relative space-y-6 pb-8">
          {PROTOCOL_STEPS.map((item: ProtocolStep, index: number) => {
            const customImg = stepImages[item.step] || item.imageUrl;
            // Progressive sticky top offset so cards stack neatly as the user scrolls
            const stickyTopPx = 92 + index * 18;

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                style={{ top: `${stickyTopPx}px`, zIndex: 10 + index }}
                className="sticky rounded-3xl bg-[#111018]/95 backdrop-blur-xl border border-zinc-800/90 hover:border-violet-500/40 p-5 sm:p-7 shadow-[0_-10px_40px_rgba(0,0,0,0.65)] transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Left Column: Compact Step Copy & Tags (7 cols) */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-2.5 py-1 rounded-lg bg-violet-600/20 border border-violet-500/30 text-xs font-extrabold text-violet-300 tabular-nums">
                        STEP {item.step}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <span className="text-xs text-zinc-400">
                        · {item.timeRequired}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-medium text-amber-300/90">
                      {item.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xl">
                      {item.description}
                    </p>

                    {/* Compact Horizontal Deliverable Chips */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.deliverables.map((del, dIdx) => (
                        <span
                          key={dIdx}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300"
                        >
                          <Check size={13} className="text-violet-400 shrink-0" />
                          <span>{del}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Dedicated Step Image / Visual Slot (5 cols) */}
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/10] w-full rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden group/img">
                      {customImg ? (
                        <img
                          src={customImg}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                        />
                      ) : (
                        <ProtocolStepVisual stepNumber={item.step} />
                      )}

                      {/* Hidden file input to let user preview/swap step image from PC */}
                      <input
                        ref={(el) => {
                          stepFileInputRefs.current[item.step] = el;
                        }}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleStepImageUpload(item.step, e)}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          stepFileInputRefs.current[item.step]?.click()
                        }
                        className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/75 hover:bg-violet-600 text-zinc-300 hover:text-white border border-white/15 text-[10px] font-medium opacity-0 group-hover/img:opacity-100 transition-opacity cursor-pointer"
                      >
                        <ImageIcon size={11} />
                        <span>{customImg ? 'Change Image' : 'Add Step Image'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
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
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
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
            Book a free 30-minute strategy call. Pick your date, time, and
            timezone to get an instant calendar invite.
          </p>

          <Link
            to={CONFIG.strategyCallUrl}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 hover:from-fuchsia-400 hover:to-violet-500 text-white font-bold text-base shadow-[0_0_30px_rgba(217,70,239,0.35)] transition-all duration-200 whitespace-nowrap"
          >
            <span>Book a Free Strategy Call</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
