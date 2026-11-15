"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  deriveControlColors,
  deriveTheme,
  ORIGINAL_PALETTE,
  ORIGINAL_THEME,
  themesEqual,
} from "@/lib/caddiewizard/theme";
import {
  getActiveArchetype,
  loadStoredThemeForProfile,
  saveStoredThemeForProfile,
} from "@/lib/caddiewizard/storage";
import type {
  AppColors,
  ButtonTextStyle,
  ThemeChoice,
} from "@/lib/caddiewizard/types";

interface ThemeContextValue {
  profile: number;
  choice: ThemeChoice;
  buttonTextStyle: ButtonTextStyle;
  palette: AppColors;
  notes: string[];
  error: string | null;
  setChoice: (next: ThemeChoice) => void;
  setButtonTextStyle: (next: ButtonTextStyle) => void;
  restoreOriginal: () => void;
  setProfile: (nextProfile: number) => void;
  flushTheme: () => void;
  clearError: () => void;
}

const DEFAULT_CONTROL = deriveControlColors(ORIGINAL_PALETTE, true);
const DEFAULT_APP_COLORS: AppColors = {
  ...ORIGINAL_PALETTE,
  ...DEFAULT_CONTROL,
  radius: 12,
};

const ThemeContext = createContext<ThemeContextValue>({
  profile: 1,
  choice: ORIGINAL_THEME,
  buttonTextStyle: "chosen",
  palette: DEFAULT_APP_COLORS,
  notes: [],
  error: null,
  setChoice: () => {},
  setButtonTextStyle: () => {},
  restoreOriginal: () => {},
  setProfile: () => {},
  flushTheme: () => {},
  clearError: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<number>(1);
  const [choice, setChoiceState] = useState<ThemeChoice>(ORIGINAL_THEME);
  const [buttonTextStyle, setButtonTextStyleState] =
    useState<ButtonTextStyle>("chosen");
  const [error, setError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const active = getActiveArchetype();
      const stored = loadStoredThemeForProfile(active);
      setProfileState(active);
      setChoiceState(stored.choice);
      setButtonTextStyleState(stored.buttonTextStyle);
      setHydrated(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const derived = useMemo(() => deriveTheme(choice), [choice]);

  const useOriginalControlStyle =
    themesEqual(choice, ORIGINAL_THEME) || buttonTextStyle === "original";

  const control = useMemo(
    () => deriveControlColors(derived.palette, useOriginalControlStyle),
    [derived.palette, useOriginalControlStyle]
  );

  const palette: AppColors = useMemo(
    () => ({
      ...derived.palette,
      ...control,
      radius: 12,
    }),
    [derived.palette, control]
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement.style;
    root.setProperty("--cw-bg", palette.background);
    root.setProperty("--cw-fg", palette.foreground);
    root.setProperty("--cw-card", palette.card);
    root.setProperty("--cw-primary", palette.primary);
    root.setProperty("--cw-primary-fg", palette.primaryForeground);
    root.setProperty("--cw-secondary", palette.secondary);
    root.setProperty("--cw-secondary-fg", palette.secondaryForeground);
    root.setProperty("--cw-muted", palette.muted);
    root.setProperty("--cw-muted-fg", palette.mutedForeground);
    root.setProperty("--cw-border", palette.border);
    root.setProperty("--cw-destructive", palette.destructive);
    root.setProperty("--cw-red", palette.red);
    root.setProperty("--cw-blue", palette.blue);
    root.setProperty("--cw-yellow", palette.yellow);
    root.setProperty("--cw-control-fg", palette.controlForeground);
    root.setProperty("--cw-control-fill", palette.controlFill);
    root.setProperty("--cw-control-tint", palette.controlTint);
    root.setProperty("--cw-control-detail-fg", palette.controlDetailForeground);
  }, [palette]);

  useEffect(() => {
    if (!hydrated) return;
    saveStoredThemeForProfile(profile, choice, buttonTextStyle);
  }, [hydrated, profile, choice, buttonTextStyle]);

  const setChoice = useCallback((next: ThemeChoice) => {
    setError(null);
    setChoiceState(next);
  }, []);

  const setButtonTextStyle = useCallback((next: ButtonTextStyle) => {
    setError(null);
    setButtonTextStyleState(next);
  }, []);

  const restoreOriginal = useCallback(() => {
    setError(null);
    setChoiceState(ORIGINAL_THEME);
    setButtonTextStyleState("chosen");
  }, []);

  const setProfile = useCallback((nextProfile: number) => {
    const stored = loadStoredThemeForProfile(nextProfile);
    setProfileState(nextProfile);
    setChoiceState(stored.choice);
    setButtonTextStyleState(stored.buttonTextStyle);
  }, []);

  const flushTheme = useCallback(() => {
    saveStoredThemeForProfile(profile, choice, buttonTextStyle);
  }, [profile, choice, buttonTextStyle]);

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      profile,
      choice,
      buttonTextStyle,
      palette,
      notes: derived.notes,
      error,
      setChoice,
      setButtonTextStyle,
      restoreOriginal,
      setProfile,
      flushTheme,
      clearError,
    }),
    [
      profile,
      choice,
      buttonTextStyle,
      palette,
      derived.notes,
      error,
      setChoice,
      setButtonTextStyle,
      restoreOriginal,
      setProfile,
      flushTheme,
      clearError,
    ]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

export function useColors(): AppColors {
  return useContext(ThemeContext).palette;
}
