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
    id: "ff005a",
    name: "#FF005A",
    cardBackground: "#FF005A",
    cardForeground: "#FFFFFF",
    accent: "#FF005A",
  },
  {
    id: "ff009d",
    name: "#FF009D",
    cardBackground: "#FF009D",
    cardForeground: "#FFFFFF",
    accent: "#FF009D",
  },
  {
    id: "ff02ff",
    name: "#FF02FF",
    cardBackground: "#FF02FF",
    cardForeground: "#FFFFFF",
    accent: "#FF02FF",
  },
  {
    id: "ab49ff",
    name: "#AB49FF",
    cardBackground: "#AB49FF",
    cardForeground: "#FFFFFF",
    accent: "#AB49FF",
  },
  {
    id: "5d45ff",
    name: "#5D45FF",
    cardBackground: "#5D45FF",
    cardForeground: "#FFFFFF",
    accent: "#5D45FF",
  },
  {
    id: "0084ff",
    name: "#0084FF",
    cardBackground: "#0084FF",
    cardForeground: "#FFFFFF",
    accent: "#0084FF",
  },
  {
    id: "00b5ff",
    name: "#00B5FF",
    cardBackground: "#00B5FF",
    cardForeground: "#FFFFFF",
    accent: "#00B5FF",
  },
  {
    id: "00abf5",
    name: "#00ABF5",
    cardBackground: "#00ABF5",
    cardForeground: "#FFFFFF",
    accent: "#00ABF5",
  },
  {
    id: "00c2cd",
    name: "#00C2CD",
    cardBackground: "#00C2CD",
    cardForeground: "#FFFFFF",
    accent: "#00C2CD",
  },
  {
    id: "00bf76",
    name: "#00BF76",
    cardBackground: "#00BF76",
    cardForeground: "#FFFFFF",
    accent: "#00BF76",
  },
  {
    id: "00ce2c",
    name: "#00CE2C",
    cardBackground: "#00CE2C",
    cardForeground: "#FFFFFF",
    accent: "#00CE2C",
  },
  {
    id: "39d100",
    name: "#39D100",
    cardBackground: "#39D100",
    cardForeground: "#1A1A1A",
    accent: "#39D100",
  },
  {
    id: "ffac00",
    name: "#FFAC00",
    cardBackground: "#FFAC00",
    cardForeground: "#1A1A1A",
    accent: "#FFAC00",
  },
  {
    id: "ff9300",
    name: "#FF9300",
    cardBackground: "#FF9300",
    cardForeground: "#1A1A1A",
    accent: "#FF9300",
  },
  {
    id: "ff5a00",
    name: "#FF5A00",
    cardBackground: "#FF5A00",
    cardForeground: "#FFFFFF",
    accent: "#FF5A00",
  },
  {
    id: "ff002c",
    name: "#FF002C",
    cardBackground: "#FF002C",
    cardForeground: "#FFFFFF",
    accent: "#FF002C",
  },
  {
    id: "d8b035",
    name: "#D8B035",
    cardBackground: "#D8B035",
    cardForeground: "#1A1A1A",
    accent: "#D8B035",
  },
  {
    id: "da8539",
    name: "#DA8539",
    cardBackground: "#DA8539",
    cardForeground: "#1A1A1A",
    accent: "#DA8539",
  },
  {
    id: "00356c",
    name: "#00356C",
    cardBackground: "#00356C",
    cardForeground: "#FFFFFF",
    accent: "#00356C",
  },
  {
    id: "1a1a1a",
    name: "#1A1A1A",
    cardBackground: "#1A1A1A",
    cardForeground: "#FFFFFF",
    accent: "#1A1A1A",
  },
];

const INITIAL_STATE: FamilyWalletState = {
  mode: "idle",
  selectedColorId: PALETTE[0].id,
  previousColorId: null,
  nickname: "Tazo",
};

