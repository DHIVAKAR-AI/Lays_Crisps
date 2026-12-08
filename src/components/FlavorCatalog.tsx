'use client';

import { useMemo, useState } from 'react';
import { FLAVORS_DATA } from '@/data/flavors';
import type { FilterCategory, Flavor } from '@/types/lays';

interface FlavorCatalogProps {
  onOpenModal: (flavor: Flavor) => void;
  onAddFlavor: (flavorId: string) => void;
}

const FILTER_OPTIONS: { value: FilterCategory; label: string }[] = [
  { value: 'all', label: 'All Flavors' },
  { value: 'classic', label: '✨ Classic & Savory' },
  { value: 'bold', label: '🔥 Bold & Spicy' },
  { value: 'kettle', label: '🍯 Kettle & Ridged' },
];

export function FlavorCatalog({ onOpenModal, onAddFlavor }: FlavorCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFlavors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FLAVORS_DATA.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleReset = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <section id="flavors" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-lays-red">
            Flavor Lineup
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-lays-dark mt-1">
            Find Your Crunch
          </h2>
        </div>

        {/* Search Input */}
        <div className="w-full md:w-80">
          <label htmlFor="flavor-search" className="sr-only">
            Search flavors
          </label>
          <div className="relative">
            <input
              id="flavor-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search flavors (e.g. BBQ, Herb, Spicy)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border-2 border-amber-200 focus:border-lays-red focus:outline-none text-sm font-medium text-stone-800 shadow-sm"
            />
            <span className="absolute left-3.5 top-2.5 text-stone-400">🔍</span>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        id="category-filters"
        className="flex flex-wrap gap-2.5 mb-8"
        role="group"
        aria-label="Filter flavors by category"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = activeCategory === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setActiveCategory(option.value)}
              className={
                isActive
                  ? 'bg-lays-dark text-white font-bold text-sm px-4 py-2 rounded-full transition-all cursor-pointer'
                  : 'bg-white hover:bg-amber-100 text-stone-700 border border-amber-200 font-bold text-sm px-4 py-2 rounded-full transition-all cursor-pointer'
              }
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Flavors Grid */}
      {filteredFlavors.length > 0 ? (
        <div id="flavors-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFlavors.map((flavor) => {
            const headerTextClass = flavor.lightText ? 'text-white' : 'text-lays-dark';
            const subTextClass = flavor.lightText ? 'text-white/90' : 'text-stone-800';

            return (
              <article
                key={flavor.id}
                className="group bg-white rounded-3xl border border-amber-200 hover:border-lays-red shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`relative bg-gradient-to-br ${flavor.accentClass} p-5 overflow-hidden`}>
                    {/* Soft radial spotlight behind pack */}
                    <div
                      className="pointer-events-none absolute inset-x-0 top-6 h-44 bg-[radial-gradient(circle,rgba(255,255,255,0.34)_0%,transparent_68%)]"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="bg-white/95 text-lays-dark text-xs font-extrabold px-3 py-1 rounded-full shadow-sm">
                        {flavor.badge}
                      </span>
                      <span className="text-2xl" aria-hidden="true">
                        {flavor.emoji}
                      </span>
                    </div>

                    <div className="relative z-10 h-44 sm:h-48 my-3 flex items-center justify-center overflow-hidden">
                      <img
                        src={flavor.imageSrc}
                        alt={`Lay's ${flavor.name} potato chips pack`}
                        className="h-full w-auto object-contain scale-110 group-hover:scale-[1.18] transition-transform duration-300 drop-shadow-[0_14px_18px_rgba(0,0,0,0.28)]"
                      />
                    </div>

                    <h3 className={`relative z-10 font-display font-bold text-2xl ${headerTextClass}`}>
                      {flavor.name}
                    </h3>
                    <p className={`relative z-10 text-xs sm:text-sm font-semibold mt-0.5 ${subTextClass}`}>
                      {flavor.tagline}
                    </p>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-sm text-stone-600 leading-relaxed">{flavor.description}</p>
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-4">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                            Crunch
                          </span>
                          <div
                            className="flex items-center gap-1 mt-1"
                            aria-label={`Crunch ${flavor.crunch} out of 5`}
                          >
                            {[1, 2, 3, 4, 5].map((level) => (
                              <span
                                key={level}
                                className={`w-3.5 h-1.5 rounded-full ${
                                  level <= flavor.crunch ? 'bg-lays-red' : 'bg-stone-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                            Heat
                          </span>
                          <div
                            className="flex items-center gap-1 mt-1"
                            aria-label={`Spice ${flavor.spice} out of 5`}
                          >
                            {[1, 2, 3, 4].map((level) => (
                              <span
                                key={level}
                                className={`w-2 h-2 rounded-full ${
                                  level <= flavor.spice ? 'bg-orange-500' : 'bg-stone-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                          {flavor.size}
                        </span>
                        <span className="font-display font-bold text-xl text-lays-dark">
                          ${flavor.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenModal(flavor)}
                    className="flex-1 py-2.5 px-3 rounded-xl border-2 border-amber-200 hover:border-lays-dark text-lays-dark font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    Discover More
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddFlavor(flavor.id)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-lays-red hover:bg-lays-crimson text-white font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-95 cursor-pointer"
                  >
                    + Add Bag
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div
          id="empty-flavors"
          className="text-center py-14 bg-white rounded-3xl border-2 border-dashed border-amber-200 mt-6"
        >
          <p className="text-4xl mb-2">🥔</p>
          <h3 className="font-display font-bold text-xl text-lays-dark">
            No matching crisps found
          </h3>
          <p className="text-sm text-stone-600 mt-1">
            Try clearing your search or switching to &quot;All Flavors&quot;.
          </p>
          <button
            id="reset-filters-btn"
            type="button"
            onClick={handleReset}
            className="mt-4 bg-lays-yellow hover:bg-lays-gold text-lays-dark font-bold text-sm px-5 py-2.5 rounded-full cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
