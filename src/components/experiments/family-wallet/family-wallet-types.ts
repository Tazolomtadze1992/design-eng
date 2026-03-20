export type FamilyWalletMode = "idle" | "expanded" | "customize";

export type FamilyWalletPaletteColor = {
  id: string;
  name: string;
  cardBackground: string;
  cardForeground: string;
  accent: string;
};

export type FamilyWalletState = {
  mode: FamilyWalletMode;
  selectedColorId: string;
  previousColorId: string | null;
};
