/**
 * Xdits Media — Central Configuration
 * Done-For-You Personal Branding Agency
 *
 * HOW TO SWAP IN YOUR OWN PHOTOS & VIDEOS:
 * 1. Founder Hero Photo: Place your photo in `public/founder.png` (transparent PNG
 *    or studio portrait) and set `founder.imageUrl: "/founder.png"` below.
 * 2. Protocol Step Images: Place step images in `public/steps/` and set
 *    `imageUrl: "/steps/step-1.png"` in `PROTOCOL_STEPS` below.
 * 3. Showcase Videos: Place `.mp4` files inside `public/videos/` or paste direct
 *    CDN `.mp4` links into `SHOWCASE_VIDEOS` below.
 */

export type VideoCategory = 'Short-Form Reels' | 'Motion Graphics' | 'Long-Form';

export interface ShowcaseVideo {
  id: string;
  clientName: string;
  clientRole: string;
  views: string;
  title: string;
  videoUrl: string;
  fallbackVideoUrl?: string;
  category: VideoCategory;
  isHeroPhone?: boolean;
  tiltAngle?: 'left' | 'center' | 'right';
}

export interface ProtocolStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  timeRequired: string;
  /**
   * Optional custom image path or URL for this protocol step card
   * e.g. "/steps/research.png" or "https://..."
   * Leave empty ("") to display the built-in interactive visual graphic.
   */
  imageUrl?: string;
}

export interface AgencyService {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
}

export interface FounderProfile {
  name: string;
  role: string;
  /**
   * Put your cutout/portrait photo in `public/founder.png` and set "/founder.png"
   * or paste any direct image URL here.
   */
  imageUrl: string;
  topLeftBadge: {
    title: string;
    subtitle: string;
  };
  topRightBadge: {
    title: string;
    subtitle: string;
  };
  instagram: string;
  linkedin: string;
}

export const FOUNDER_PROFILE: FounderProfile = {
  name: 'Ayan Bhattacharya',
  role: 'FOUNDER',
  // Replace "" with "/founder.png" (after dropping founder.png into public/) or any direct image link:
  imageUrl: '',
  topLeftBadge: {
    title: 'Personal Branding Expert',
    subtitle: 'Done-For-You Growth',
  },
  topRightBadge: {
    title: '260M+ Organic Views',
    subtitle: 'Scaled 120+ Brands',
  },
  instagram: 'https://www.instagram.com/xditsmedia/',
  linkedin: 'https://www.linkedin.com/company/xditsmedia/',
};

export const SHOWCASE_VIDEOS: ShowcaseVideo[] = [
  // ============================================================================
  // HERO 3-PHONE VERTICAL SHOWCASE (9:16 Aspect Ratio)
  // ============================================================================
  {
    id: 'hero-reel-1',
    clientName: 'Rohan Mehta',
    clientRole: 'B2B SaaS Founder',
    views: '1.8M Views',
    title: 'How We Scaled From $10k to $120k MRR Without Paid Ads',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    category: 'Short-Form Reels',
    isHeroPhone: true,
    tiltAngle: 'left',
  },
  {
    id: 'hero-reel-2',
    clientName: 'Aryan Sharma',
    clientRole: 'Tech Founder & Creator',
    views: '3.4M Views',
    title: 'The 3-Second Hook Framework That Tripled Our Inbound Leads',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    category: 'Short-Form Reels',
    isHeroPhone: true,
    tiltAngle: 'center',
  },
  {
    id: 'hero-reel-3',
    clientName: 'Priya Verma',
    clientRole: 'Agency CEO',
    views: '940K Views',
    title: 'Why Most Founder Content Fails (And What To Do Instead)',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    category: 'Motion Graphics',
    isHeroPhone: true,
    tiltAngle: 'right',
  },

  // ============================================================================
  // ADDITIONAL FILTERABLE PORTFOLIO WORK
  // ============================================================================
  {
    id: 'portfolio-reel-4',
    clientName: 'Kabir Singh',
    clientRole: 'Podcast Host & Investor',
    views: '2.1M Views',
    title: 'Breaking Down Complex Market Trends With Dynamic Captions',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
    category: 'Short-Form Reels',
    isHeroPhone: false,
  },
  {
    id: 'portfolio-motion-1',
    clientName: 'Ishaan Gupta',
    clientRole: 'Fintech Educator',
    views: '1.2M Views',
    title: 'Custom Motion Graphics & Visual Storytelling Breakdown',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    category: 'Motion Graphics',
    isHeroPhone: false,
  },
  {
    id: 'portfolio-long-1',
    clientName: 'Pilot Podcast',
    clientRole: 'Founder Interview Series',
    views: '680K Views',
    title: 'Full Multi-Cam Podcast Production & High-Retention Intro',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    category: 'Long-Form',
    isHeroPhone: false,
  },
  {
    id: 'portfolio-reel-5',
    clientName: 'Ananya Goel',
    clientRole: 'D2C Brand Founder',
    views: '1.5M Views',
    title: 'Behind-The-Scenes Founder Story That Generated 400+ Inbound DMs',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    category: 'Short-Form Reels',
    isHeroPhone: false,
  },
  {
    id: 'portfolio-motion-2',
    clientName: 'Vikram Desai',
    clientRole: 'AI Consultant',
    views: '890K Views',
    title: 'Explainer Reel With Bespoke UI Animations & Sound Design',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    category: 'Motion Graphics',
    isHeroPhone: false,
  },
  {
    id: 'portfolio-long-2',
    clientName: 'Healthyy Podcast',
    clientRole: 'Health & Performance Show',
    views: '1.1M Views',
    title: 'YouTube Authority Episode + repurposing into 15 Viral Clips',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    category: 'Long-Form',
    isHeroPhone: false,
  },
];

