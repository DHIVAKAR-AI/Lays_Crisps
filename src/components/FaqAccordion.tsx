'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/flavors';

export function FaqAccordion() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="faq" className="bg-white py-14 sm:py-20 border-t border-amber-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-lays-red">
            Quick Answers
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-lays-dark mt-1">
            Snack Framework FAQ
          </h2>
        </div>

        <div className="space-y-3" id="faq-accordion">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div
                key={item.id}
                className="border border-amber-200 rounded-2xl overflow-hidden bg-amber-50/40"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between text-left px-5 py-4 font-bold text-lays-dark hover:bg-amber-100/60 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className="text-xl font-bold text-lays-red">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-stone-700 leading-relaxed">
                    {item.codeHighlight ? (
                      <>
                        Yes! All catalog items live cleanly inside the{' '}
                        <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono text-xs">
                          {item.codeHighlight}
                        </code>{' '}
                        array in <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono text-xs">src/data/flavors.ts</code>{' '}
                        so you can add regional hits, update prices, or connect an external API.
                      </>
                    ) : (
                      item.answer
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
