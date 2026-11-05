# Xdits Media — Founder Authority Hero, Scroll-Stacking Protocol & Lead Capture Modal

Enhance the Xdits Media experience with three high-converting Fobet Media-inspired upgrades: a 2-column Hero featuring an arched Founder portrait with floating authority badges, a compact sticky scroll-stacking 5-Step Protocol with dedicated visual slots, and a timed "Ready to Scale?" popup card.

## User Review & Critical Decisions

> [!IMPORTANT]
> The following design and functional decisions have been confirmed based on your answers and reference screenshots:

- **Confirmed Decision 1 — Sticky Scroll-Stacking 5-Step Protocol with Image Slots**: Replace the text-heavy protocol blocks with compact, scroll-animated sticky stacking cards (`position: sticky` with smooth scale/depth transitions). Each card pairs concise, scannable copy on the left with a dedicated 16:10 image/visual preview container on the right, configured in central settings so you can swap in custom images or brand graphics for every step.
- **Confirmed Decision 2 — 15-Second Session-Aware "Ready to Scale?" Modal**: A sleek dark lead-capture modal (`"Ready to Scale? Request a call and we'll get back to you."`) triggers automatically after 15 seconds of browsing once per session (`sessionStorage`), featuring white high-contrast inputs (Name, Email, Phone/WhatsApp, Website/Social Link) and a vibrant purple-to-fuchsia submit button.
- **Confirmed Decision 3 — Founder Authority Portrait in Hero**: Upgrade the Hero into a balanced 2-column layout with the headline and CTAs on the left and an arched portrait frame for **Ayan Bhattacharya (Founder)** on the right, complete with floating glass authority badges (`"Personal Branding Expert"`, `"260M+ Organic Views"`), quick social links (`Instagram`, `LinkedIn`), and an easily editable `founderImage` path in central configuration.

---

## 1. Overview & Core Concept

- **What It Does**:
  1. **Founder Authority Hero**: Gives the agency an immediate human face and credibility in the first viewport before visitors scroll into the 3-phone vertical video showcase right below.
  2. **Compact Scroll-Stacking 5-Step Protocol**: Makes the `"Just 2 Days In A Month"` / 5-Step Personal Branding workflow effortless to digest through progressive sticky card stacking and visual step illustrations.
  3. **Timed Exploration Lead Modal**: Captures warm visitors who are actively exploring the site without interrupting them on immediate arrival.
- **Target Audience / Persona**: Founders and creators evaluating Xdits Media who respond to human authority, visual clarity, and low-friction ways to request a strategy call.
- **Key Value**: Eliminates text fatigue in the protocol section, establishes personal founder trust in the Hero, and increases inbound call conversions across all pages.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Arrival & Founder Authority**: Visitors land on the 2-column Hero. On the left: the `"Done-For-You Personal Branding Agency"` pill, `"We make your personal brand impossible to ignore."` headline, concise subheadline, and `"Start Growing Now"` / `"See Results"` CTAs. On the right: the arched purple-lit portrait card of **Ayan Bhattacharya** with floating stat chips and social links.
  2. **Immediate Video Proof**: Right below the Hero split, the 3 tilted smartphone frames play vertical client reels with one-active-audio control.
  3. **Sticky Scroll-Stacking Protocol**: As visitors scroll through `"Just A Few Hours A Month — Our 5-Step Personal Branding Protocol"`, each compact card smoothly glides up and stacks over the previous step, showing a numbered badge (`01`–`05`), concise 1-sentence explanation, 2–3 key tags, and a dedicated visual/image frame on the right.
  4. **15-Second "Ready to Scale?" Popup**: After 15 seconds on the site, a centered dark modal with a glowing violet border fades in over a blurred backdrop. Visitors can submit their Name, Email, Phone/WhatsApp, and Social Link in seconds or dismiss it cleanly for the rest of their session.
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Fobet Media-inspired dark studio aesthetic (`#09090b`) with soft violet/purple radial spotlights, arched portrait geometry, and high-contrast white form inputs inside the popup modal.
  - *Typography & Hierarchy*: `Outfit` display headings, tight tracking, and concise single-sentence step descriptions so cards never feel cramped or wordy.