export const PROTOCOL_STEPS: ProtocolStep[] = [
  {
    step: '01',
    title: 'Deep-Dive Content Research',
    subtitle: 'Analyzing niche gaps, competitors, and winning angles',
    description:
      'We audit your niche and competitors to uncover proven outlier topics your ideal buyers already care about.',
    deliverables: [
      'Competitor & niche gap analysis',
      'Audience pain-point mapping',
      'Monthly bank of proven angles',
    ],
    timeRequired: '0 hrs of your time',
    imageUrl: '', // Swap with "/steps/step-1.png" or custom URL anytime
  },
  {
    step: '02',
    title: 'Content Strategy & Viral Scripting',
    subtitle: 'Writing scroll-stopping hooks and natural scripts',
    description:
      'We write clear, conversational scripts and 3-second hooks in your voice so you can batch-record a full month in 2 hours.',
    deliverables: [
      'Word-for-word scripts or frameworks',
      'Data-backed 3-second hooks',
      '2-hour monthly recording guide',
    ],
    timeRequired: '2 hrs/month to record',
    imageUrl: '', // Swap with "/steps/step-2.png" or custom URL anytime
  },
  {
    step: '03',
    title: 'High-Retention Video Editing',
    subtitle: 'Clean pacing, motion graphics, and dynamic captions',
    description:
      'Our editors transform your raw footage into crisp, high-retention reels and videos engineered to hold attention.',
    deliverables: [
      'Tight pacing & dead-air removal',
      'Custom motion graphics & B-roll',
      'On-brand captions & sound design',
    ],
    timeRequired: 'Done for you',
    imageUrl: '', // Swap with "/steps/step-3.png" or custom URL anytime
  },
  {
    step: '04',
    title: 'Graphic Design & Thumbnails',
    subtitle: 'High-converting carousels, brand visuals, and thumbnails',
    description:
      'We design scroll-stopping YouTube/Reel thumbnails and authority LinkedIn & Instagram carousels that drive clicks.',
    deliverables: [
      'High-CTR video thumbnails',
      'Instagram & LinkedIn carousels',
      'Cohesive brand visual identity',
    ],
    timeRequired: 'Done for you',
    imageUrl: '', // Swap with "/steps/step-4.png" or custom URL anytime
  },
  {
    step: '05',
    title: 'Social Media Management',
    subtitle: 'Complete scheduling, posting, and profile optimization',
    description:
      'We handle daily publishing across Instagram, LinkedIn, YouTube, and TikTok while optimizing your profile to convert leads.',
    deliverables: [
      'Daily multi-platform publishing',
      'SEO titles, captions & bio funnel',
      'Monthly growth & lead tracking',
    ],
    timeRequired: 'Done for you',
    imageUrl: '', // Swap with "/steps/step-5.png" or custom URL anytime
  },
];

