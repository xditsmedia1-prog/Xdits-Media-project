# Xdits Media — Done-For-You Personal Branding Agency Upgrade

Reposition Xdits Media from a video editing studio into a full-service, Done-For-You Personal Branding Agency featuring an immediate 3-phone vertical video showcase with smart single-channel audio, a 5-step branding protocol, and straightforward, results-driven copy free of corporate jargon.

## User Review & Critical Decisions

> [!IMPORTANT]
> The following product and design decisions have been aligned based on your input and the core requirements:

- **Confirmed Decision 1 — Video Showcase & Portfolio Placement**: The 3-phone tilted vertical showcase (`9:16`) appears immediately below the Hero headline and CTAs on the Home page so visitors see playing reels within 2 seconds of landing, accompanied by a clean filterable work grid (Short-Form Reels, Motion Graphics, Long-Form) both below the showcase and on the dedicated Portfolio view.
- **Confirmed Decision 2 — Warm Amber & Purple Ambient Aesthetic**: The interface uses a calm `#09090b` dark canvas with generous whitespace, high-contrast zinc surfaces, crisp violet interactive accents, and a soft warm amber-to-purple ambient glow behind each tilted smartphone frame (`-2deg`, `0deg`, `2deg`).
- **Confirmed Decision 3 — Flexible Strategy Call Routing**: Primary `"Book a Free Strategy Call"` buttons route cleanly to the strategy call booking flow on the Contact view (updated with the 5 core personal branding services), with a configurable `strategyCallUrl` in central configuration so you can swap in a direct Calendly or WhatsApp link at any time.

---

## 1. Overview & Core Concept

- **What It Does**: Presents Xdits Media as a complete, Done-For-You Personal Branding partner covering five pillars:
  1. Content Research
  2. Content Strategy & Scripting
  3. Graphic Designing
  4. High-Retention Video Editing
  5. Social Media Management
- **Target Audience / Persona**: Busy founders, executives, and creators who want to build daily industry authority and inbound client pipelines without spending hours researching, scripting, editing, or managing social platforms themselves.
- **Key Value**: Visitors immediately understand what Xdits Media delivers within two seconds through plain-English positioning and instant vertical video proof with interactive audio controls.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Immediate Proof on Arrival (0–2 Seconds)**: Visitor lands on the Hero section (`"Done-For-You Personal Branding Agency"` badge, `"We make your personal brand impossible to ignore."` headline, clear subheadline, and `"Book a Free Strategy Call"` / `"See Our Work"` CTAs). Immediately below, three tilted smartphone frames autoplay high-retention vertical reels.
  2. **Smart Single-Active Audio Interaction**: By default, the featured center phone attempts unmuted playback (`videoRef.current.muted = false`) with automatic fallback to muted autoplay if blocked by browser policy until first interaction. Clicking, tapping, or hovering any phone frame or its top-left circular speaker toggle unmutes that specific video and automatically mutes all other playing videos so audio never overlaps.
  3. **Filterable Portfolio Exploration**: Visitors can switch between `"All Work"`, `"Short-Form Reels"`, `"Motion Graphics"`, and `"Long-Form"` tabs to inspect additional client videos with live view count badges and one-active-audio playback.
  4. **5-Step Protocol & Objection Handling**: Visitors scroll through the 3-card Stats Bar, the 5-Step Personal Branding Protocol (`01` through `05`), attributable client testimonials, and a collapsible FAQ addressing founder time constraints, topic ideation, and daily posting.
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Clean, calm, high-trust dark editorial studio layout inspired by Fobet Media and Thriving Studios—free of floating clutter, wavy background lines, or buzzwords like "Elite Personal Branding".
  - *Color Palette & Mood*:
    - Dominant Canvas (`60%`): Deep obsidian zinc (`#09090b`).
    - Structural Surfaces (`30%`): Elevated zinc cards (`#121215` / `bg-zinc-900/60`), subtle hairline borders (`border-zinc-800/80`), and readable neutral prose (`text-zinc-400`).
    - Accent & Ambient Glow (`10%`): Crisp violet (`#8b5cf6` / `#a855f7`) paired with warm amber (`#f59e0b`) ambient backlights behind the 3 tilted smartphone frames.
  - *Typography & Hierarchy*:
    - Display & Headlines: `Outfit` (`font-display`), bold/extrabold with tight tracking and `text-wrap: balance` to prevent orphan words.
    - Body Copy: `Inter` (`font-sans`), clean 16px–18px measure with generous line-height.
    - Metrics & View Counts: `tabular-nums` for crisp alignment in stats and video badges.
  - *Component Styling & Layout*:
    - Smartphone Frames: `rounded-[32px] border-[6px] border-zinc-800 bg-black shadow-2xl` with subtle tilts (`-rotate-2`, `rotate-0`, `rotate-2` on desktop), top-left large circular speaker status button, and bottom gradient scrim housing the Client Name + View Count badge.