- **Interactive Feedback & Motion**:
  - Scroll-driven sticky card stacking with subtle top-offset increments (`top-24`, `top-28`, `top-32`, etc.) and entrance animations.
  - Floating subtle bobbing motion on the Founder Hero authority chips.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Easy Image Customization via Central Config + Styled Visual Fallbacks**
  - *Chosen Approach*: Add `founderProfile` (`name`, `role`, `imageUrl`, `badges`, `instagram`, `linkedin`) and `imageUrl` fields on each `PROTOCOL_STEPS` item in central configuration, paired with resilient visual fallback graphics if a custom local image path hasn't been uploaded yet.
  - *Why*: Lets you drop your own cutout photo (e.g., `/founder.png`) and custom step images into `public/` and update one line in `config.ts`, while looking complete and high-end out of the box.
- **Decision 2 — Once-Per-Session Timed Modal (`15s` Dwell Time)**
  - *Chosen Approach*: Track modal display in `sessionStorage` (`xdits_scale_modal_seen`) and suppress it if the user is already on the `/contact` booking page.
  - *Why*: Complies with non-intrusive UX standards (never fires at 0s on page load and never nags a user who already closed it or is already booking a call).

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```
┌──────────────────────────────────────────────────────────────────────────┐
│                     Central Agency Config (config.ts)                    │
│  • FOUNDER_PROFILE (Name, Role, Portrait URL, Floating Stat Badges)      │
│  • PROTOCOL_STEPS (01–05 with concise copy + step imageUrl & tags)       │
│  • SHOWCASE_VIDEOS, CORE_SERVICES, AGENCY_STATS, FOUNDER_FAQS            │
└───────────────────┬───────────────────────────────┬──────────────────────┘
                    │                               │
                    ▼                               ▼
┌───────────────────────────────────────┐ ┌────────────────────────────────┐
│            Home Experience            │ │   Global App Shell (App.tsx)   │
│  ├─ 1. 2-Col Hero + Founder Arch Card │ │  ├─ CustomCursor & Navbar      │
│  ├─ 2. 3-Phone Tilted Video Showcase  │ │  ├─ LeadCaptureModal (15s      │
│  ├─ 3. 3-Card Simple Stats Bar        │ │  │   timer + sessionStorage)   │
│  ├─ 4. Sticky Scroll-Stack Protocol   │ │  └─ Routes & Footer            │
│  └─ 5. Testimonials & Founder FAQ     │ └────────────────────────────────┘
└───────────────────────────────────────┘
```

- **Data Model & State**:
  - `FounderProfile`: `{ name: string; role: string; imageUrl: string; topLeftBadge: { title: string; subtitle?: string }; topRightBadge: { title: string; subtitle?: string }; instagram: string; linkedin: string }`
  - `ProtocolStep`: `{ step: string; title: string; subtitle: string; shortDescription: string; tags: string[]; timeRequired: string; imageUrl: string }`
  - `LeadCaptureModalState`: `{ isOpen: boolean; isSubmitting: boolean; isSubmitted: boolean; name: string; email: string; phone: string; socialLink: string }`
- **Interactive Component & State Mapping**:
  - **Hero Founder Card**: Renders the arched gradient frame (`rounded-t-full`), founder cutout/portrait image with automatic fallback, floating left/right glassmorphic badges, and vertical Instagram/LinkedIn icon pill on the right edge.
  - **Sticky Protocol Cards**: Each of the 5 cards uses `sticky` positioning with progressive `top` offsets (`calc(6rem + idx * 1.25rem)`) and a 2-column internal grid (Left: Step number, title, short description, and 3 pill tags; Right: 16:10 rounded image container with step visual preview).
  - **LeadCaptureModal**: Starts a 15,000ms timer on mount if `sessionStorage.getItem('xdits_scale_modal_seen')` is not set; submits directly to Formspree (`CONFIG.contact.formspreeId`) and displays an instant confirmation state or closes cleanly on `Escape` / backdrop click.
