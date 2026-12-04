'use client';

import { useState } from 'react';
import { SUPERFANS_DATA } from '@/data/flavors';

export function SuperFansSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = SUPERFANS_DATA.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const firstReview = SUPERFANS_DATA[activeIndex];
  const secondReview = SUPERFANS_DATA[(activeIndex + 1) % total];
  const visiblePair = [firstReview, secondReview];

  return (
    <section
      id="superfans"
      className="py-16 sm:py-24 bg-gradient-to-b from-amber-100/70 via-lays-yellow/25 to-amber-100/70 border-t border-amber-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative bg-gradient-to-br from-lays-crimson via-[#8B0C20] to-[#5F0614] rounded-3xl px-6 py-8 sm:px-10 sm:py-10 shadow-2xl border-2 border-lays-yellow/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-start">
            {/* Left Intro Column */}
            <div className="lg:col-span-4 text-white flex flex-col justify-between">
              <div>
                {/* Overlapping Quote Mark Badge */}
                <div
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-lays-yellow text-lays-dark shadow-xl border-4 border-white/90 -mt-14 sm:-mt-16 mb-5 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 fill-current" viewBox="0 0 24 24">
                    <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
                  </svg>
                </div>

                <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-lays-yellow mb-2">
                  Lay&apos;s SuperFans
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
                  What Lay&apos;s SuperFans Say
                </h2>
                <p className="text-sm sm:text-base text-amber-100/90 mt-3 leading-relaxed">
                  Real snack lovers sharing their go-to flavors, crisp textures, and favorite
                  party-pack moments from every bag.
                </p>
              </div>

              <div className="mt-6">
                <a
                  href="#flavors"
                  className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-lays-yellow transition-colors group"
                >
                  <span>Read More</span>
                  <span className="w-6 h-6 rounded-full bg-white text-lays-crimson group-hover:bg-lays-yellow group-hover:text-lays-dark flex items-center justify-center transition-colors">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            {/* Right SuperFan Testimonial Cards & Carousel Controls */}
            <div className="lg:col-span-8 lg:-mt-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {visiblePair.map((review, idx) => (
                  <article
                    key={`${review.id}-${activeIndex}-${idx}`}
                    className={`bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col justify-between ${
                      idx === 1 ? 'hidden md:flex' : 'flex'
                    }`}
                  >
                    {/* Top Portrait Image Header */}
                    <div
                      className={`relative h-48 sm:h-52 bg-gradient-to-br ${review.backdropClass} overflow-hidden flex items-end justify-center`}
                    >
                      <span className="absolute top-3 left-3 z-10 bg-white/90 text-lays-dark text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-sm">
                        {review.flavorTag}
                      </span>
                      <img
                        src={review.poseSrc}
                        alt={`${review.fanName} enjoying Lay's ${review.flavorTag}`}
                        className="h-full w-full object-contain object-bottom scale-110 origin-bottom drop-shadow-[0_10px_14px_rgba(0,0,0,0.18)]"
                      />
                    </div>

                    {/* Curved White Card Body */}
                    <div className="bg-white rounded-t-[1.75rem] -mt-5 relative z-10 px-5 pt-5 pb-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display font-bold text-base sm:text-lg text-lays-dark">
                          {review.headline}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2">
                          {review.quote}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-4 mt-4 border-t border-stone-100">
                        <span className="font-display font-bold text-sm sm:text-base text-lays-dark">
                          {review.fanName}
                        </span>
                        <div
                          className="flex items-center gap-0.5 text-amber-400"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({ length: review.rating }).map((_, starIdx) => (
                            <svg
                              key={starIdx}
                              className="w-4 h-4 fill-current"
                              viewBox="0 0 20 20"
                              aria-hidden="true"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Bottom Navigation Arrows & Pagination Dots */}
              <div className="flex items-center justify-between mt-5 px-1">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous SuperFan review"
                    className="w-9 h-9 rounded-full bg-lays-yellow hover:bg-white text-lays-dark shadow-md flex items-center justify-center transition-all active:scale-90 cursor-pointer"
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
                    type="button"
                    onClick={handleNext}
                    aria-label="Next SuperFan review"
                    className="w-9 h-9 rounded-full bg-lays-yellow hover:bg-white text-lays-dark shadow-md flex items-center justify-center transition-all active:scale-90 cursor-pointer"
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
                </div>

                <div className="flex items-center gap-2" role="tablist" aria-label="SuperFan review slides">
                  {SUPERFANS_DATA.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show review by ${item.fanName}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          isActive ? 'w-6 bg-lays-yellow' : 'w-2.5 bg-white/45 hover:bg-white/75'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
