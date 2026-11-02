import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  TrendingUp,
  Users,
  Calendar,
  Clock,
  Check,
  RotateCcw,
} from 'lucide-react';
import { CORE_SERVICES, CONFIG } from '../config';

type BrandGoalId = 'leads' | 'growth' | 'authority';

interface BrandGoalOption {
  id: BrandGoalId;
  label: string;
  shortDesc: string;
  viewMultiplier: number;
  followerConversionRate: number;
  leadConversionPer10kViews: number;
  recommendedFocus: string;
}

const GOAL_OPTIONS: BrandGoalOption[] = [
  {
    id: 'leads',
    label: 'Inbound Clients & Leads',
    shortDesc: 'Turn viewers into booked discovery calls and high-ticket clients.',
    viewMultiplier: 1.0,
    followerConversionRate: 0.022,
    leadConversionPer10kViews: 3.2,
    recommendedFocus:
      'Case-study reels, objection-handling scripts, and authority carousels with clear CTAs.',
  },
  {
    id: 'growth',
    label: 'Rapid Follower Growth',
    shortDesc: 'Maximize viral reach, shareability, and new audience acquisition.',
    viewMultiplier: 1.45,
    followerConversionRate: 0.034,
    leadConversionPer10kViews: 1.8,
    recommendedFocus:
      'Outlier topic research, 3-second viral hooks, and high-retention vertical reels.',
  },
  {
    id: 'authority',
    label: 'Niche Authority & Trust',
    shortDesc: 'Become the go-to voice in your industry for speaking, PR, and partnerships.',
    viewMultiplier: 1.2,
    followerConversionRate: 0.027,
    leadConversionPer10kViews: 2.5,
    recommendedFocus:
      'Deep-dive industry breakdowns, multi-platform carousels, and cohesive visual identity.',
  },
];

const FOLLOWER_PRESETS = [
  { label: '1K', value: 1000 },
  { label: '5K', value: 5000 },
  { label: '15K', value: 15000 },
  { label: '50K', value: 50000 },
  { label: '100K', value: 100000 },
];

const RECORDING_HOURS_OPTIONS = [
  { hours: 2, label: '2 hrs / mo', videosPerMonth: 15 },
  { hours: 4, label: '4 hrs / mo', videosPerMonth: 25 },
  { hours: 6, label: '6 hrs / mo', videosPerMonth: 35 },
];

const SERVICE_WEIGHTS: Record<
  string,
  { impactWeight: number; hoursSavedPerMonth: number }
> = {
  'content-research': { impactWeight: 0.22, hoursSavedPerMonth: 12 },
  'strategy-scripting': { impactWeight: 0.26, hoursSavedPerMonth: 16 },
  'graphic-design': { impactWeight: 0.14, hoursSavedPerMonth: 10 },
  'video-editing': { impactWeight: 0.24, hoursSavedPerMonth: 24 },
  'social-management': { impactWeight: 0.14, hoursSavedPerMonth: 12 },
};

function formatCompactNumber(num: number): string {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return Math.round(num).toLocaleString();
}

