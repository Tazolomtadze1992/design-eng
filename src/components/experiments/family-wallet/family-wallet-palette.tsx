import { cn } from "@/lib/utils";
import type { FamilyWalletPaletteColor } from "./family-wallet-types";

type FamilyWalletPaletteProps = {
  colors: FamilyWalletPaletteColor[];
  selectedColorId: string;
  onSelect: (colorId: string) => void;
};

export function FamilyWalletPalette({
  colors,
  selectedColorId,
  onSelect,
}: FamilyWalletPaletteProps) {
  return (
    <div className="w-full max-w-[420px] rounded-[24px] border border-border/50 bg-background/80 p-4">
      <p className="text-sm text-foreground">Palette</p>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {colors.map((color) => {
          const isSelected = color.id === selectedColorId;

          return (
            <button
              key={color.id}
              type="button"
              onClick={() => onSelect(color.id)}
              className={cn(
                "flex h-12 w-full items-center justify-center rounded-full border transition-colors",
                isSelected
                  ? "border-foreground/50"
                  : "border-border/60 hover:border-foreground/20"
              )}
              aria-pressed={isSelected}
              aria-label={`Select ${color.name} wallet color`}
              title={color.name}
            >
              <span
                className="h-8 w-8 rounded-full border border-black/5"
                style={{ backgroundColor: color.cardBackground }}
                aria-hidden
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
