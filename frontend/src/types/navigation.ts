export type NavSectionId =
  | "home"
  | "weather"
  | "cyclone"
  | "assistant"
  | "about";

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home" },
  { id: "weather", label: "Weather" },
  { id: "cyclone", label: "Cyclone Intelligence" },
  { id: "assistant", label: "AI Assistant" },
  { id: "about", label: "About" },
] as const;
