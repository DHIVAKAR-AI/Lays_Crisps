'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FarmPromiseSection } from '@/components/FarmPromiseSection';
import { FlavorCatalog } from '@/components/FlavorCatalog';
import { FlavorModal } from '@/components/FlavorModal';
import { Footer } from '@/components/Footer';
import { HeroShowcase } from '@/components/HeroShowcase';
import { Navbar } from '@/components/Navbar';
import { PairingMatrix } from '@/components/PairingMatrix';
import { SnackBagDrawer } from '@/components/SnackBagDrawer';
import { SuperFansSection } from '@/components/SuperFansSection';
import { FLAVORS_DATA } from '@/data/flavors';
import type { BagItem, Flavor, SlidePoseMeta } from '@/types/lays';

export function LaysApp() {
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor>(FLAVORS_DATA[0]);
  const [poseOverride, setPoseOverride] = useState<SlidePoseMeta | null>(null);
  const [modalFlavor, setModalFlavor] = useState<Flavor | null>(null);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [confirmationMsg, setConfirmationMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg(null);
    }, 2600);
  }, []);

  const handleSelectFromSlider = useCallback((flavorId: string, poseMeta: SlidePoseMeta) => {
    const match = FLAVORS_DATA.find((f) => f.id === flavorId) || FLAVORS_DATA[0];
    setSelectedFlavor(match);
    setPoseOverride(poseMeta);
  }, []);

  const handleSurpriseMe = useCallback(() => {
    const pick = FLAVORS_DATA[Math.floor(Math.random() * FLAVORS_DATA.length)];
    setSelectedFlavor(pick);
    setPoseOverride(null);
    showToast(`Featured: ${pick.name}`);
  }, [showToast]);

  const handleAddFlavor = useCallback(
    (flavorId: string) => {
      const flavor = FLAVORS_DATA.find((f) => f.id === flavorId);
      if (!flavor) return;

      setBag((prev) => {
        const existing = prev.find((item) => item.id === flavor.id);
        if (existing) {
          return prev.map((item) =>
            item.id === flavor.id ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          { id: flavor.id, name: flavor.name, price: flavor.price, qty: 1 },
        ];
      });
      setConfirmationMsg(null);
      showToast(`Added ${flavor.name} to Snack Bag`);
    },
    [showToast]
  );

  const handleChangeBagQty = useCallback((flavorId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.id === flavorId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleOpenModal = useCallback((flavor: Flavor) => {
    setSelectedFlavor(flavor);
    setModalFlavor(flavor);
  }, []);

  const handleCheckout = useCallback(() => {
    const totalBags = bag.reduce((sum, item) => sum + item.qty, 0);
    if (totalBags > 0) {
      setConfirmationMsg(
        `Snack bundle reserved (${totalBags} bag${totalBags > 1 ? 's' : ''}). Ready for your next crunch session!`
      );
    }
  }, [bag]);

  const totalBagCount = bag.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <Navbar
        bagCount={totalBagCount}
        onOpenBag={() => {
          setConfirmationMsg(null);
          setIsBagOpen(true);
        }}
      />

      <main>
        <HeroShowcase
          selectedFlavor={selectedFlavor}
          poseOverride={poseOverride}
          onSelectFromSlider={handleSelectFromSlider}
          onSurpriseMe={handleSurpriseMe}
          onAddFlavor={handleAddFlavor}
          onDiscoverFlavor={handleOpenModal}
        />

        <FlavorCatalog onOpenModal={handleOpenModal} onAddFlavor={handleAddFlavor} />

        <SuperFansSection />

        <FarmPromiseSection />

        <PairingMatrix onAddFlavor={handleAddFlavor} />

        <FaqAccordion />
      </main>

      <Footer />

      <FlavorModal
        flavor={modalFlavor}
        onClose={() => setModalFlavor(null)}
        onAddFlavor={handleAddFlavor}
        onSelectFlavor={(nextFlavor) => {
          setSelectedFlavor(nextFlavor);
          setModalFlavor(nextFlavor);
        }}
      />

      <SnackBagDrawer
        isOpen={isBagOpen}
        bag={bag}
        confirmationMsg={confirmationMsg}
        onClose={() => setIsBagOpen(false)}
        onChangeQty={handleChangeBagQty}
        onCheckout={handleCheckout}
      />

      {toastMsg && (
        <div
          id="toast-banner"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-lays-dark text-white text-sm font-semibold px-5 py-3 rounded-full shadow-xl border border-lays-yellow/60"
        >
          <span id="toast-text">{toastMsg}</span>
        </div>
      )}
    </>
  );
}
