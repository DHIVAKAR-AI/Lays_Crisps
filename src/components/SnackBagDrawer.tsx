'use client';

import type { BagItem } from '@/types/lays';

interface SnackBagDrawerProps {
  isOpen: boolean;
  bag: BagItem[];
  confirmationMsg: string | null;
  onClose: () => void;
  onChangeQty: (flavorId: string, delta: number) => void;
  onCheckout: () => void;
}

export function SnackBagDrawer({
  isOpen,
  bag,
  confirmationMsg,
  onClose,
  onChangeQty,
  onCheckout,
}: SnackBagDrawerProps) {
  if (!isOpen) return null;

  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      id="bag-drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Snack Bag"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col justify-between p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-amber-200 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛍️</span>
            <h2 className="font-display font-bold text-2xl text-lays-dark">Your Snack Bag</h2>
          </div>
          <button
            id="close-bag-btn"
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 font-bold text-stone-700 cursor-pointer"
            aria-label="Close snack bag"
          >
            ✕
          </button>
        </div>

        {/* Bag Items List */}
        <div id="bag-items-container" className="flex-1 overflow-y-auto py-4 space-y-3">
          {bag.length === 0 ? (
            <div className="text-center py-12 text-stone-500">
              <p className="text-4xl mb-2">🥔</p>
              <p className="font-bold text-stone-700">Your Snack Bag is empty</p>
              <p className="text-xs mt-1">Pick a flavor from the lineup to start your bundle.</p>
            </div>
          ) : (
            bag.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 bg-amber-50/80 border border-amber-200 rounded-2xl p-3.5"
              >
                <div>
                  <div className="font-bold text-sm text-lays-dark">{item.name}</div>
                  <div className="text-xs text-stone-600">
                    ${(item.price * item.qty).toFixed(2)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeQty(item.id, -1)}
                    className="w-7 h-7 rounded-full bg-white border border-amber-300 font-bold text-sm hover:bg-amber-100 cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="font-bold text-sm w-5 text-center">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => onChangeQty(item.id, 1)}
                    className="w-7 h-7 rounded-full bg-white border border-amber-300 font-bold text-sm hover:bg-amber-100 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Bag Footer & Order Confirmation */}
        <div className="border-t border-amber-200 pt-4 space-y-3">
          <div className="flex items-center justify-between text-base font-bold text-lays-dark">
            <span>Subtotal</span>
            <span id="bag-subtotal" className="font-display text-xl">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <button
            id="checkout-bag-btn"
            type="button"
            disabled={bag.length === 0}
            onClick={onCheckout}
            className="w-full bg-lays-yellow hover:bg-lays-gold text-lays-dark font-extrabold py-3.5 rounded-2xl border-2 border-amber-500 shadow-sm transition-all active:scale-[0.98] disabled:opacity-40 cursor-pointer"
          >
            Reserve Snack Bundle
          </button>

          {confirmationMsg && (
            <div
              id="bag-confirmation-msg"
              className="text-xs sm:text-sm font-semibold text-green-800 bg-green-100 border border-green-300 rounded-xl p-3"
            >
              {confirmationMsg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
