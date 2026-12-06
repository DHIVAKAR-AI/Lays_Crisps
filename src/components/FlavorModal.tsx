'use client';

import type { Flavor } from '@/types/lays';

interface FlavorModalProps {
  flavor: Flavor | null;
  onClose: () => void;
  onAddFlavor: (flavorId: string) => void;
}

export function FlavorModal({ flavor, onClose, onAddFlavor }: FlavorModalProps) {
  if (!flavor) return null;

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
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border-4 border-lays-yellow relative">
        <button
          id="close-modal-btn"
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold flex items-center justify-center cursor-pointer"
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className="flex items-center gap-4 mb-3">
          <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${flavor.accentClass} p-2 shrink-0 flex items-center justify-center shadow-sm`}>
            <img
              src={flavor.imageSrc}
              alt={`Lay's ${flavor.name} pack`}
              className="h-full w-auto object-contain scale-110 drop-shadow-[0_8px_12px_rgba(0,0,0,0.2)]"
            />
          </div>
          <div>
            <div
              id="modal-badge"
              className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-lays-yellow text-lays-dark mb-2"
            >
              {flavor.badge}
            </div>
            <h3
              id="modal-flavor-title"
              className="font-display font-bold text-2xl sm:text-3xl text-lays-dark"
            >
              {flavor.name}
            </h3>
          </div>
        </div>
        <p
          id="modal-flavor-desc"
          className="text-sm sm:text-base text-stone-600 mt-2 leading-relaxed"
        >
          {flavor.description}
        </p>

        <div className="grid grid-cols-2 gap-4 my-5 bg-amber-50 p-4 rounded-2xl border border-amber-200">
          <div>
            <div className="text-xs font-bold text-stone-500 uppercase">Crunch Level</div>
            <div id="modal-crunch-text" className="font-bold text-lays-dark mt-0.5">
              {flavor.crunch} / 5 Crispness
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-stone-500 uppercase">Spice Kick</div>
            <div id="modal-spice-text" className="font-bold text-lays-red mt-0.5">
              {flavor.spice === 0 ? 'Mild (No Heat)' : `${flavor.spice} / 5 Heat`}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-stone-500 uppercase">Bag Size</div>
            <div id="modal-bag-size" className="font-bold text-lays-dark mt-0.5">
              {flavor.size}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-stone-500 uppercase">Price</div>
            <div id="modal-price" className="font-display font-bold text-lg text-lays-dark mt-0.5">
              ${flavor.price.toFixed(2)}
            </div>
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
          Add to Snack Bag
        </button>
      </div>
    </div>
  );
}