const EXPANDED_CARD_WIDTH = 400;
const EXPANDED_CARD_HEIGHT = 240;
const CUSTOMIZE_STACK_GAP = 12;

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
  const [isCustomizeEntryActive, setIsCustomizeEntryActive] = useState(false);
  const [overlayGeometry, setOverlayGeometry] = useState<OverlayGeometry | null>(null);
  const idleCardRef = useRef<HTMLDivElement>(null);
  const customizeControlsRef = useRef<HTMLDivElement>(null);

  const selectedColor = useMemo(
    () =>
      PALETTE.find((color) => color.id === state.selectedColorId) ?? PALETTE[0],
    [state.selectedColorId]
  );

  const isCustomizing = state.mode === "customize" || state.mode === "editNickname";
  const isEditingNickname = state.mode === "editNickname";

  const getCenteredGeometry = () => {
    const width = Math.min(EXPANDED_CARD_WIDTH, window.innerWidth - 32);
    const left = (window.innerWidth - width) / 2;
    const top = (window.innerHeight - EXPANDED_CARD_HEIGHT) / 2;
    return { width, height: EXPANDED_CARD_HEIGHT, left, top };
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
    setIsCustomizeEntryActive(false);
    setState((current) => ({
      ...current,
      mode: "customize",
    }));

    window.requestAnimationFrame(() => {
      const controlsHeight = customizeControlsRef.current?.getBoundingClientRect().height ?? 0;
      const target = getCenteredGeometry();
      const stackOffset = (CUSTOMIZE_STACK_GAP + controlsHeight) / 2;

      setOverlayGeometry((current) =>
        current
          ? {
              top: target.top - stackOffset,
              left: target.left,
              width: target.width,
              height: target.height,
            }
          : current
      );

      window.requestAnimationFrame(() => {
        setIsCustomizeEntryActive(true);
      });
    });
  };

  const openEditNickname = () => {
    setIsCustomizeEntryActive(false);
    setState((current) => ({ ...current, mode: "editNickname" }));

    const target = getCenteredGeometry();
    setOverlayGeometry((current) =>
      current
        ? { top: target.top, left: target.left, width: target.width, height: target.height }
        : current
    );
  };

  const closeEditNickname = () => {
    setState((current) => ({ ...current, mode: "customize" }));

    window.requestAnimationFrame(() => {
      const controlsHeight = customizeControlsRef.current?.getBoundingClientRect().height ?? 0;
      const target = getCenteredGeometry();
      const stackOffset = (CUSTOMIZE_STACK_GAP + controlsHeight) / 2;

      setOverlayGeometry((current) =>
        current
          ? { top: target.top - stackOffset, left: target.left, width: target.width, height: target.height }
          : current
      );

      window.requestAnimationFrame(() => {
        setIsCustomizeEntryActive(true);
      });
    });
  };

  const handleCardAction = () => {
    if (state.mode === "expanded") openCustomize();
    else if (state.mode === "customize") openEditNickname();
    else if (state.mode === "editNickname") closeEditNickname();
  };

  const setNickname = (value: string) => {
    setState((current) => ({ ...current, nickname: value }));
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
      setIsCustomizeEntryActive(false);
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
      setIsCustomizeEntryActive(false);
      setOverlayGeometry(null);
      return;
    }

    const source = idleCard.getBoundingClientRect();

    setIsOpening(false);
    setIsClosing(true);
    setIsBackdropVisible(false);
    setIsCustomizeButtonVisible(false);
    setIsCustomizeEntryActive(false);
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
    setIsCustomizeEntryActive(false);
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
            nickname={state.nickname}
          />
        </div>
      </div>

      {isOverlayOpen && overlayGeometry ? (
        <div className="fixed inset-0 z-40">
          <button
            type="button"
            onClick={closeToIdle}
            className={isBackdropVisible
              ? "absolute inset-0 bg-white/50 backdrop-blur-sm opacity-100 transition-opacity duration-300"
              : "absolute inset-0 bg-white/50 backdrop-blur-sm opacity-0 transition-opacity duration-300"}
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
              className={isCustomizing && isCustomizeEntryActive && !isEditingNickname
                ? "h-full w-full -translate-y-6 transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                : "h-full w-full translate-y-0 transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]"}
            >
              <div className="h-full w-full">
                <FamilyWalletCard
                  mode={state.mode}
                  color={selectedColor}
                  onOpen={openExpanded}
                  onCustomize={handleCardAction}
                  surfaceMode="fill"
                  customizeButtonLabelMode={
                    isEditingNickname
                      ? "done"
                      : isCustomizing && isCustomizeEntryActive
                        ? "editNickname"
                        : "customize"
                  }
                  customizeButtonClassName={
                    isCustomizeButtonVisible
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-1 opacity-0 blur-[6px]"
                  }
                  nickname={state.nickname}
                  onNicknameChange={setNickname}
                  isEditingNickname={isEditingNickname}
                />
              </div>
            </div>

            {isCustomizing ? (
              <div
                ref={customizeControlsRef}
                className={isCustomizeEntryActive
                  ? "absolute left-1/2 top-full mt-3 flex -translate-x-1/2 translate-y-0 justify-center opacity-100 blur-0 transition-[opacity,filter,transform] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "absolute left-1/2 top-full mt-3 flex -translate-x-1/2 translate-y-2 justify-center opacity-0 blur-[12px] transition-[opacity,filter,transform] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]"}
              >
                <FamilyWalletPalette
                  colors={PALETTE}
                  selectedColorId={state.selectedColorId}
                  previousColorId={state.previousColorId}
                  onSelect={selectColor}
                  onSave={closeToIdle}
                />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
