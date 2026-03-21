import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import type { FamilyWalletPaletteColor } from "./family-wallet-types";

type FamilyWalletPaletteProps = {
  colors: FamilyWalletPaletteColor[];
  selectedColorId: string;
  previousColorId?: string | null;
  onSelect: (colorId: string) => void;
  onSave: () => void;
};

export function FamilyWalletPalette({
  colors,
  selectedColorId,
  previousColorId,
  onSelect,
  onSave,
}: FamilyWalletPaletteProps) {
  const hasMountedRef = useRef(false);

  useEffect(() => {
    hasMountedRef.current = true;
  }, []);

  const selectedColor =
    colors.find((color) => color.id === selectedColorId) ?? colors[0];

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-5 gap-3">
        {colors.map((color) => {
          const isSelected = color.id === selectedColorId;
          const isPrevious = color.id === previousColorId && !isSelected;
          const indicatorClassName = isSelected
            ? "scale-100 opacity-100"
            : isPrevious
              ? "scale-[0.3] opacity-0"
              : "scale-[0.3] opacity-0";

          return (
            <button
              key={color.id}
              type="button"
              onClick={() => onSelect(color.id)}
              className={cn(
                "relative flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200",
                isSelected ? "scale-100" : "hover:scale-105"
              )}
              aria-pressed={isSelected}
              aria-label={`Select ${color.name} wallet color`}
              title={color.name}
            >
              <span
                className="h-8 w-8 rounded-full"
                style={{ backgroundColor: color.cardBackground }}
                aria-hidden
              />
              <span
                className={cn(
                  "pointer-events-none absolute inset-0 origin-center transform-gpu transition-[opacity,scale] duration-[140ms] ease-linear",
                  hasMountedRef.current
                    ? indicatorClassName
                    : isSelected
                      ? "scale-100 opacity-100"
                      : "scale-[0.3] opacity-0"
                )}
                aria-hidden
              >
                <span className="absolute inset-[4px] rounded-full bg-background/95" />
                <span
                  className="absolute inset-[7px] rounded-full"
                  style={{ backgroundColor: color.cardBackground }}
                />
              </span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onSave}
        className="mt-5 min-w-[132px] origin-center scale-100 rounded-full px-6 py-2 text-sm font-medium opacity-100 transition-[opacity,scale] duration-200 ease-out hover:scale-95 hover:opacity-80"
        style={{
          backgroundColor: selectedColor.cardBackground,
          color: selectedColor.cardForeground,
        }}
      >
        Save
      </button>
    </div>
  );
}
