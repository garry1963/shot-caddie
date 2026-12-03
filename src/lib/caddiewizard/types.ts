import type { WindModeKey } from "./wind-tables";

export type ClubCategory = "driver" | "wood" | "hybrid" | "iron" | "wedge";
export type SurfaceType = "fairway" | "rough" | "sand";
export type LieTier =
  | "none"
  | "green"
  | "gy"
  | "yellow"
  | "yo"
  | "orange"
  | "or"
  | "red";
export type LieDirection = "above" | "below";
export type ElevStyle = "standard" | "aggressive";
export type WindChoice = "low" | "medium" | "high" | "veryhigh";
export type ShotShape = "draw" | "straight" | "fade";
export type Handedness = "right" | "left";
export type EquipmentBias = "fade" | "draw";
export type ButtonTextStyle = "chosen" | "original";

export interface Club {
  id: string;
  name: string;
  shortName: string;
  category: ClubCategory;
  windCoefficient: number;
  defaultYardage: number;
}

export interface CrosswindMultipliers {
  under100: number;
  range100to175: number;
  range175to225: number;
  over225: number;
  diagonal45: number;
}

export interface ShotInputs {
  targetDistance: number;
  windSpeedMph: number;
  windDirectionDeg: number;
  elevationFeet: number;
  shotPowerPct: number;
  liePercentage: number;
  clubId: string;
  surfaceType: SurfaceType;
  lieTier?: LieTier;
  lieDirection?: LieDirection;
  lieAngleSteepness?: number;
  elevStyle?: ElevStyle;
  isPartial?: boolean;
  windMode?: WindModeKey;
  overpowerOffset?: number;
  shotShape?: ShotShape;
  shapeStrength?: number | "quarter" | "half" | "full";
  handedness?: Handedness;
  equipmentBias?: EquipmentBias;
  crosswindMultipliers?: CrosswindMultipliers;
}

export interface ShotResult {
  adjustedYardage: number;
  delta: number;
  windAdjustment: number;
  elevationAdjustment: number;
  powerAdjustment: number;
  lieAdjustment: number;
  lateralAdjustment: number;
  lieAngleAdjustment: number;
  windFactor: number;
  windType: string;
  club: Club;
  surfaceAdjustment: number;
}

export interface GreenReaderPreset {
  label: string;
  lat: number;
  fwd: number;
}

export interface ThemeChoice {
  background: string;
  text: string;
  accent: string;
}

export interface DerivedPalette {
  text: string;
  tint: string;
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  border: string;
  input: string;
  red: string;
  blue: string;
  yellow: string;
}

export interface ControlColors {
  controlForeground: string;
  controlFill: string;
  controlTint: string;
  primaryForeground: string;
  controlDetailForeground: string;
  controlLabelOverride?: string;
}

export type AppColors = DerivedPalette & ControlColors & { radius: number };

export interface UserThemeSlot {
  name: string;
  theme: ThemeChoice;
}

export interface SharedShotRecord {
  inputs: ShotInputs;
  result: ShotResult;
  model: "wizard" | "test";
  clubCarryYards: number;
  greenReader: {
    label: string;
    lateralYardsPerSquare: number;
    forwardYardsPerSquare: number;
  };
  windSelection: WindChoice;
  windSelectionAutomatic: boolean;
  drawTunePct: number;
  fadeTunePct: number;
  timestamp: string;
}
