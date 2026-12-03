import { DEFAULT_CROSSWIND_MULTIPLIERS } from "./calculator";
import {
  emptyThemeSlots,
  parseButtonTextStyle,
  parseStoredTheme,
  parseUserThemeSlots,
  themeStorageKey,
  userThemePresetsKey,
  ORIGINAL_THEME,
} from "./theme";
import type {
  ButtonTextStyle,
  CrosswindMultipliers,
  ThemeChoice,
  UserThemeSlot,
} from "./types";

export const DEFAULT_ARCHETYPE_NAMES = [
  "Profile 1",
  "Profile 2",
  "Profile 3",
  "Profile 4",
  "Profile 5",
];

const ACTIVE_ARCHETYPE_KEY = "cw_active_archetype";
const ARCHETYPE_NAMES_KEY = "cw_archetype_names";

function bagSelKey(bagId: number, archetypeId: number): string {
  return `cw_a${archetypeId}_b${bagId}_sel`;
}

function bagYdKey(bagId: number, archetypeId: number): string {
  return `cw_a${archetypeId}_b${bagId}_yd`;
}

function activeBagKey(archetypeId: number): string {
  return `cw_a${archetypeId}_ab`;
}

export function getStorageItem(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function setStorageItem(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

export function getActiveArchetype(): number {
  const n = Number(getStorageItem(ACTIVE_ARCHETYPE_KEY));
  return n >= 1 && n <= 5 ? n : 1;
}

export function saveActiveArchetype(archetypeId: number): void {
  setStorageItem(ACTIVE_ARCHETYPE_KEY, String(archetypeId));
}

export function getArchetypeNames(): string[] {
  try {
    const raw = getStorageItem(ARCHETYPE_NAMES_KEY);
    if (!raw) return [...DEFAULT_ARCHETYPE_NAMES];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? DEFAULT_ARCHETYPE_NAMES.map((fallback, idx) =>
          typeof parsed[idx] === "string" && parsed[idx].trim() ? parsed[idx] : fallback
        )
      : [...DEFAULT_ARCHETYPE_NAMES];
  } catch {
    return [...DEFAULT_ARCHETYPE_NAMES];
  }
}

export function saveArchetypeNames(names: string[]): void {
  setStorageItem(ARCHETYPE_NAMES_KEY, JSON.stringify(names));
}

export function getArchetypeActiveBag(archetypeId: number): number {
  const val = Number(getStorageItem(activeBagKey(archetypeId)));
  if (val === 1 || val === 2 || val === 3 || val === 4) return val;
  if (archetypeId === 1) {
    const legacy = Number(getStorageItem("cw_active_bag"));
    if (legacy === 1 || legacy === 2 || legacy === 3 || legacy === 4) return legacy;
  }
  return 1;
}

export function saveArchetypeActiveBag(archetypeId: number, bagId: number): void {
  setStorageItem(activeBagKey(archetypeId), String(bagId));
}

export interface BagData {
  selection: Record<string, boolean>;
  yardages: Record<string, number>;
}

export function getBagData(bagId: number, archetypeId = 1): BagData {
  try {
    const selRaw = getStorageItem(bagSelKey(bagId, archetypeId));
    const ydRaw = getStorageItem(bagYdKey(bagId, archetypeId));
    if (selRaw !== null || ydRaw !== null) {
      return {
        selection: selRaw ? (JSON.parse(selRaw) as Record<string, boolean>) : {},
        yardages: ydRaw ? (JSON.parse(ydRaw) as Record<string, number>) : {},
      };
    }
    if (archetypeId === 1) {
      const legacySel = getStorageItem(`cw_bag${bagId}_selection`);
      const legacyYd = getStorageItem(`cw_bag${bagId}_yardages`);
      if (legacySel !== null || legacyYd !== null) {
        return {
          selection: legacySel ? (JSON.parse(legacySel) as Record<string, boolean>) : {},
          yardages: legacyYd ? (JSON.parse(legacyYd) as Record<string, number>) : {},
        };
      }
      if (bagId === 1) {
        const rootSel = getStorageItem("cw_bag_selection");
        const rootYd = getStorageItem("cw_custom_yardages");
        return {
          selection: rootSel ? (JSON.parse(rootSel) as Record<string, boolean>) : {},
          yardages: rootYd ? (JSON.parse(rootYd) as Record<string, number>) : {},
        };
      }
    }
    return { selection: {}, yardages: {} };
  } catch {
    return { selection: {}, yardages: {} };
  }
}

export function saveBagData(
  bagId: number,
  selection: Record<string, boolean>,
  yardages: Record<string, number>,
  archetypeId = 1
): void {
  setStorageItem(bagSelKey(bagId, archetypeId), JSON.stringify(selection));
  setStorageItem(bagYdKey(bagId, archetypeId), JSON.stringify(yardages));
}

export function loadStoredThemeForProfile(profile: number): {
  choice: ThemeChoice;
  buttonTextStyle: ButtonTextStyle;
} {
  try {
    const raw = getStorageItem(themeStorageKey(profile));
    if (!raw) return { choice: ORIGINAL_THEME, buttonTextStyle: "chosen" };
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const choice = parseStoredTheme(parsed) ?? ORIGINAL_THEME;
    const buttonTextStyle = parseButtonTextStyle(parsed.buttonTextStyle);
    return { choice, buttonTextStyle };
  } catch {
    return { choice: ORIGINAL_THEME, buttonTextStyle: "chosen" };
  }
}

export function saveStoredThemeForProfile(
  profile: number,
  choice: ThemeChoice,
  buttonTextStyle: ButtonTextStyle
): void {
  setStorageItem(
    themeStorageKey(profile),
    JSON.stringify({ ...choice, buttonTextStyle })
  );
}

export function loadUserThemeSlots(profile: number): (UserThemeSlot | null)[] {
  try {
    return parseUserThemeSlots(getStorageItem(userThemePresetsKey(profile)));
  } catch {
    return emptyThemeSlots();
  }
}

export function saveUserThemeSlot(
  profile: number,
  slotIndex: number,
  name: string,
  theme: ThemeChoice
): (UserThemeSlot | null)[] {
  const valid = parseStoredTheme(theme);
  const cleanName = name.trim().slice(0, 40);
  if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex >= 12 || !cleanName || !valid) {
    throw new Error("Choose a slot, enter a name, and select valid theme colors.");
  }
  const slots = loadUserThemeSlots(profile);
  slots[slotIndex] = { name: cleanName, theme: valid };
  setStorageItem(userThemePresetsKey(profile), JSON.stringify(slots));
  return slots;
}

const CROSSWIND_MULTIPLIERS_KEY = "cw_crosswind_multipliers";

export function sanitizeCrosswindMultiplier(val: unknown, fallback = 1): number {
  const num = typeof val === "number" ? val : Number(val);
  if (!Number.isFinite(num)) return fallback;
  const clamped = Math.min(3, Math.max(0, num));
  return Math.round(clamped * 100) / 100;
}

export function loadCrosswindMultipliers(): CrosswindMultipliers {
  try {
    const raw = getStorageItem(CROSSWIND_MULTIPLIERS_KEY);
    if (!raw) return { ...DEFAULT_CROSSWIND_MULTIPLIERS };
    const parsed = JSON.parse(raw) as Partial<Record<keyof CrosswindMultipliers, unknown>>;
    return {
      under100: sanitizeCrosswindMultiplier(parsed.under100, DEFAULT_CROSSWIND_MULTIPLIERS.under100),
      range100to175: sanitizeCrosswindMultiplier(
        parsed.range100to175,
        DEFAULT_CROSSWIND_MULTIPLIERS.range100to175
      ),
      range175to225: sanitizeCrosswindMultiplier(
        parsed.range175to225,
        DEFAULT_CROSSWIND_MULTIPLIERS.range175to225
      ),
      over225: sanitizeCrosswindMultiplier(parsed.over225, DEFAULT_CROSSWIND_MULTIPLIERS.over225),
      diagonal45: sanitizeCrosswindMultiplier(
        parsed.diagonal45,
        DEFAULT_CROSSWIND_MULTIPLIERS.diagonal45
      ),
    };
  } catch {
    return { ...DEFAULT_CROSSWIND_MULTIPLIERS };
  }
}

export function saveCrosswindMultipliers(multipliers: CrosswindMultipliers): void {
  const sanitized: CrosswindMultipliers = {
    under100: sanitizeCrosswindMultiplier(multipliers.under100),
    range100to175: sanitizeCrosswindMultiplier(multipliers.range100to175),
    range175to225: sanitizeCrosswindMultiplier(multipliers.range175to225),
    over225: sanitizeCrosswindMultiplier(multipliers.over225),
    diagonal45: sanitizeCrosswindMultiplier(multipliers.diagonal45),
  };
  setStorageItem(CROSSWIND_MULTIPLIERS_KEY, JSON.stringify(sanitized));
}

export function areCrosswindMultipliersDefault(multipliers: CrosswindMultipliers): boolean {
  return (
    Math.abs(multipliers.under100 - 1) < 0.001 &&
    Math.abs(multipliers.range100to175 - 1) < 0.001 &&
    Math.abs(multipliers.range175to225 - 1) < 0.001 &&
    Math.abs(multipliers.over225 - 1) < 0.001 &&
    Math.abs(multipliers.diagonal45 - 1) < 0.001
  );
}