- **Interactive Feedback & Motion**:
  - Smooth 150–200ms hover elevation on phone frames and cards, instant audio state switching with visual sound-wave/speaker indicators, and smooth accordion transitions in the founder FAQ.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Native HTML5 `<video>` with Reliable Direct MP4 Streams + Local `/videos/*.mp4` Support**
  - *Chosen Approach*: Use fast, reliable direct `.mp4` CDN URLs by default in central configuration alongside clear inline documentation for dropping local `/videos/*.mp4` files into `public/videos/`.
  - *Why*: Third-party iframe embeds (YouTube/Vimeo) show heavy player chrome, block hover-to-unmute programmatic audio control, and fail or lag on initial load. Native `<video>` elements guarantee instant `autoPlay`, `loop`, `playsInline`, and zero-latency single-channel audio switching.
  - *Alternatives Considered*: Vimeo/YouTube iframes (rejected due to slow loading, player clutter, and inability to coordinate seamless hover/click unmute across multiple frames).
- **Decision 2 — Centralized Single-Audio Controller State**
  - *Chosen Approach*: Manage `activeAudioId: string | null` in the showcase component and synchronize `videoRef.current.muted = (video.id !== activeAudioId)` across all mounted video refs, paired with a global first-interaction listener to unlock browser audio context seamlessly.
  - *Why*: Guarantees that two videos never play audio simultaneously while respecting browser autoplay policies without throwing unhandled promise rejections.
  - *Alternatives Considered*: Independent mute state per card (rejected because unmuting multiple cards creates overlapping audio chaos).

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```
┌──────────────────────────────────────────────────────────────────────────┐
│                     Central Agency Config & Data Store                   │
│  • Brand Positioning ("Done-For-You Personal Branding Agency")           │
│  • SHOWCASE_VIDEOS (3 Hero 9:16 Reels + Filterable Portfolio Items)      │
│  • PROTOCOL_STEPS (01 Research -> 05 Social Media Management)            │
│  • SERVICES_LIST, STATS_METRICS, FOUNDER_FAQS, Contact & Booking URL     │
└───────────────────┬───────────────────────────────┬──────────────────────┘
                    │                               │
                    ▼                               ▼
┌───────────────────────────────────────┐ ┌────────────────────────────────┐
│            Home Experience            │ │    Services / About / Pages    │
│  ├─ 1. Hero Section (Pill + CTAs)     │ │  ├─ Services: 5 Core Pillars   │
│  ├─ 2. Immediate 3-Phone VideoSlider  │ │  │   with deliverables & CTA   │
│  ├─ 3. 3-Card Simple Stats Bar        │ │  ├─ Portfolio: Full Filterable │
│  ├─ 4. 5-Step Branding Protocol       │ │  │   Video Showcase & Grid     │
│  └─ 5. Testimonials & Founder FAQ     │ │  ├─ About: Done-For-You Story  │
└───────────────────┬───────────────────┘ │  └─ Contact: Strategy Call     │
                    │                     └────────────────────────────────┘
                    ▼
┌──────────────────────────────────────────────────────────────────────────┐
│              VideoSlider (3-Phone Hero + Filterable Grid)                │
│  • Refs Registry: Map<videoId, HTMLVideoElement>                         │
│  • Audio Controller: activeAudioId (featured center card default)        │
│  • Browser Autoplay Unlock: Attempts unmuted center playback; falls      │
│    back to muted + unlocks on first user click/tap/hover                 │
│  • Phone Frame UI: Top-left Speaker SVG button + Bottom Client/Views     │
│  • Category Filter Tabs: All | Short-Form Reels | Motion | Long-Form     │
└──────────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State**:
  - `ShowcaseVideo`: `{ id: string; clientName: string; clientRole?: string; views: string; title: string; videoUrl: string; posterUrl?: string; category: 'Short-Form Reels' | 'Motion Graphics' | 'Long-Form'; isHeroPhone?: boolean; tiltClass?: string }`
  - `ProtocolStep`: `{ stepNumber: string; title: string; description: string; deliverables: string[] }`
  - `CoreService`: `{ id: string; number: string; title: string; subtitle: string; description: string; deliverables: string[] }`
- **Interactive Component & State Mapping**:
  - **Audio Exclusivity Handler (`handleToggleAudio(id)` / `handleCardHover(id)`)**: Updates `activeAudioId`, loops through `videoRefs.current`, sets `.muted = true` on all non-matching videos, and sets `.muted = false` (and calls `.play()`) on the target video.
  - **Video Fallback & Resilience**: If a custom local `.mp4` path isn't uploaded yet or fails, `onError` cleanly falls back to a verified backup stream or styled visual preview so a broken video frame never appears.
  - **Category Filter State (`activeCategory`)**: Filters the secondary portfolio grid instantaneously between all items, Short-Form Reels, Motion Graphics, and Long-Form content while maintaining single-audio coordination across both the 3 hero phones and the grid below.
