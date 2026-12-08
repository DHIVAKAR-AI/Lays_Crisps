'use client';

import { useEffect, useRef } from 'react';
import { HERO_POSE_IMAGES, SLIDE_POSE_MAP, SLIDER_PACKS } from '@/data/flavors';
import type { Flavor, SlideKey, SlidePoseMeta } from '@/types/lays';

interface HeroShowcaseProps {
  selectedFlavor: Flavor;
  poseOverride: SlidePoseMeta | null;
  onSelectFromSlider: (flavorId: string, poseMeta: SlidePoseMeta) => void;
  onSurpriseMe: () => void;
  onAddFlavor: (flavorId: string) => void;
}

export function HeroShowcase({
  selectedFlavor,
  poseOverride,
  onSelectFromSlider,
  onSurpriseMe,
  onAddFlavor,
}: HeroShowcaseProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const poseCardRef = useRef<HTMLDivElement | null>(null);
  const prevBtnRef = useRef<HTMLButtonElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);

  const offsetXRef = useRef(0);
  const manualDeltaRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragLastXRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const clickedSlideRef = useRef<HTMLElement | null>(null);
  const lastCenteredKeyRef = useRef<SlideKey | null>(null);

  const onSelectFromSliderRef = useRef(onSelectFromSlider);
  onSelectFromSliderRef.current = onSelectFromSlider;

  // Preload pose cutout images for instant slider-to-pose switches
  useEffect(() => {
    Object.values(SLIDE_POSE_MAP).forEach((entry) => {
      const preload = new Image();
      preload.src = entry.src;
    });
  }, []);

  // Continuous marquee + manual drag/wheel/button controls + center-frame pose sync
  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    const poseCard = poseCardRef.current;
    if (!track || !viewport || !poseCard) return;

    const slides = Array.from(track.querySelectorAll<HTMLElement>('[data-slide-key]')).map(
      (el) => ({
        el,
        img: el.querySelector<HTMLImageElement>('img'),
      })
    );
    if (!slides.length) return;

    let rafId = 0;
    let lastTime: number | null = null;

    const getLoopPeriod = () => track.scrollWidth / 2 || 1;
    const wrapOffset = (val: number, period: number) => ((val % period) + period) % period;

    const handleWheel = (e: WheelEvent) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!isHorizontal && !e.shiftKey) return;
      e.preventDefault();
      const delta = isHorizontal ? e.deltaX : e.deltaY;
      manualDeltaRef.current = 0;
      offsetXRef.current = wrapOffset(offsetXRef.current + delta, getLoopPeriod());
    };

    const handleDragStart = (e: DragEvent) => e.preventDefault();

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    track.addEventListener('dragstart', handleDragStart);

    const tick = (timestamp: number) => {
      if (lastTime === null) lastTime = timestamp;
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;

      const period = getLoopPeriod();

      if (!isDraggingRef.current) {
        if (Math.abs(manualDeltaRef.current) > 0.5) {
          const step = manualDeltaRef.current * Math.min(1, dt * 10);
          offsetXRef.current = wrapOffset(offsetXRef.current + step, period);
          manualDeltaRef.current -= step;
        } else {
          if (manualDeltaRef.current !== 0) {
            offsetXRef.current = wrapOffset(offsetXRef.current + manualDeltaRef.current, period);
            manualDeltaRef.current = 0;
          }
          const autoSpeed = period / 10;
          offsetXRef.current = wrapOffset(offsetXRef.current + autoSpeed * dt, period);
        }
      }

      track.style.transform = `translate3d(${-offsetXRef.current}px, 0, 0)`;

      const cardRect = poseCard.getBoundingClientRect();
      const frameCenterX = cardRect.left + cardRect.width / 2;
      const scaleRadius = Math.max(cardRect.width * 0.95, 260);

      let closestSlide: HTMLElement | null = null;
      let minDistance = Infinity;

      for (const { el, img } of slides) {
        const rect = el.getBoundingClientRect();
        const slideCenterX = rect.left + rect.width / 2;
        const distance = Math.abs(slideCenterX - frameCenterX);

        // Smoothly scale packet up to 4x bigger as it reaches the center behind the pose
        const proximity = Math.max(0, 1 - distance / scaleRadius);
        const eased = proximity * proximity * (3 - 2 * proximity);
        const packetScale = 1.1 * (1 + 3 * eased);

        el.style.zIndex = String(Math.round(eased * 10));
        if (img) {
          img.style.transform = `scale(${packetScale.toFixed(3)})`;
        }

        if (distance < minDistance) {
          minDistance = distance;
          closestSlide = el;
        }
      }

      const key = closestSlide?.getAttribute('data-slide-key') as SlideKey | null;
      if (key && key !== lastCenteredKeyRef.current) {
        lastCenteredKeyRef.current = key;
        const poseMeta = SLIDE_POSE_MAP[key];
        if (poseMeta) {
          onSelectFromSliderRef.current(poseMeta.flavorId, poseMeta);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      viewport.removeEventListener('wheel', handleWheel);
      track.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  const stepSlider = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstSlide = track.querySelector<HTMLElement>('[data-slide-key]');
    const slideWidth = firstSlide?.getBoundingClientRect().width || 240;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap) || 24;
    manualDeltaRef.current += direction * (slideWidth + gap);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragLastXRef.current = e.clientX;
    hasDraggedRef.current = false;
    clickedSlideRef.current =
      (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-slide-key]') ?? null;
    manualDeltaRef.current = 0;
    try {
      viewportRef.current?.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore capture errors on synthetic events
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    if (Math.abs(e.clientX - dragStartXRef.current) >= 6) {
      hasDraggedRef.current = true;
    }
    const dx = e.clientX - dragLastXRef.current;
    dragLastXRef.current = e.clientX;
    const period = trackRef.current.scrollWidth / 2 || 1;
    offsetXRef.current = (((offsetXRef.current - dx) % period) + period) % period;
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      viewportRef.current?.releasePointerCapture?.(e.pointerId);
    } catch {
      // Ignore capture release errors
    }

    if (
      e.type === 'pointerup' &&
      !hasDraggedRef.current &&
      clickedSlideRef.current &&
      poseCardRef.current
    ) {
      const cardRect = poseCardRef.current.getBoundingClientRect();
      const frameCenterX = cardRect.left + cardRect.width / 2;
      const slideRect = clickedSlideRef.current.getBoundingClientRect();
      const slideCenterX = slideRect.left + slideRect.width / 2;
      manualDeltaRef.current = slideCenterX - frameCenterX;
    }
    clickedSlideRef.current = null;
  };

  const activePoseSrc =
    poseOverride?.src || HERO_POSE_IMAGES[selectedFlavor.id] || HERO_POSE_IMAGES.classic;
  const activePoseAlt = poseOverride?.alt || `Enjoying Lay's ${selectedFlavor.name} crisps`;

  return (
    <section className="relative sunburst-bg border-b-4 border-lays-red overflow-hidden">
      {/* Hero Headline & Action Block: Compact Horizontal Bar Above the Slider */}
      <div className="relative z-20 max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3 sm:pt-5 sm:pb-4">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3 xl:gap-5">
          {/* Left: Badge, Headline & Description */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <h1 className="font-display font-bold text-xl sm:text-2xl text-lays-dark leading-tight tracking-tight">
                Big Flavor Starts With{' '}
                <span className="text-lays-red underline decoration-white decoration-2 underline-offset-4">
                  One Crisp
                </span>
                .
              </h1>
              <div className="inline-flex items-center gap-1.5 bg-white/95 text-lays-dark font-bold text-[11px] px-2.5 py-0.5 rounded-full shadow-sm whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-lays-red" />
                <span>100% Real Potatoes • Golden Crunch Every Time</span>
              </div>
            </div>
            <p className="text-xs sm:text-[13px] text-stone-800 font-medium leading-snug mt-1">
              Explore bold seasonings, classic sea-salt perfection, and hearty kettle-cooked waves.
              Filter flavors by vibe, inspect crunch &amp; heat profiles, and pack your custom snack
              bundle.
            </p>
          </div>

          {/* Right: Actions & Quick Stats in One Horizontal Row */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="#flavors"
              className="bg-lays-red hover:bg-lays-crimson text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all active:scale-95 whitespace-nowrap"
            >
              Explore Flavors
            </a>
            <button
              id="random-flavor-btn"
              type="button"
              onClick={onSurpriseMe}
              className="bg-white hover:bg-amber-50 text-lays-dark font-bold text-xs sm:text-sm px-4 py-2 rounded-full border border-lays-dark/15 shadow-sm transition-all active:scale-95 cursor-pointer whitespace-nowrap"
            >
              🎲 Surprise Me
            </button>

            <div className="hidden sm:block h-6 w-px bg-amber-700/20 mx-0.5" />

            {/* Quick Stats */}
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="bg-white/90 backdrop-blur rounded-xl px-2.5 py-1.5 border border-amber-300/70 flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-display font-bold text-sm text-lays-red leading-none">24h</span>
                <span className="text-[11px] font-semibold text-stone-700 leading-none">
                  Farm to Bag
                </span>
              </div>
              <div className="bg-white/90 backdrop-blur rounded-xl px-2.5 py-1.5 border border-amber-300/70 flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-display font-bold text-sm text-lays-dark leading-none">0g</span>
                <span className="text-[11px] font-semibold text-stone-700 leading-none">
                  Trans Fat
                </span>
              </div>
              <div className="bg-white/90 backdrop-blur rounded-xl px-2.5 py-1.5 border border-amber-300/70 flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-display font-bold text-sm text-lays-herb leading-none">GF</span>
                <span className="text-[11px] font-semibold text-stone-700 leading-none">
                  Gluten-Free Core
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Showcase Band Below Headline: Broad Horizontal Image Slider Behind Centered Signature Pick Pose */}
      <div className="relative w-full pb-12 sm:pb-16 pt-4 flex items-center justify-center">
        {/* Small Manual Left / Right Slider Controls */}
        <button
          ref={prevBtnRef}
          id="slider-prev-btn"
          type="button"
          aria-label="Previous flavor slide"
          onClick={() => stepSlider(1)}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-lays-yellow text-lays-dark border-2 border-lays-red/80 shadow-md flex items-center justify-center transition-all active:scale-90 cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          ref={nextBtnRef}
          id="slider-next-btn"
          type="button"
          aria-label="Next flavor slide"
          onClick={() => stepSlider(-1)}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-lays-yellow text-lays-dark border-2 border-lays-red/80 shadow-md flex items-center justify-center transition-all active:scale-90 cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Broad Horizontal Background Image Slider */}
        <div
          ref={viewportRef}
          id="signature-slider-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="absolute inset-x-0 inset-y-0 z-0 overflow-x-clip overflow-y-visible pointer-events-auto select-none cursor-grab active:cursor-grabbing touch-pan-y flex items-center"
          aria-label="Signature Pick broad horizontal background image slider"
        >
          <div ref={trackRef} id="signature-back-slider" className="signature-back-slider-track h-full items-center gap-6">
            {[0, 1].map((setIdx) =>
              SLIDER_PACKS.map((slide) => (
                <div
                  key={`${setIdx}-${slide.key}`}
                  data-slide-key={slide.key}
                  aria-hidden={setIdx === 1 || undefined}
                  className="w-44 sm:w-52 lg:w-60 h-48 sm:h-56 bg-transparent shrink-0 relative flex items-center justify-center cursor-pointer"
                >
                  <img
                    src={slide.packSrc}
                    alt={setIdx === 0 ? slide.packAlt : ''}
                    className="w-full h-full object-contain will-change-transform drop-shadow-[0_12px_16px_rgba(0,0,0,0.22)]"
                  />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Centered Foreground Signature Pick Pose (Transparent Background) */}
        <div className="relative z-10 w-full max-w-[26rem] px-4 sm:px-0 pointer-events-none">
          <div ref={poseCardRef} id="hero-pose-card" className="w-full bg-transparent">
            <div className="w-full h-80 sm:h-[22rem] flex items-end justify-center overflow-hidden">
              <img
                id="hero-pose-img"
                src={activePoseSrc}
                alt={activePoseAlt}
                draggable={false}
                className="h-full w-full object-contain object-bottom scale-[1.22] origin-bottom drop-shadow-[0_14px_20px_rgba(0,0,0,0.24)] select-none"
              />
            </div>

            <div className="pointer-events-auto bg-white/95 backdrop-blur rounded-2xl px-4 py-2.5 shadow-xl border-2 border-lays-red flex items-center justify-between gap-2">
              <div>
                <div className="text-xs text-stone-600 font-semibold">Crunch Rating</div>
                <div
                  id="hero-crunch-bars"
                  className="flex gap-1 mt-1"
                  aria-label={`Crunch ${selectedFlavor.crunch} out of 5`}
                >
                  {[1, 2, 3, 4, 5].map((level) => (
                    <span
                      key={level}
                      className={`w-4 sm:w-5 h-2 rounded-full ${
                        level <= selectedFlavor.crunch ? 'bg-lays-red' : 'bg-stone-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <button
                id="hero-add-btn"
                type="button"
                onClick={() => onAddFlavor(selectedFlavor.id)}
                className="bg-lays-red hover:bg-lays-crimson text-white font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2.5 rounded-xl shadow transition-all active:scale-95 cursor-pointer whitespace-nowrap"
              >
                + Add Bag (${selectedFlavor.price.toFixed(2)})
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
