import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  SHOWCASE_VIDEOS,
  ShowcaseVideo,
  VideoCategory,
} from '../config';

interface VideoSliderProps {
  showHeroPhones?: boolean;
  showFilterGrid?: boolean;
  initialCategory?: 'All' | VideoCategory;
}

const FALLBACK_MP4 =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

/**
 * Clean Speaker On / Speaker Muted SVG Icons
 */
function SpeakerOnIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function SpeakerMutedIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

export default function VideoSlider({
  showHeroPhones = true,
  showFilterGrid = true,
  initialCategory = 'All',
}: VideoSliderProps) {
  const heroVideos = SHOWCASE_VIDEOS.filter((v) => v.isHeroPhone).slice(0, 3);
  const gridVideos = SHOWCASE_VIDEOS.filter((v) => !v.isHeroPhone);

  // Featured center video ID (index 1 of heroVideos)
  const featuredCenterId = heroVideos[1]?.id || heroVideos[0]?.id || null;

  // Track which single video is currently playing audio
  const [activeAudioId, setActiveAudioId] = useState<string | null>(featuredCenterId);
  // Track whether browser actually allowed unmuted audio yet
  const [isAudioUnlocked, setIsAudioUnlocked] = useState<boolean>(false);
  // Track active category tab for the filterable grid
  const [selectedCategory, setSelectedCategory] = useState<'All' | VideoCategory>(
    initialCategory
  );

  // Registry of all video elements by ID
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const desiredAudioIdRef = useRef<string | null>(featuredCenterId);

  useEffect(() => {
    desiredAudioIdRef.current = activeAudioId;
  }, [activeAudioId]);

  /**
   * Synchronize all video elements so ONLY `targetId` is unmuted
   * and all other videos are strictly muted.
   */
  const syncAudioAcrossVideos = useCallback((targetId: string | null) => {
    Object.entries(videoRefs.current).forEach(([id, videoEl]) => {
      if (!videoEl) return;

      if (targetId && id === targetId) {
        videoEl.muted = false;
        videoEl.volume = 0.85;
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsAudioUnlocked(true);
            })
            .catch(() => {
              // Browser blocked unmuted autoplay prior to user interaction;
              // keep playing muted until first click/tap/hover
              videoEl.muted = true;
              videoEl.play().catch(() => {});
              setIsAudioUnlocked(false);
            });
        }
      } else {
        videoEl.muted = true;
        if (videoEl.paused) {
          videoEl.play().catch(() => {});
        }
      }
    });
  }, []);

  // Attempt unmuted playback on the featured center video on mount
  useEffect(() => {
    if (!showHeroPhones || !featuredCenterId) return;
    const timer = setTimeout(() => {
      syncAudioAcrossVideos(featuredCenterId);
    }, 150);
    return () => clearTimeout(timer);
  }, [featuredCenterId, showHeroPhones, syncAudioAcrossVideos]);

  // Unlock unmuted audio on first user click/tap anywhere on the document
  useEffect(() => {
    if (isAudioUnlocked) return;

    const handleFirstUserInteraction = () => {
      const targetId = desiredAudioIdRef.current;
      if (targetId) {
        const videoEl = videoRefs.current[targetId];
        if (videoEl) {
          videoEl.muted = false;
          videoEl.volume = 0.85;
          videoEl
            .play()
            .then(() => {
              setIsAudioUnlocked(true);
            })
            .catch(() => {});
        }
      }
    };

    window.addEventListener('click', handleFirstUserInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstUserInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstUserInteraction);
      window.removeEventListener('touchstart', handleFirstUserInteraction);
    };
  }, [isAudioUnlocked]);

  /**
   * Toggle sound when clicking a phone card or its top-left speaker button
   */
  const handleToggleSound = (videoId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    const isCurrentlyUnmuted = activeAudioId === videoId && isAudioUnlocked;
    const nextAudioId = isCurrentlyUnmuted ? null : videoId;

    setActiveAudioId(nextAudioId);
    desiredAudioIdRef.current = nextAudioId;
    syncAudioAcrossVideos(nextAudioId);
  };

  /**
   * Unmute hovered card and automatically mute all other cards
   */
  const handleCardHover = (videoId: string) => {
    setActiveAudioId(videoId);
    desiredAudioIdRef.current = videoId;
    syncAudioAcrossVideos(videoId);
  };

  const filteredGridVideos =
    selectedCategory === 'All'
      ? gridVideos
      : gridVideos.filter((v) => v.category === selectedCategory);

  const filterTabs: Array<'All' | VideoCategory> = [
    'All',
    'Short-Form Reels',
    'Motion Graphics',
    'Long-Form',
  ];

  const getTiltTransform = (tiltAngle?: 'left' | 'center' | 'right', index?: number) => {
    if (tiltAngle === 'left' || index === 0) {
      return 'lg:-rotate-2 lg:translate-y-3 hover:rotate-0 hover:translate-y-0';
    }
    if (tiltAngle === 'right' || index === 2) {
      return 'lg:rotate-2 lg:translate-y-3 hover:rotate-0 hover:translate-y-0';
    }
    return 'lg:rotate-0 lg:-translate-y-2 lg:scale-[1.03] hover:scale-[1.05]';
  };

  const getAmbientGlowClass = (index: number) => {
    if (index === 0) {
      return 'from-amber-500/25 via-purple-600/20 to-transparent';
    }
    if (index === 1) {
      return 'from-purple-500/35 via-amber-500/25 to-violet-600/25';
    }
    return 'from-violet-600/25 via-amber-500/20 to-transparent';
  };

  return (
    <div className="w-full">
      {/* =====================================================================
          PART 1: 3-PHONE TILTED VERTICAL SHOWCASE (9:16)
      ===================================================================== */}
      {showHeroPhones && (
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          {/* Unified soft warm amber + purple atmospheric glow behind the 3 phones */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 top-8 bottom-8 -z-10 rounded-[48px] bg-gradient-to-r from-amber-500/15 via-purple-600/25 to-amber-500/15 blur-3xl opacity-90"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9 items-center">
            {heroVideos.map((video, index) => {
              const isPlayingSound = activeAudioId === video.id && isAudioUnlocked;

              return (
                <div
                  key={video.id}
                  onMouseEnter={() => handleCardHover(video.id)}
                  onClick={() => handleToggleSound(video.id)}
                  className={`group relative mx-auto w-full max-w-[320px] sm:max-w-[340px] cursor-pointer transition-all duration-300 ease-out ${getTiltTransform(
                    video.tiltAngle,
                    index
                  )}`}
                >
                  {/* Individual Phone Ambient Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-3 -z-10 rounded-[40px] bg-gradient-to-br ${getAmbientGlowClass(
                      index
                    )} blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  {/* Smartphone Frame */}
                  <div
                    className={`relative aspect-[9/16] w-full overflow-hidden rounded-[32px] border-[6px] bg-black shadow-2xl transition-colors duration-300 ${
                      isPlayingSound
                        ? 'border-violet-500/80 shadow-[0_0_40px_rgba(139,92,246,0.35)]'
                        : 'border-zinc-800 group-hover:border-zinc-700'
                    }`}
                  >
                    {/* Top Phone Speaker Notch */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-30 h-1.5 w-16 rounded-full bg-zinc-800/90"
                    />

                    {/* Top-Left Circular Sound Status Button */}
                    <button
                      type="button"
                      onClick={(e) => handleToggleSound(video.id, e)}
                      aria-label={isPlayingSound ? 'Mute video audio' : 'Unmute video audio'}
                      className={`absolute top-4 left-4 z-30 flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 ${
                        isPlayingSound
                          ? 'bg-violet-600 text-white border-violet-400/50 shadow-lg scale-105'
                          : 'bg-black/70 text-zinc-200 border-white/15 hover:bg-black/90 hover:text-white hover:scale-105'
                      }`}
                    >
                      {isPlayingSound ? <SpeakerOnIcon /> : <SpeakerMutedIcon />}
                    </button>

                    {/* Subtle Audio Status Label in Top-Right when Active */}
                    <div className="absolute top-5 right-4 z-30 pointer-events-none">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide backdrop-blur-md transition-opacity duration-200 ${
                          isPlayingSound
                            ? 'bg-violet-600/90 text-white opacity-100'
                            : 'bg-black/60 text-zinc-300 opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        {isPlayingSound ? 'Sound On' : 'Click for Sound'}
                      </span>
                    </div>

                    {/* HTML5 Direct MP4 Video */}
                    <video
                      ref={(el) => {
                        videoRefs.current[video.id] = el;
                      }}
                      src={video.videoUrl}
                      autoPlay
                      loop
                      playsInline
                      muted={!(activeAudioId === video.id && isAudioUnlocked)}
                      preload="auto"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src !== FALLBACK_MP4) {
                          target.src = video.fallbackVideoUrl || FALLBACK_MP4;
                          target.play().catch(() => {});
                        }
                      }}
                      className="h-full w-full object-cover"
                    />

                    {/* Bottom Scrim + Client Name & View Count Badge */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-5 pt-16">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div>
                          <p className="text-sm font-semibold text-white leading-tight">
                            {video.clientName}
                          </p>
                          <p className="text-xs text-zinc-400">{video.clientRole}</p>
                        </div>
                        <span className="shrink-0 rounded-lg bg-amber-500/20 border border-amber-400/30 px-2.5 py-1 text-xs font-semibold text-amber-300 tabular-nums">
                          {video.views}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                        {video.title}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =====================================================================
          PART 2: FILTERABLE PORTFOLIO GRID (Short-Form, Motion, Long-Form)
      ===================================================================== */}
      {showFilterGrid && (
        <div
          id="portfolio-grid"
          className={`${showHeroPhones ? 'mt-24 pt-16 border-t border-zinc-800/80' : ''}`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-2">
                Selected Client Results
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Explore Work by Format
              </h3>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-zinc-900 border border-zinc-800 self-start">
              {filterTabs.map((tab) => {
                const isActive = selectedCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedCategory(tab)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800/70'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Video Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGridVideos.map((video: ShowcaseVideo) => {
              const isPlayingSound = activeAudioId === video.id && isAudioUnlocked;
              const isLongForm = video.category === 'Long-Form';

              return (
                <div
                  key={video.id}
                  onMouseEnter={() => handleCardHover(video.id)}
                  onClick={() => handleToggleSound(video.id)}
                  className={`group relative overflow-hidden rounded-[28px] border-[4px] bg-zinc-950 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isPlayingSound
                      ? 'border-violet-500/80 shadow-[0_0_30px_rgba(139,92,246,0.25)]'
                      : 'border-zinc-800/90 hover:border-zinc-700'
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-black ${
                      isLongForm ? 'aspect-video' : 'aspect-[9/16] max-h-[460px]'
                    }`}
                  >
                    {/* Top-Left Circular Sound Button */}
                    <button
                      type="button"
                      onClick={(e) => handleToggleSound(video.id, e)}
                      aria-label={isPlayingSound ? 'Mute video audio' : 'Unmute video audio'}
                      className={`absolute top-3.5 left-3.5 z-30 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 ${
                        isPlayingSound
                          ? 'bg-violet-600 text-white border-violet-400/50 shadow-lg'
                          : 'bg-black/70 text-zinc-200 border-white/15 hover:bg-black/90 hover:text-white'
                      }`}
                    >
                      {isPlayingSound ? <SpeakerOnIcon /> : <SpeakerMutedIcon />}
                    </button>

                    <video
                      ref={(el) => {
                        videoRefs.current[video.id] = el;
                      }}
                      src={video.videoUrl}
                      autoPlay
                      loop
                      playsInline
                      muted={!(activeAudioId === video.id && isAudioUnlocked)}
                      preload="metadata"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src !== FALLBACK_MP4) {
                          target.src = video.fallbackVideoUrl || FALLBACK_MP4;
                          target.play().catch(() => {});
                        }
                      }}
                      className="h-full w-full object-cover"
                    />

                    {/* Bottom Gradient Overlay */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/65 to-transparent p-5 pt-14">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {video.clientName}
                          </p>
                          <p className="text-xs text-zinc-400">
                            {video.clientRole} · {video.category}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-lg bg-amber-500/20 border border-amber-400/30 px-2.5 py-1 text-xs font-semibold text-amber-300 tabular-nums">
                          {video.views}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 line-clamp-2">
                        {video.title}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
