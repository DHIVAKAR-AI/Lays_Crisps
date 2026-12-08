export function Footer() {
  return (
    <footer className="bg-lays-dark text-stone-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/lays-logo.png"
            alt="Lay's"
            className="h-12 w-auto object-contain drop-shadow"
          />
          <span className="text-sm text-stone-400">Interactive Snack Website Framework</span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          <a href="#flavors" className="hover:text-lays-yellow transition-colors">
            Flavors
          </a>
          <a href="#superfans" className="hover:text-lays-yellow transition-colors">
            SuperFans
          </a>
          <a href="#promise" className="hover:text-lays-yellow transition-colors">
            Farm to Bag
          </a>
          <a href="#pairings" className="hover:text-lays-yellow transition-colors">
            Pairings
          </a>
          <a href="#faq" className="hover:text-lays-yellow transition-colors">
            FAQ
          </a>
        </div>
        <p className="text-xs text-stone-500">Build By Dhivakar Senthil</p>
      </div>
    </footer>
  );
}
