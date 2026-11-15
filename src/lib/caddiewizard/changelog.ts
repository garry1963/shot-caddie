export const APP_VERSION = "2026.10.20.1";

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  notes: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: "2026.10.20.1",
    date: "October 20, 2026",
    title: "Personal themes and smoother controls",
    notes: [
      "Save and name your own custom themes, then switch between them whenever you like. Your saved themes stay on this device for each profile and work offline.",
      "The compass has a cleaner look, with rings that match the wind arrow and fewer labels.",
      "The page stays still while you adjust sliders and scrolls normally again when you release.",
    ],
  },
  {
    version: "2026.10.15.1",
    date: "October 15, 2026",
    title: "Automatic wind selection",
    notes: [
      "Wind mode now automatically follows the wind speed you enter—helpful when playing with dynamic winds.",
      "Separate Low and Medium indicators make the selected wind band easier to see.",
      "Sand-wedge side-hill aim recommendations and payment-provider privacy information have also been refined.",
    ],
  },
  {
    version: "2026.10.12.14",
    date: "October 15, 2026",
    title: "Sand-wedge lie refinement and privacy update",
    notes: [
      "Sand-wedge side-hill aim recommendations have been softened based on in-game testing.",
      "The privacy policy has been updated to clarify payment-provider information.",
    ],
  },
  {
    version: "2026.10.12.1",
    date: "October 12, 2026",
    title: "High-wind Draw refinement",
    notes: [
      "Draw-shot lateral aim for the longer-iron group in High winds has been refined based on in-game feedback.",
      "Straight and Fade shots, other wind modes, and distance adjustments are unchanged.",
    ],
  },
  {
    version: "2026.10.02.2",
    date: "October 2, 2026",
    title: "Remember your wind mode",
    notes: [
      "Your selected wind mode is now remembered when you reopen the app. Resetting a shot keeps it unchanged.",
      "A new info button beside the wind settings explains that wind mode only changes when you select it manually.",
    ],
  },
  {
    version: "2026.09.25.1",
    date: "September 25, 2026",
    title: "Sticky results and shot adjustment",
    notes: [
      "The sticky results bar keeps your aim numbers visible while you enter shot details, even with the keyboard open.",
      "Steep downhill sand-wedge distance recommendations have been adjusted to avoid coming up short.",
      "Side-hill lie aim has been adjusted for steeper lies and sand-wedge shots.",
    ],
  },
];