export const CORE_SERVICES: AgencyService[] = [
  {
    id: 'content-research',
    number: '01',
    title: 'Content Research',
    tagline: 'Know exactly what to say before you turn on the camera.',
    description:
      'We study your market, competitors, and ideal buyers to uncover high-demand topics that position you as the trusted expert in your space.',
    features: [
      'Deep competitor and niche content audit',
      'Outlier topic discovery (finding concepts with proven demand)',
      'Customer objection and question mining',
      'Monthly content calendar mapped to your business goals',
    ],
  },
  {
    id: 'strategy-scripting',
    number: '02',
    title: 'Content Strategy & Scripting',
    tagline: 'Scroll-stopping hooks and clear scripts written in your voice.',
    description:
      'No more guessing what to talk about. We deliver ready-to-record scripts and talking-point outlines designed to grab attention and build trust.',
    features: [
      '3-second hook variations for every video',
      'Conversational scripts tailored to your speaking style',
      'Storytelling frameworks that turn viewers into inbound leads',
      'Batch-recording roadmaps so you film a month of content in one sitting',
    ],
  },
  {
    id: 'graphic-design',
    number: '03',
    title: 'Graphic Designing',
    tagline: 'Thumbnails, carousels, and brand visuals that stand out in the feed.',
    description:
      'Great ideas need strong visual packaging. We design clean, recognizable graphics that make people stop scrolling and click.',
    features: [
      'High-CTR YouTube and Short-Form video thumbnails',
      'Multi-slide Instagram and LinkedIn authority carousels',
      'Complete profile banners, highlights, and visual guidelines',
      'Custom infographics and visual frameworks',
    ],
  },
  {
    id: 'video-editing',
    number: '04',
    title: 'High-Retention Video Editing',
    tagline: 'Clean, purposeful editing that keeps viewers watching to the end.',
    description:
      'We transform your raw footage into polished short-form reels and long-form videos using crisp pacing, custom motion graphics, and clean audio.',
    features: [
      'Short-form vertical reels (Instagram, TikTok, YouTube Shorts)',
      'Long-form YouTube videos and multi-cam podcasts',
      'Custom motion graphics, visual callouts, and kinetic typography',
      'Studio-grade audio cleanup and sound design',
    ],
  },
  {
    id: 'social-management',
    number: '05',
    title: 'Social Media Management',
    tagline: 'Daily publishing and channel growth handled completely for you.',
    description:
      'Stay consistent every single day without lifting a finger. We upload, schedule, write captions, and optimize your profiles across every platform.',
    features: [
      'End-to-end scheduling and daily posting across all platforms',
      'Conversion-focused profile and funnel optimization',
      'Platform-native copywriting for captions and descriptions',
      'Clear monthly analytics tracking views, growth, and inbound leads',
    ],
  },
];

export const AGENCY_STATS = [
  {
    value: '260M+',
    label: 'Organic Views Generated',
    detail: 'Across Instagram, YouTube, LinkedIn & TikTok',
  },
  {
    value: '550+',
    label: 'Videos & Campaigns Delivered',
    detail: 'Built for founders, operators, and creators',
  },
  {
    value: '100%',
    label: 'Done-For-You System',
    detail: 'Research, scripting, design, editing & posting',
  },
];

export const FOUNDER_FAQS = [
  {
    question: "I'm running a business and don't have time. How much time does this take?",
    answer:
      'Our entire system is built for busy founders. You only spend about 2 to 3 hours per month recording your videos using the exact scripts we prepare for you. We handle 100% of the research, scripting, editing, thumbnail design, and daily posting.',
  },
  {
    question: "I don't know what to talk about on camera. How do you help with that?",
    answer:
      'You never have to come up with ideas on your own. Step 1 and Step 2 of our protocol cover deep niche research and full scripting. We send you proven hooks and natural talking points tailored to your expertise so all you have to do is hit record.',
  },
  {
    question: 'Do you handle the graphic design and daily posting too, or just video editing?',
    answer:
      'We handle everything end-to-end. Unlike traditional editing shops that just send back MP4 files and leave the rest to you, we research the topics, write the scripts, edit the videos, design the thumbnails and carousels, and schedule/post the content across your social channels.',
  },
  {
    question: 'How soon will we start publishing content after we kick off?',
    answer:
      'Within the first 7 days of onboarding, we complete your brand audit, content research, and first batch of scripts. Once you record your first session, your first pieces of content go live within 48 to 72 hours.',
  },
  {
    question: 'What if I want revisions on the scripts, designs, or video edits?',
    answer:
      'Every partnership includes a dedicated communication channel with our team and unlimited revisions until the tone, pacing, and visual style match your standards.',
  },
];

export const CONFIG = {
  companyName: 'Xdits Media',
  tagline: 'Done-For-You Personal Branding Agency',
  logoText: '𝕏 DITS',
  logoImage: 'https://drive.google.com/thumbnail?id=150H0tTwScRVaC0Wiq4yJ5Rb78H8WizPG&sz=w1000',

  // Change this to a Calendly link or WhatsApp link anytime if you want external booking
  strategyCallUrl: '/contact',

  contact: {
    email: 'xditsmedia1@gmail.com',
    whatsapp: '+91 9214877273',
    instagram: 'https://www.instagram.com/xditsmedia/',
    linkedin: 'https://www.linkedin.com/company/xditsmedia/',
    location: 'Varanasi, India',
    formspreeId: 'mbdzbgbe',
  },

  founder: FOUNDER_PROFILE,
  showcaseVideos: SHOWCASE_VIDEOS,
  protocolSteps: PROTOCOL_STEPS,
  services: CORE_SERVICES,
  stats: AGENCY_STATS,
  faqs: FOUNDER_FAQS,
};
