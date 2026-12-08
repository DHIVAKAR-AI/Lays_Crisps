'use client';

import { useEffect, useState } from 'react';
import { FLAVORS_DATA } from '@/data/flavors';
import type { Flavor } from '@/types/lays';

interface FlavorModalProps {
  flavor: Flavor | null;
  onClose: () => void;
  onAddFlavor: (flavorId: string) => void;
  onSelectFlavor: (flavor: Flavor) => void;
}

type ModalSection = 'description' | 'nutrition' | 'specs';

export function FlavorModal({
  flavor,
  onClose,
  onAddFlavor,
  onSelectFlavor,
}: FlavorModalProps) {
  const [openSection, setOpenSection] = useState<ModalSection>('description');

  useEffect(() => {
    setOpenSection('description');
  }, [flavor?.id]);

  if (!flavor) return null;

  const relatedFlavors = FLAVORS_DATA.filter((item) => item.id !== flavor.id).slice(0, 4);

  return (
    <div
      id="flavor-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-flavor-title"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 shadow-2xl border-4 border-lays-yellow relative">
        <button
          id="close-modal-btn"
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold flex items-center justify-center cursor-pointer"
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className="flex items-center gap-4 mb-4 pr-8">
          <div
            className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${flavor.accentClass} p-2 shrink-0 flex items-center justify-center shadow-sm`}
          >
            <img
              src={flavor.imageSrc}
              alt={`Lay's ${flavor.name} pack`}
              className="h-full w-auto object-contain scale-110 drop-shadow-[0_8px_12px_rgba(0,0,0,0.2)]"
            />
          </div>
          <div>
            <div
              id="modal-badge"
              className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-lays-yellow text-lays-dark mb-1.5"
            >
              {flavor.badge}
            </div>
            <h3
              id="modal-flavor-title"
              className="font-display font-bold text-2xl sm:text-3xl text-lays-dark leading-tight"
            >
              {flavor.name}
            </h3>
            <p className="text-xs font-semibold text-stone-500 mt-0.5">
              {flavor.size} • ${flavor.price.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Interactive Accordions: Description, Nutrition Facts & Crunch Profile */}
        <div className="space-y-2.5 my-4">
          <div className="border border-amber-200 rounded-2xl overflow-hidden bg-amber-50/50">
            <button
              type="button"
              onClick={() => setOpenSection(openSection === 'description' ? 'specs' : 'description')}
              className="w-full flex items-center justify-between px-4 py-3 font-bold text-sm text-lays-dark hover:bg-amber-100/60 transition-colors cursor-pointer"
              aria-expanded={openSection === 'description'}
            >
              <span>Description</span>
              <span className="text-lays-red font-extrabold">
                {openSection === 'description' ? '−' : '+'}
              </span>
            </button>
            {openSection === 'description' && (
              <p
                id="modal-flavor-desc"
                className="px-4 pb-3.5 text-sm text-stone-600 leading-relaxed"
              >
                {flavor.description}
              </p>
            )}
          </div>

          <div className="border border-amber-200 rounded-2xl overflow-hidden bg-amber-50/50">
            <button
              type="button"
              onClick={() => setOpenSection(openSection === 'nutrition' ? 'description' : 'nutrition')}
              className="w-full flex items-center justify-between px-4 py-3 font-bold text-sm text-lays-dark hover:bg-amber-100/60 transition-colors cursor-pointer"
              aria-expanded={openSection === 'nutrition'}
            >
              <span>Nutrition Facts</span>
              <span className="text-lays-red font-extrabold">
                {openSection === 'nutrition' ? '−' : '+'}
              </span>
            </button>
            {openSection === 'nutrition' && (
              <div className="px-4 pb-3.5 text-xs text-stone-700 space-y-2">
                <div className="font-semibold text-stone-500">
                  Serving Size: {flavor.nutrition.servingSize}
                </div>
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="bg-white rounded-xl p-2 border border-amber-200">
                    <div className="font-display font-bold text-base text-lays-dark">
                      {flavor.nutrition.calories}
                    </div>
                    <div className="text-[10px] font-semibold text-stone-500">Calories</div>
                  </div>
                  <div className="bg-white rounded-xl p-2 border border-amber-200">
                    <div className="font-display font-bold text-base text-lays-dark">
                      {flavor.nutrition.totalFat}
                    </div>
                    <div className="text-[10px] font-semibold text-stone-500">Total Fat</div>
                  </div>
                  <div className="bg-white rounded-xl p-2 border border-amber-200">
                    <div className="font-display font-bold text-base text-lays-dark">
                      {flavor.nutrition.sodium}
                    </div>
                    <div className="text-[10px] font-semibold text-stone-500">Sodium</div>
                  </div>
                  <div className="bg-white rounded-xl p-2 border border-amber-200">
                    <div className="font-display font-bold text-base text-lays-dark">
                      {flavor.nutrition.carbs}
                    </div>
                    <div className="text-[10px] font-semibold text-stone-500">Carbs</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border border-amber-200 rounded-2xl overflow-hidden bg-amber-50/50">
            <button
              type="button"
              onClick={() => setOpenSection(openSection === 'specs' ? 'description' : 'specs')}
              className="w-full flex items-center justify-between px-4 py-3 font-bold text-sm text-lays-dark hover:bg-amber-100/60 transition-colors cursor-pointer"
              aria-expanded={openSection === 'specs'}
            >
              <span>Crunch &amp; Spice Profile</span>
              <span className="text-lays-red font-extrabold">
                {openSection === 'specs' ? '−' : '+'}
              </span>
            </button>
            {openSection === 'specs' && (
              <div className="px-4 pb-3.5 grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white rounded-xl p-2.5 border border-amber-200">
                  <div className="text-[11px] font-bold text-stone-500 uppercase">Crunch Level</div>
                  <div id="modal-crunch-text" className="font-bold text-lays-dark mt-0.5">
                    {flavor.crunch} / 5 Crispness
                  </div>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-amber-200">
                  <div className="text-[11px] font-bold text-stone-500 uppercase">Spice Kick</div>
                  <div id="modal-spice-text" className="font-bold text-lays-red mt-0.5">
                    {flavor.spice === 0 ? 'Mild (No Heat)' : `${flavor.spice} / 5 Heat`}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          id="modal-add-btn"
          type="button"
          onClick={() => {
            onAddFlavor(flavor.id);
            onClose();
          }}
          className="w-full bg-lays-red hover:bg-lays-crimson text-white font-bold py-3.5 rounded-2xl shadow-md transition-all active:scale-[0.98] cursor-pointer"
        >
          Add to Snack Bag — ${flavor.price.toFixed(2)}
        </button>

        {/* Related Flavors Quick Switcher */}
        <div className="mt-5 pt-4 border-t border-amber-200">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 mb-2.5">
            Related Products
          </div>
          <div className="grid grid-cols-4 gap-2">
            {relatedFlavors.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectFlavor(rel)}
                className={`rounded-xl bg-gradient-to-br ${rel.accentClass} p-2 flex flex-col items-center justify-center hover:scale-105 transition-transform cursor-pointer shadow-sm`}
                title={rel.name}
              >
                <img
                  src={rel.imageSrc}
                  alt={rel.name}
                  className="h-12 w-auto object-contain drop-shadow"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