export default function BrandCalculator() {
  const [currentFollowers, setCurrentFollowers] = useState<number>(5000);
  const [selectedGoalId, setSelectedGoalId] = useState<BrandGoalId>('leads');
  const [recordingHours, setRecordingHours] = useState<number>(2);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    CORE_SERVICES.map((s) => s.id)
  );

  const activeGoal = useMemo(
    () => GOAL_OPTIONS.find((g) => g.id === selectedGoalId) || GOAL_OPTIONS[0],
    [selectedGoalId]
  );

  const activeRecordingTier = useMemo(
    () =>
      RECORDING_HOURS_OPTIONS.find((r) => r.hours === recordingHours) ||
      RECORDING_HOURS_OPTIONS[0],
    [recordingHours]
  );

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) => {
      if (prev.includes(serviceId)) {
        // Keep at least 1 service active
        if (prev.length === 1) return prev;
        return prev.filter((id) => id !== serviceId);
      }
      return [...prev, serviceId];
    });
  };

  const selectAllServices = () => {
    setSelectedServices(CORE_SERVICES.map((s) => s.id));
  };

  const handleFollowerInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    const parsed = raw === '' ? 0 : Math.min(1_000_000, parseInt(raw, 10));
    setCurrentFollowers(parsed);
  };

  const handleReset = () => {
    setCurrentFollowers(5000);
    setSelectedGoalId('leads');
    setRecordingHours(2);
    setSelectedServices(CORE_SERVICES.map((s) => s.id));
  };

  // Calculate projected 90-day metrics based on inputs and selected services
  const projections = useMemo(() => {
    // Sum service impact weight (max 1.0 when all 5 are selected, plus 15% full-stack synergy bonus)
    const rawWeight = selectedServices.reduce(
      (sum, id) => sum + (SERVICE_WEIGHTS[id]?.impactWeight || 0.15),
      0
    );
    const isFullSystem = selectedServices.length === CORE_SERVICES.length;
    const serviceMultiplier = isFullSystem ? rawWeight * 1.15 : rawWeight;

    const totalHoursSavedMonthly = selectedServices.reduce(
      (sum, id) => sum + (SERVICE_WEIGHTS[id]?.hoursSavedPerMonth || 10),
      0
    );

    // Base reach per video scales with current audience + organic discovery baseline
    const discoveryBaselinePerVideo = 4200;
    const audienceLeveragePerVideo = Math.pow(Math.max(currentFollowers, 250), 0.78) * 9.5;
    const avgViewsPerVideo =
      (discoveryBaselinePerVideo + audienceLeveragePerVideo) *
      activeGoal.viewMultiplier *
      serviceMultiplier;

    // 3-month compounding trajectory
    const month1Views = Math.round(
      avgViewsPerVideo * activeRecordingTier.videosPerMonth * 0.75
    );
    const month2Views = Math.round(
      avgViewsPerVideo * activeRecordingTier.videosPerMonth * 1.05
    );
    const month3Views = Math.round(
      avgViewsPerVideo * activeRecordingTier.videosPerMonth * 1.4
    );

    const total90DayViews = month1Views + month2Views + month3Views;

    const newFollowers90Days = Math.round(
      total90DayViews * activeGoal.followerConversionRate
    );
    const projectedTotalFollowers = currentFollowers + newFollowers90Days;

    const estimatedLeads90Days = Math.max(
      3,
      Math.round((total90DayViews / 10000) * activeGoal.leadConversionPer10kViews)
    );
    const estimatedLeadsMonthly = Math.max(
      1,
      Math.round(estimatedLeads90Days / 3)
    );

    const totalAssetsDelivered90Days = activeRecordingTier.videosPerMonth * 3;

    return {
      month1Views,
      month2Views,
      month3Views,
      total90DayViews,
      newFollowers90Days,
      projectedTotalFollowers,
      estimatedLeads90Days,
      estimatedLeadsMonthly,
      totalHoursSavedMonthly,
      totalAssetsDelivered90Days,
      isFullSystem,
    };
  }, [currentFollowers, activeGoal, activeRecordingTier, selectedServices]);

  const contactUrlWithParams = `${CONFIG.strategyCallUrl}?followers=${currentFollowers}&goal=${encodeURIComponent(
    activeGoal.label
  )}&views=${formatCompactNumber(projections.total90DayViews)}`;

  return (
    <section
      id="brand-calculator"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
            Interactive Growth Estimator
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            Calculate your 90-day personal brand potential.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Adjust your current audience size, primary goal, and service scope to
            see projected 90-day reach, audience growth, and inbound client
            opportunities.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white transition-colors self-start whitespace-nowrap shrink-0"
        >
          <RotateCcw size={14} />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Main Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* LEFT COLUMN: Interactive Controls (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800/90 flex flex-col justify-between space-y-8">
          {/* Control 1: Current Follower Count */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <label
                htmlFor="follower-count-input"
                className="text-sm font-semibold text-white"
              >
                1. Your Current Follower Count (Across Main Platform)
              </label>
              <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 focus-within:border-violet-500 transition-colors">
                <Users size={15} className="text-violet-400 shrink-0" />
                <input
                  id="follower-count-input"
                  type="text"
                  inputMode="numeric"
                  value={currentFollowers.toLocaleString()}
                  onChange={handleFollowerInputChange}
                  aria-label="Current follower count"
                  className="w-24 bg-transparent text-right text-sm font-bold text-white tabular-nums focus:outline-none"
                />
                <span className="text-xs text-zinc-500">followers</span>
              </div>
            </div>

            {/* Range Slider */}
            <input
              type="range"
              min={500}
              max={200000}
              step={500}
              value={Math.min(200000, Math.max(500, currentFollowers))}
              onChange={(e) => setCurrentFollowers(Number(e.target.value))}
              aria-label="Slide to adjust follower count"
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-violet-500 mb-4"
            />

            {/* Quick Preset Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-zinc-500">Quick select:</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {FOLLOWER_PRESETS.map((preset) => {
                  const isSelected = currentFollowers === preset.value;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setCurrentFollowers(preset.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-violet-600 text-white'
                          : 'bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Control 2: Primary 90-Day Goal */}
          <div className="pt-6 border-t border-zinc-800/80">
            <label className="block text-sm font-semibold text-white mb-3">
              2. What is your primary goal for the next 90 days?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {GOAL_OPTIONS.map((goal) => {
                const isSelected = selectedGoalId === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setSelectedGoalId(goal.id)}
                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-violet-600/15 border-violet-500 text-white shadow-[0_0_25px_rgba(139,92,246,0.15)]'
                        : 'bg-zinc-950/70 border-zinc-800/90 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <div className="text-sm font-bold text-white mb-1.5">
                      {goal.label}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {goal.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Control 3: Monthly Recording Time Commitment */}
          <div className="pt-6 border-t border-zinc-800/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <label className="text-sm font-semibold text-white">
                3. Your Monthly Recording Time Commitment
              </label>
              <span className="text-xs text-amber-300 font-medium">
                {activeRecordingTier.videosPerMonth} short-form & authority assets / month
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {RECORDING_HOURS_OPTIONS.map((option) => {
                const isSelected = recordingHours === option.hours;
                return (
                  <button
                    key={option.hours}
                    type="button"
                    onClick={() => setRecordingHours(option.hours)}
                    className={`py-3 px-4 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'bg-violet-600 text-white border-violet-500 font-semibold'
                        : 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 font-medium'
                    }`}
                  >
                    <div className="text-sm whitespace-nowrap">{option.label}</div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        isSelected ? 'text-violet-200' : 'text-zinc-500'
                      }`}
                    >
                      {option.videosPerMonth} pieces/mo
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Control 4: Done-For-You Service Pillars Included */}
          <div className="pt-6 border-t border-zinc-800/80">
            <div className="flex items-center justify-between gap-2 mb-3">
              <label className="text-sm font-semibold text-white">
                4. Xdits Media Services Included
              </label>
              {!projections.isFullSystem && (
                <button
                  type="button"
                  onClick={selectAllServices}
                  className="text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                >
                  Select All 5 (Full DFY System)
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {CORE_SERVICES.map((service) => {
                const isIncluded = selectedServices.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                      isIncluded
                        ? 'bg-zinc-800/90 border-violet-500/60 text-white'
                        : 'bg-zinc-950/50 border-zinc-800/80 text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center ${
                        isIncluded
                          ? 'bg-violet-600 text-white'
                          : 'border border-zinc-700'
                      }`}
                    >
                      {isIncluded && <Check size={11} />}
                    </span>
                    <span>{service.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Projected 90-Day Results Card (5 cols) */}
        <div className="lg:col-span-5 relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-zinc-900/90 border border-zinc-800 flex flex-col justify-between">
          {/* Warm Amber & Violet Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 bg-gradient-to-bl from-amber-500/20 via-violet-600/25 to-transparent blur-3xl"
          />

          <div>
            <div className="flex items-center justify-between gap-2 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  90-Day Growth Projection
                </p>
                <h3 className="text-xl font-bold text-white">
                  Your Estimated Brand Impact
                </h3>
              </div>
              <span className="text-xs text-zinc-400 tabular-nums">
                {projections.totalAssetsDelivered90Days} assets in 90d
              </span>
            </div>

            {/* Primary Metric: 90-Day Organic Views */}
            <div className="p-5 rounded-2xl bg-zinc-950/90 border border-zinc-800/90 mb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-zinc-400">
                  Projected 90-Day Organic Views
                </span>
                <TrendingUp size={16} className="text-violet-400" />
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight tabular-nums mb-1">
                {formatCompactNumber(projections.total90DayViews)}+
              </div>
              <p className="text-xs text-zinc-400">
                {projections.isFullSystem
                  ? 'Includes 15% compounding boost from all 5 Done-For-You services'
                  : `${selectedServices.length} of 5 services active — enable all 5 for maximum reach`}
              </p>
            </div>

            {/* Secondary Metrics Grid */}
            <div className="grid grid-cols-2 gap-3.5 mb-6">
              <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-1">
                  <Users size={14} className="text-violet-400" />
                  <span>Audience Growth</span>
                </div>
                <div className="text-2xl font-bold text-white tabular-nums">
                  +{formatCompactNumber(projections.newFollowers90Days)}
                </div>
                <div className="text-[11px] text-zinc-500 tabular-nums mt-0.5">
                  To ~{formatCompactNumber(projections.projectedTotalFollowers)} total
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-1">
                  <Calendar size={14} className="text-amber-300" />
                  <span>Inbound Leads</span>
                </div>
                <div className="text-2xl font-bold text-amber-300 tabular-nums">
                  {projections.estimatedLeads90Days}–
                  {Math.round(projections.estimatedLeads90Days * 1.35)}
                </div>
                <div className="text-[11px] text-zinc-500 tabular-nums mt-0.5">
                  ~{projections.estimatedLeadsMonthly}+ qualified calls / mo
                </div>
              </div>
            </div>

            {/* 3-Month Compounding Bar Breakdown */}
            <div className="p-5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 mb-6">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-semibold text-zinc-300">
                  90-Day Momentum Breakdown
                </span>
                <span className="text-zinc-500">Views per month</span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    label: 'Month 1 · Foundation & Positioning',
                    views: projections.month1Views,
                    widthPercent: Math.round(
                      (projections.month1Views / projections.month3Views) * 100
                    ),
                  },
                  {
                    label: 'Month 2 · Hook & Format Scaling',
                    views: projections.month2Views,
                    widthPercent: Math.round(
                      (projections.month2Views / projections.month3Views) * 100
                    ),
                  },
                  {
                    label: 'Month 3 · Compounding Authority',
                    views: projections.month3Views,
                    widthPercent: 100,
                  },
                ].map((bar, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-zinc-400">{bar.label}</span>
                      <span className="font-semibold text-white tabular-nums">
                        {formatCompactNumber(bar.views)}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-amber-400 transition-all duration-300"
                        style={{ width: `${Math.max(15, bar.widthPercent)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Founder Time Saved Callout */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-violet-950/25 border border-violet-500/25 mb-6">
              <Clock size={18} className="text-violet-400 shrink-0 mt-0.5" />
              <div className="text-xs text-zinc-300 leading-relaxed">
                <span className="font-semibold text-white">
                  You save ~{projections.totalHoursSavedMonthly} hours every month.
                </span>{' '}
                {activeGoal.recommendedFocus}
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div>
            <Link
              to={contactUrlWithParams}
              className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-base shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all duration-200 whitespace-nowrap"
            >
              <span>Build My 90-Day Roadmap</span>
              <ArrowRight size={18} />
            </Link>
            <p className="text-[11px] text-zinc-500 text-center mt-2.5">
              Projections modeled on historical client averages across Instagram,
              LinkedIn & YouTube.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
