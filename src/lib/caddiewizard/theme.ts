import type {
  ButtonTextStyle,
  ControlColors,
  DerivedPalette,
  ThemeChoice,
  UserThemeSlot,
} from "./types";

export const MIN_TEXT_CONTRAST = 4.5;
export const USER_THEME_SLOT_COUNT = 12;

export const ORIGINAL_PALETTE: DerivedPalette = {
  text: "#f5fbff",
  tint: "#22c55e",
  background: "#080e1a",
  foreground: "#f5fbff",
  card: "#0f1c2e",
  cardForeground: "#f5fbff",
  primary: "#22c55e",
  primaryForeground: "#040a10",
  secondary: "#162035",
  secondaryForeground: "#d6e5f5",
  muted: "#111e30",
  mutedForeground: "#c5d8ec",
  accent: "#22c55e",
  accentForeground: "#040a10",
  destructive: "#ef4444",
  destructiveForeground: "#ffffff",
  border: "#1a2d44",
  input: "#0f1c2e",
  red: "#f87171",
  blue: "#60a5fa",
  yellow: "#fbbf24",
};

export const ORIGINAL_THEME: ThemeChoice = {
  background: "#080e1a",
  text: "#f5fbff",
  accent: "#22c55e",
};

export const THEME_PRESETS: { id: string; name: string; theme: ThemeChoice }[] = [
  { id: "original", name: "Original", theme: ORIGINAL_THEME },
  { id: "midnight", name: "Midnight Blue", theme: { background: "#0a1230", text: "#e8eeff", accent: "#5b9dff" } },
  { id: "crimson", name: "Crimson", theme: { background: "#1a0a0e", text: "#fff0f2", accent: "#ff4d6a" } },
  { id: "purple", name: "Purple Haze", theme: { background: "#160f26", text: "#f3ecff", accent: "#b48cff" } },
  { id: "barbie", name: "Barbie Pink", theme: { background: "#2a071c", text: "#fff0f7", accent: "#ff69b4" } },
  { id: "monochrome", name: "Monochrome", theme: { background: "#111111", text: "#ffffff", accent: "#d4d4d4" } },
];

export const SWATCHES: string[] = [
  "#080e1a",
  "#0a1230",
  "#1a0a0e",
  "#160f26",
  "#0d1f17",
  "#1f1a12",
  "#202428",
  "#f4f1ea",
  "#f5fbff",
  "#e8eeff",
  "#fff0f2",
  "#f3ecff",
  "#fff6dc",
  "#d9e4dd",
  "#1b1b1f",
  "#3b2f2f",
  "#22c55e",
  "#5b9dff",
  "#ff4d6a",
  "#b48cff",
  "#f59e0b",
  "#14b8a6",
  "#ec4899",
  "#a3e635",
];

export function parseButtonTextStyle(val: unknown): ButtonTextStyle {
  return val === "original" ? "original" : "chosen";
}

export function normalizeHex(hex: string | null | undefined): string | null {
  const clean = (hex ?? "").trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{3}$/.test(clean)) {
    return "#" + clean.split("").map((ch) => ch + ch).join("");
  }
  if (/^[0-9a-f]{6}$/.test(clean)) {
    return "#" + clean;
  }
  return null;
}

export function isValidHex(hex: string): boolean {
  return normalizeHex(hex) !== null;
}

export function hexToRgb(hex: string): [number, number, number] {
  const n = normalizeHex(hex) ?? "#000000";
  return [
    parseInt(n.slice(1, 3), 16),
    parseInt(n.slice(3, 5), 16),
    parseInt(n.slice(5, 7), 16),
  ];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const ch = (v: number) =>
    Math.round(Math.max(0, Math.min(255, v)))
      .toString(16)
      .padStart(2, "0");
  return "#" + ch(r) + ch(g) + ch(b);
}

