"use client";

import { useMemo, useRef, useState } from "react";
import { FamilyWalletCard } from "./family-wallet-card";
import { FamilyWalletPalette } from "./family-wallet-palette";
import type {
  FamilyWalletPaletteColor,
  FamilyWalletState,
} from "./family-wallet-types";

const PALETTE: FamilyWalletPaletteColor[] = [
  {
    id: "charcoal",
    name: "Charcoal",
    cardBackground: "#1E2227",
    cardForeground: "#F4F3EF",
    accent: "#4D76FF",
  },
  {
    id: "sand",
    name: "Sand",
    cardBackground: "#E8DCCB",
    cardForeground: "#342B23",
    accent: "#D28F56",
  },
  {
    id: "sage",
    name: "Sage",
    cardBackground: "#CBD7CC",
    cardForeground: "#1F2A22",
    accent: "#7A9983",
  },
  {
    id: "plum",
    name: "Plum",
    cardBackground: "#57415C",
    cardForeground: "#F8F1F8",
    accent: "#D89BE2",
  },
];

const INITIAL_STATE: FamilyWalletState = {
  mode: "idle",
  selectedColorId: PALETTE[0].id,
  previousColorId: null,
};

const EXPANDED_CARD_WIDTH = 420;
const EXPANDED_CARD_HEIGHT = 294;

type OverlayGeometry = {
  top: number;
  left: number;
  width: number;
  height: number;
};

export function FamilyWallet() {
  const [state, setState] = useState<FamilyWalletState>(INITIAL_STATE);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isBackdropVisible, setIsBackdropVisible] = useState(false);
  const [isCustomizeButtonVisible, setIsCustomizeButtonVisible] = useState(false);
  const [overlayGeometry, setOverlayGeometry] = useState<OverlayGeometry | null>(null);
  const idleCardRef = useRef<HTMLDivElement>(null);

  const selectedColor = useMemo(
    () =>
      PALETTE.find((color) => color.id === state.selectedColorId) ?? PALETTE[0],
    [state.selectedColorId]
  );

  const isCustomizing = state.mode === "customize";

  const getCenteredGeometry = () => {
    const width = Math.min(EXPANDED_CARD_WIDTH, window.innerWidth - 32);
    const height = EXPANDED_CARD_HEIGHT;
    const left = (window.innerWidth - width) / 2;
    const top = (window.innerHeight - height) / 2;
    return { width, height, left, top };
  };

  const openExpanded = () => {
    const idleCard = idleCardRef.current;
    if (!idleCard) return;

    const source = idleCard.getBoundingClientRect();
    const target = getCenteredGeometry();

    setOverlayGeometry({
      top: source.top,
      left: source.left,
      width: source.width,
      height: source.height,
    });
    setIsOverlayOpen(true);
    setIsOpening(true);
    setIsBackdropVisible(false);
    setIsCustomizeButtonVisible(false);

    setState((current) => ({
      ...current,
      mode: "expanded",
    }));

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setIsBackdropVisible(true);
        setIsCustomizeButtonVisible(true);
        setOverlayGeometry((current) =>
          current
            ? {
                top: target.top,
                left: target.left,
                width: target.width,
                height: target.height,
              }
            : current
        );
      });
    });
  };

  const openCustomize = () => {
    setState((current) => ({
      ...current,
      mode: "customize",
    }));
  };

  const closeToIdle = () => {
    if (!isOverlayOpen || !overlayGeometry) {
      setState((current) => ({
        ...current,
        mode: "idle",
      }));
      setIsOverlayOpen(false);
      setIsOpening(false);
      setIsClosing(false);
      setIsBackdropVisible(false);
      setIsCustomizeButtonVisible(false);
      setOverlayGeometry(null);
      return;
    }

    const idleCard = idleCardRef.current;
    if (!idleCard) {
      setState((current) => ({
        ...current,
        mode: "idle",
      }));
      setIsOverlayOpen(false);
      setIsOpening(false);
      setIsClosing(false);
      setIsBackdropVisible(false);
      setIsCustomizeButtonVisible(false);
      setOverlayGeometry(null);
      return;
    }

    const source = idleCard.getBoundingClientRect();

    setIsOpening(false);
    setIsClosing(true);
    setIsBackdropVisible(false);
    setIsCustomizeButtonVisible(false);
    setState((current) => ({
      ...current,
      mode: "expanded",
    }));
    setOverlayGeometry((current) =>
      current
        ? {
            top: source.top,
            left: source.left,
            width: source.width,
            height: source.height,
          }
        : current
    );
  };

  const selectColor = (colorId: string) => {
    setState((current) => ({
      ...current,
      selectedColorId: colorId,
      previousColorId:
        current.selectedColorId === colorId ? current.previousColorId : current.selectedColorId,
    }));
  };

  const finishOpening = () => {
    if (!isOpening) return;
    setIsOpening(false);
  };

  const finishClosing = () => {
    if (!isClosing) return;
    setIsClosing(false);
    setIsOverlayOpen(false);
    setIsOpening(false);
    setIsBackdropVisible(false);
    setIsCustomizeButtonVisible(false);
    setOverlayGeometry(null);
    setState((current) => ({
      ...current,
      mode: "idle",
    }));
  };

  return (
    <div className="relative flex min-h-[376px] items-center justify-center">
      <div className="relative z-10 flex w-full items-center justify-center">
        <div
          ref={idleCardRef}
          className={isOverlayOpen ? "opacity-0 pointer-events-none" : undefined}
        >
          <FamilyWalletCard
            mode="idle"
            color={selectedColor}
            onOpen={openExpanded}
            onCustomize={openCustomize}
          />
        </div>
      </div>

      {isOverlayOpen && overlayGeometry ? (
        <div className="fixed inset-0 z-40">
          <button
            type="button"
            onClick={closeToIdle}
            className={isBackdropVisible
              ? "absolute inset-0 bg-black/20 backdrop-blur-sm opacity-100 transition-opacity duration-300"
              : "absolute inset-0 bg-black/20 backdrop-blur-sm opacity-0 transition-opacity duration-300"}
            aria-label="Close family wallet overlay"
          />

          <div
            className="absolute left-0 top-0 transition-[top,left,width,height] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              top: overlayGeometry.top,
              left: overlayGeometry.left,
              width: overlayGeometry.width,
              height: overlayGeometry.height,
            }}
            onTransitionEnd={(event) => {
              if (event.target !== event.currentTarget) return;
              finishOpening();
              finishClosing();
            }}
          >
            <div
              className={isCustomizing
                ? "h-full w-full transition-transform duration-200 -translate-y-4"
                : "h-full w-full transition-transform duration-200"}
            >
              <FamilyWalletCard
                mode={state.mode}
                color={selectedColor}
                onOpen={openExpanded}
                onCustomize={openCustomize}
                surfaceMode="fill"
                customizeButtonClassName={
                  isCustomizeButtonVisible
                    ? "translate-y-0 opacity-100 blur-0"
                    : "translate-y-1 opacity-0 blur-[6px]"
                }
              />
            </div>

            {isCustomizing ? (
              <div className="mt-6 flex justify-center">
                <FamilyWalletPalette
                  colors={PALETTE}
                  selectedColorId={state.selectedColorId}
                  onSelect={selectColor}
                />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
