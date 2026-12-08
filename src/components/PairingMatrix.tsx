'use client';

import { PAIRINGS_DATA } from '@/data/flavors';

interface PairingMatrixProps {
  onAddFlavor: (flavorId: string) => void;
}

export function PairingMatrix({ onAddFlavor }: PairingMatrixProps) {
  return (
    <section id="pairings" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-lays-red">
            Snack Combos
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-lays-dark mt-1">
            Dip &amp; Pairing Matrix
          </h2>
        </div>
        <span className="text-xs sm:text-sm font-semibold text-stone-600 bg-white px-4 py-2 rounded-full border border-amber-200">
          Click any pairing card to add the recommended bag
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {PAIRINGS_DATA.map((item) => (
          <div
            key={item.flavorId}
            className="pairing-card group bg-white rounded-3xl p-5 border border-amber-200 hover:border-lays-red shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${item.tagClass}`}>
                  {item.tagLabel}
                </span>
                <img
                  src={item.packSrc}
                  alt={item.title}
                  className="w-12 h-12 object-contain shrink-0 -mt-1 group-hover:scale-110 transition-transform drop-shadow-sm"
                />
              </div>
              <h3 className="font-display font-bold text-lg text-lays-dark mt-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-1.5">{item.description}</p>
            </div>
            <button
              type="button"
              onClick={() => onAddFlavor(item.flavorId)}
              className="mt-4 w-full py-2 rounded-xl bg-amber-100 hover:bg-lays-yellow text-lays-dark font-bold text-xs transition-colors cursor-pointer"
            >
              {item.buttonLabel}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
