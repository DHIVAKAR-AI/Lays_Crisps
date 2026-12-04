'use client';

import { useState } from 'react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#flavors', label: 'Flavors' },
  { href: '#superfans', label: 'SuperFans' },
  { href: '#promise', label: 'Farm to Bag' },
  { href: '#pairings', label: 'Dip & Pairings' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-lays-red text-white text-xs sm:text-sm font-semibold py-2 px-4 text-center">
        <span>
          🥔 Farm-grown potatoes • Kettle-cooked &amp; Classic crisps • Build your custom Snack Box below!
        </span>
      </div>

      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-amber-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Brand Wordmark & Sunburst Badge */}
          <a href="#" className="flex items-center gap-2.5 group focus:outline-none">
            <div className="relative flex items-center justify-center bg-lays-red text-lays-yellow font-display font-bold text-2xl sm:text-3xl px-4 py-1.5 rounded-2xl shadow-md border-2 border-lays-yellow transform -rotate-2 group-hover:rotate-0 transition-transform">
              Lay&apos;s
              <span className="ml-1 inline-block w-3 h-3 rounded-full bg-lays-yellow" />
            </div>
            <span className="hidden md:inline-block text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
              Snack Framework
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 font-semibold text-stone-700">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-lays-red transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions: Snack Bag Drawer Trigger & Mobile Menu Button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              id="open-bag-btn"
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 bg-lays-yellow hover:bg-lays-gold text-lays-dark font-bold text-sm px-4 py-2.5 rounded-full border-2 border-amber-500 shadow-sm active:scale-95 transition-all cursor-pointer"
              aria-label="Open snack box bag"
            >
              <span>🛍️</span>
              <span>Snack Bag</span>
              <span
                id="bag-count-badge"
                className="bg-lays-red text-white text-xs font-extrabold px-2 py-0.5 rounded-full"
              >
                {bagCount}
              </span>
            </button>

            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-lays-dark transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div id="mobile-menu" className="lg:hidden bg-white border-t border-amber-100 px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-xl font-semibold text-stone-700 hover:bg-amber-50 hover:text-lays-red"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