export function hexToHsv(hex: string): { h: number; s: number; v: number } {
  const [r, g, b] = hexToRgb(hex).map((c) => c / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  if (delta > 0) {
    if (max === r) h = (((g - b) / delta) % 6) * 60;
    else if (max === g) h = 60 * ((b - r) / delta + 2);
    else h = 60 * ((r - g) / delta + 4);
  }
  return {
    h: (h + 360) % 360,
    s: max === 0 ? 0 : (delta / max) * 100,
    v: max * 100,
  };
}

export function hsvToHex({ h, s, v }: { h: number; s: number; v: number }): string {
  const hh = ((h % 360) + 360) % 360;
  const ss = Math.max(0, Math.min(100, s)) / 100;
  const vv = Math.max(0, Math.min(100, v)) / 100;
  const c = vv * ss;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = vv - c;
  const [r, g, b] =
    hh < 60
      ? [c, x, 0]
      : hh < 120
        ? [x, c, 0]
        : hh < 180
          ? [0, c, x]
          : hh < 240
            ? [0, x, c]
            : hh < 300
              ? [x, 0, c]
              : [c, 0, x];
  return rgbToHex(255 * (r + m), 255 * (g + m), 255 * (b + m));
}

export function mixHex(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function ensureContrast(
  fg: string,
  bgs: string[],
  minRatio = MIN_TEXT_CONTRAST
): string {
  const minAgainstAll = (color: string) => Math.min(...bgs.map((b) => contrastRatio(color, b)));
  if (minAgainstAll(fg) >= minRatio) return normalizeHex(fg) ?? fg;
  const candidates: string[] = [];
  for (const target of ["#ffffff", "#000000"]) {
    for (let step = 1; step <= 40; step++) {
      const c = mixHex(fg, target, step / 40);
      if (minAgainstAll(c) >= minRatio) {
        candidates.push(c);
        break;
      }
    }
  }
  if (candidates.length === 0) {
    return minAgainstAll("#ffffff") >= minAgainstAll("#000000") ? "#ffffff" : "#000000";
  }
  const distSq = (c: string) => {
    const [r1, g1, b1] = hexToRgb(c);
    const [r2, g2, b2] = hexToRgb(fg);
    return (r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2;
  };
  return candidates.sort((a, b) => distSq(a) - distSq(b))[0];
}

export function themesEqual(a: ThemeChoice, b: ThemeChoice): boolean {
  return (
    normalizeHex(a.background) === normalizeHex(b.background) &&
    normalizeHex(a.text) === normalizeHex(b.text) &&
    normalizeHex(a.accent) === normalizeHex(b.accent)
  );
}

export function parseStoredTheme(raw: unknown): ThemeChoice | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.background !== "string" ||
    typeof obj.text !== "string" ||
    typeof obj.accent !== "string"
  ) {
    return null;
  }
  const background = normalizeHex(obj.background);
  const text = normalizeHex(obj.text);
  const accent = normalizeHex(obj.accent);
  return background && text && accent ? { background, text, accent } : null;
}

export function deriveTheme(input: ThemeChoice | null | undefined): {
  palette: DerivedPalette;
  notes: string[];
} {
  const choice = parseStoredTheme(input) ?? ORIGINAL_THEME;
  if (themesEqual(choice, ORIGINAL_THEME)) {
    return { palette: { ...ORIGINAL_PALETTE }, notes: [] };
  }
  const notes: string[] = [];
  const bg = choice.background;
  const isDark = contrastRatio("#ffffff", bg) >= contrastRatio("#000000", bg);
  const fgTarget = isDark ? "#ffffff" : "#000000";

  const surface = (amount: number) => {
    const c = mixHex(bg, fgTarget, amount);
    return contrastRatio(fgTarget, c) >= MIN_TEXT_CONTRAST
      ? c
      : mixHex(bg, isDark ? "#000000" : "#ffffff", amount);
  };

  const card = surface(isDark ? 0.04 : 0.035);
  const muted = surface(isDark ? 0.03 : 0.05);
  const secondary = surface(isDark ? 0.08 : 0.07);
  const border = mixHex(bg, fgTarget, isDark ? 0.13 : 0.14);
  const surfaces = [bg, card, muted, secondary];

  const text = ensureContrast(choice.text, surfaces);
  if (text !== choice.text) {
    notes.push(
      `Text adjusted from ${choice.text.toUpperCase()} to ${text.toUpperCase()} to reach ${MIN_TEXT_CONTRAST}:1 contrast against the background.`
    );
  }
  const mutedForeground = ensureContrast(mixHex(text, bg, 0.2), surfaces);
  const secondaryForeground = ensureContrast(mixHex(text, bg, 0.12), surfaces);

  const accent = ensureContrast(choice.accent, [bg, card, secondary]);
  if (accent !== choice.accent) {
    notes.push(
      `Accent adjusted from ${choice.accent.toUpperCase()} to ${accent.toUpperCase()} so accent labels stay readable (${MIN_TEXT_CONTRAST}:1).`
    );
  }

  const darkBase = mixHex(bg, "#000000", 0.5);
  const primaryFg = ensureContrast(
    contrastRatio(darkBase, accent) >= contrastRatio("#fbfdff", accent)
      ? darkBase
      : "#fbfdff",
    [accent]
  );

  const destructive = ensureContrast(ORIGINAL_PALETTE.destructive, surfaces);

  return {
    palette: {
      text,
      tint: accent,
      background: bg,
      foreground: text,
      card,
      cardForeground: text,
      primary: accent,
      primaryForeground: primaryFg,
      secondary,
      secondaryForeground,
      muted,
      mutedForeground,
      accent,
      accentForeground: primaryFg,
      destructive,
      destructiveForeground: ensureContrast(ORIGINAL_PALETTE.destructiveForeground, [destructive]),
      border,
      input: card,
      red: ensureContrast(ORIGINAL_PALETTE.red, surfaces),
      blue: ensureContrast(ORIGINAL_PALETTE.blue, surfaces),
      yellow: ensureContrast(ORIGINAL_PALETTE.yellow, surfaces),
    },
    notes,
  };
}

export function deriveControlColors(
  palette: DerivedPalette,
  useOriginalControlStyle: boolean
): ControlColors {
  if (useOriginalControlStyle) {
    return {
      controlForeground: palette.primary,
      controlFill: palette.primary,
      controlTint: palette.primary + "22",
      primaryForeground: palette.primaryForeground,
      controlDetailForeground: palette.primaryForeground + "cc",
      controlLabelOverride: undefined,
    };
  }
  return {
    controlForeground: palette.foreground,
    controlFill: ensureContrast(palette.primary, [palette.foreground]),
    controlTint: ensureContrast(mixHex(palette.card, palette.primary, 0.13333333333333333), [
      palette.foreground,
    ]),
    primaryForeground: palette.foreground,
    controlDetailForeground: palette.foreground,
    controlLabelOverride: palette.foreground,
  };
}

export function emptyThemeSlots(): (UserThemeSlot | null)[] {
  return Array<UserThemeSlot | null>(USER_THEME_SLOT_COUNT).fill(null);
}

export function userThemePresetsKey(profile: number): string {
  return `cw_theme_presets_profile_${profile}`;
}

export function themeStorageKey(profile: number): string {
  return `cw_theme_profile_${profile}`;
}

export function parseUserThemeSlots(raw: string | null): (UserThemeSlot | null)[] {
  if (raw === null) return emptyThemeSlots();
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.length !== USER_THEME_SLOT_COUNT) {
    throw new Error("Saved theme slots are unreadable.");
  }
  return parsed.map((item) => {
    if (item === null) return null;
    if (!item || typeof item !== "object") {
      throw new Error("Saved theme slot is unreadable.");
    }
    const slot = item as Record<string, unknown>;
    const theme = parseStoredTheme(slot.theme);
    if (typeof slot.name !== "string" || !slot.name.trim() || !theme) {
      throw new Error("Saved theme slot is unreadable.");
    }
    return {
      name: slot.name.trim().slice(0, 40),
      theme,
    };
  });
}
