import { cn } from "@/lib/utils";
import type {
  FamilyWalletMode,
  FamilyWalletPaletteColor,
} from "./family-wallet-types";

type FamilyWalletCardProps = {
  mode: FamilyWalletMode;
  color: FamilyWalletPaletteColor;
  onOpen: () => void;
  onCustomize: () => void;
  customizeButtonClassName?: string;
  surfaceMode?: "idle" | "expanded" | "fill";
};

export function FamilyWalletCard({
  mode,
  color,
  onOpen,
  onCustomize,
  customizeButtonClassName,
  surfaceMode,
}: FamilyWalletCardProps) {
  const isIdle = mode === "idle";
  const isExpanded = mode === "expanded" || mode === "customize";
  const resolvedSurfaceMode = surfaceMode ?? (isIdle ? "idle" : "expanded");
  const buttonHoverColor =
    color.cardForeground === "#342B23" || color.cardForeground === "#1F2A22"
      ? "rgba(0,0,0,0.04)"
      : "rgba(255,255,255,0.08)";

  return (
    <div
      role={isIdle ? "button" : undefined}
      tabIndex={isIdle ? 0 : -1}
      onClick={isIdle ? onOpen : undefined}
      onKeyDown={
        isIdle
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpen();
              }
            }
          : undefined
      }
      className={cn(
        "relative shrink-0 overflow-hidden cursor-default rounded-3xl border border-border/60 text-left origin-center scale-100 transform-gpu will-change-transform transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        resolvedSurfaceMode === "idle" &&
          "h-[120px] w-[200px] cursor-pointer hover:scale-[0.97] hover:opacity-95",
        resolvedSurfaceMode === "expanded" && "h-[294px] w-[420px] max-w-full",
        resolvedSurfaceMode === "fill" && "h-full w-full"
      )}
      data-mode={mode}
      style={{
        backgroundColor: color.cardBackground,
        color: color.cardForeground,
      }}
      aria-label={isIdle ? "Open family wallet experiment card" : undefined}
    >
      <div className="flex h-full flex-col p-4">
        <div className="flex items-start justify-between gap-4">
          <div
            aria-hidden
            className="h-4 w-5 shrink-0 rounded-[6px]"
            style={{ backgroundColor: color.cardForeground }}
          />

          {isExpanded ? (
            <div className="h-9 min-w-[96px]" aria-hidden />
          ) : null}
        </div>

        <div className="mt-auto flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-[14px] font-normal leading-none">Tazo</h2>
            <p className="mt-1 whitespace-nowrap text-[14px] font-normal leading-none opacity-70">
              EUR 57,206
            </p>
          </div>

          {isExpanded ? (
            <button
              type="button"
              onClick={onCustomize}
              className={cn(
                "shrink-0 rounded-full border border-current/15 px-4 py-2 text-sm transition-[opacity,filter,transform,background-color] duration-300",
                customizeButtonClassName
              )}
              style={{ backgroundColor: buttonHoverColor }}
            >
              Customize
            </button>
          ) : null}
        </div>
      </div>

      <div className="sr-only">
        <p>Family Wallet</p>
        <p>Shared balance for family spending.</p>
      </div>
    </div>
  );
}
