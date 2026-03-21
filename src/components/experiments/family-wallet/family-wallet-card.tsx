import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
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
  customizeButtonLabelMode?: "customize" | "editNickname" | "done";
  nickname?: string;
  onNicknameChange?: (value: string) => void;
  isEditingNickname?: boolean;
};

export function FamilyWalletCard({
  mode,
  color,
  onOpen,
  onCustomize,
  customizeButtonClassName,
  surfaceMode,
  customizeButtonLabelMode,
  nickname,
  onNicknameChange,
  isEditingNickname,
}: FamilyWalletCardProps) {
  const isIdle = mode === "idle";
  const isExpanded = mode === "expanded" || mode === "customize" || mode === "editNickname";
  const resolvedSurfaceMode = surfaceMode ?? (isIdle ? "idle" : "expanded");
  const resolvedButtonLabelMode =
    customizeButtonLabelMode ?? (mode === "editNickname" ? "done" : mode === "customize" ? "editNickname" : "customize");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditingNickname) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isEditingNickname]);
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
        "relative shrink-0 overflow-hidden cursor-default rounded-3xl text-left origin-center scale-100 transform-gpu shadow-none will-change-transform transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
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
            {isEditingNickname ? (
              <input
                ref={inputRef}
                type="text"
                value={nickname ?? ""}
                onChange={(e) => onNicknameChange?.(e.target.value)}
                className="w-full rounded-md border border-current/25 bg-transparent px-1.5 py-0.5 text-[14px] font-medium leading-none outline-none"
                style={{ color: color.cardForeground }}
              />
            ) : (
              <h2 className="text-[14px] font-medium leading-none">{nickname ?? "Tazo"}</h2>
            )}
            <p className="mt-1 whitespace-nowrap text-[14px] font-normal leading-none opacity-70">
              EUR 57,206
            </p>
          </div>

          {isExpanded ? (
            <button
              type="button"
              onClick={onCustomize}
              className={cn(
                "shrink-0 rounded-full border border-current/15 px-4 py-2 text-sm transition-[opacity,filter,transform,background-color,color,border-color] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                customizeButtonClassName
              )}
              style={
                resolvedButtonLabelMode === "done"
                  ? { backgroundColor: "#FCFCFC", color: color.cardBackground, borderColor: "transparent" }
                  : { backgroundColor: buttonHoverColor }
              }
            >
              <span className={cn(
                "relative block h-5 transition-[min-width] duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                resolvedButtonLabelMode === "done" ? "min-w-[32px]" : "min-w-[88px]"
              )}>
                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center whitespace-nowrap transition-[opacity,filter,transform] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    resolvedButtonLabelMode === "customize"
                      ? "translate-y-0 opacity-100 blur-0"
                      : "-translate-y-0.5 opacity-0 blur-[6px]"
                  )}
                >
                  Customize
                </span>
                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center whitespace-nowrap transition-[opacity,filter,transform] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    resolvedButtonLabelMode === "editNickname"
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-0.5 opacity-0 blur-[6px]"
                  )}
                >
                  Edit Nickname
                </span>
                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center whitespace-nowrap transition-[opacity,filter,transform] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    resolvedButtonLabelMode === "done"
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-0.5 opacity-0 blur-[6px]"
                  )}
                >
                  Done
                </span>
              </span>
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
