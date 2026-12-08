import { FARM_PILLARS } from '@/data/flavors';

export function FarmPromiseSection() {
  return (
    <section id="promise" className="relative bg-white py-14 sm:py-20 border-y border-amber-200 overflow-hidden">
      <div className="crisp-sprinkle-band h-5 w-full absolute top-0 inset-x-0 opacity-70 pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-lays-red">
            Our Craft
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-lays-dark mt-1">
            From Sunlit Fields to Crisp Perfection
          </h2>
          <p className="text-stone-600 mt-2 text-sm sm:text-base">
            A modular snack framework highlighting quality standards, cut styles, and freshness
            checkpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FARM_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-amber-50/70 rounded-3xl p-6 sm:p-7 border border-amber-200"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${pillar.iconBgClass} flex items-center justify-center text-2xl mb-4 shadow-sm`}
              >
                {pillar.icon}
              </div>
              <h3 className="font-display font-bold text-xl text-lays-dark mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
