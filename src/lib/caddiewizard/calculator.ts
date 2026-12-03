import type {
  Club,
  ClubCategory,
  CrosswindMultipliers,
  ElevStyle,
  GreenReaderPreset,
  Handedness,
  LieDirection,
  LieTier,
  SharedShotRecord,
  ShotInputs,
  ShotResult,
  SurfaceType,
  WindChoice,
} from "./types";
import { findClosestTestShot, getAveragedLateral, type WindModeKey } from "./wind-tables";

export const DEFAULT_CROSSWIND_MULTIPLIERS: CrosswindMultipliers = {
  under100: 1,
  range100to175: 1,
  range175to225: 1,
  over225: 1,
  diagonal45: 1,
};

export function getYardageRangeMultiplier(
  targetDistance: number,
  multipliers?: CrosswindMultipliers
): number {
  const m = multipliers ?? DEFAULT_CROSSWIND_MULTIPLIERS;
  if (targetDistance < 100) return m.under100;
  if (targetDistance <= 175) return m.range100to175;
  if (targetDistance <= 225) return m.range175to225;
  return m.over225;
}

export function getDiagonal45Weight(windDirectionDeg: number): number {
  const deg = ((windDirectionDeg % 360) + 360) % 360;
  const sin2 = Math.sin((2 * deg * Math.PI) / 180);
  return sin2 * sin2;
}

export function getCrosswindMultiplier(
  targetDistance: number,
  windDirectionDeg: number,
  multipliers?: CrosswindMultipliers
): number {
  const m = multipliers ?? DEFAULT_CROSSWIND_MULTIPLIERS;
  const rangeMult = getYardageRangeMultiplier(targetDistance, m);
  const diagWeight = getDiagonal45Weight(windDirectionDeg);
  const diagFactor = 1 + (m.diagonal45 - 1) * diagWeight;
  return rangeMult * diagFactor;
}

export const ROUGH_CARRY_FACTOR = 0.91;

export const GREEN_READER_PRESETS: GreenReaderPreset[] = [
  { label: "No Green Reader", lat: 1.15, fwd: 1.5 },
  { label: "Green Reader 0", lat: 1.15, fwd: 1.25 },
  { label: "Green Reader +1", lat: 1, fwd: 1 },
  { label: "Green Reader +2", lat: 0.9, fwd: 0.92 },
  { label: "Green Reader +3", lat: 0.8, fwd: 0.83 },
  { label: "Green Reader +4", lat: 0.7, fwd: 0.75 },
];

export const CLUBS: Club[] = [
  { id: "driver", name: "Driver", shortName: "DR", category: "driver", windCoefficient: 2.2, defaultYardage: 280 },
  { id: "3w", name: "3 Wood", shortName: "3W", category: "wood", windCoefficient: 2, defaultYardage: 245 },
  { id: "5w", name: "5 Wood", shortName: "5W", category: "wood", windCoefficient: 1.85, defaultYardage: 225 },
  { id: "2h", name: "2 Hybrid", shortName: "2H", category: "hybrid", windCoefficient: 1.75, defaultYardage: 215 },
  { id: "3h", name: "3 Hybrid", shortName: "3H", category: "hybrid", windCoefficient: 1.65, defaultYardage: 205 },
  { id: "4h", name: "4 Hybrid", shortName: "4H", category: "hybrid", windCoefficient: 1.55, defaultYardage: 195 },
  { id: "5h", name: "5 Hybrid", shortName: "5H", category: "hybrid", windCoefficient: 1.45, defaultYardage: 185 },
  { id: "2i", name: "2 Iron", shortName: "2i", category: "iron", windCoefficient: 1.6, defaultYardage: 200 },
  { id: "3i", name: "3 Iron", shortName: "3i", category: "iron", windCoefficient: 1.5, defaultYardage: 233 },
  { id: "4i", name: "4 Iron", shortName: "4i", category: "iron", windCoefficient: 1.4, defaultYardage: 180 },
  { id: "5i", name: "5 Iron", shortName: "5i", category: "iron", windCoefficient: 1.3, defaultYardage: 170 },
  { id: "6i", name: "6 Iron", shortName: "6i", category: "iron", windCoefficient: 1.2, defaultYardage: 160 },
  { id: "7i", name: "7 Iron", shortName: "7i", category: "iron", windCoefficient: 1.1, defaultYardage: 150 },
  { id: "8i", name: "8 Iron", shortName: "8i", category: "iron", windCoefficient: 1, defaultYardage: 140 },
  { id: "9i", name: "9 Iron", shortName: "9i", category: "iron", windCoefficient: 0.9, defaultYardage: 130 },
  { id: "pw", name: "Pitching Wedge", shortName: "PW", category: "wedge", windCoefficient: 0.75, defaultYardage: 120 },
  { id: "sw50", name: "Sand Wedge 50°", shortName: "SW50", category: "wedge", windCoefficient: 0.5, defaultYardage: 110 },
  { id: "sw52", name: "Sand Wedge 52°", shortName: "SW52", category: "wedge", windCoefficient: 0.55, defaultYardage: 100 },
  { id: "sw56", name: "Sand Wedge 56°", shortName: "SW56", category: "wedge", windCoefficient: 0.6, defaultYardage: 90 },
  { id: "sw60", name: "Sand Wedge 60°", shortName: "SW60", category: "wedge", windCoefficient: 0.65, defaultYardage: 80 },
  { id: "sw62", name: "Sand Wedge 62°", shortName: "SW62", category: "wedge", windCoefficient: 0.68, defaultYardage: 70 },
];

export const CLUB_CATEGORIES: { id: ClubCategory; label: string }[] = [
  { id: "driver", label: "Driver" },
  { id: "wood", label: "Woods" },
  { id: "hybrid", label: "Hybrids" },
  { id: "iron", label: "Irons" },
  { id: "wedge", label: "Wedges" },
];

export function getWindFactor(windDirectionDeg: number, shotAngleDeg = 0): number {
  const rel = ((windDirectionDeg - 180 - shotAngleDeg) % 360 + 360) % 360;
  return -Math.cos((rel * Math.PI) / 180);
}

export function getWindType(windFactor: number): string {
  if (windFactor <= -0.85) return "Headwind";
  if (windFactor >= 0.85) return "Tailwind";
  if (Math.abs(windFactor) <= 0.15) return "Crosswind";
  return windFactor < 0 ? "Partial Headwind" : "Partial Tailwind";
}

export function degreesToCardinal(deg: number): string {
  const idx = Math.round((((deg % 360) + 360) % 360) / 22.5) % 16;
  return [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ][idx];
}

export function getDefaultLiePercentage(surface: SurfaceType): number {
  if (surface === "rough") return 91;
  if (surface === "fairway") return 100;
  return 0;
}

interface LieTableEntry {
  at100: number;
  at200: number;
  cap?: number;
}

const LIE_ABOVE: Record<Exclude<LieTier, "none">, LieTableEntry> = {
  green: { at100: 0.5, at200: 1 },
  gy: { at100: 1.5, at200: 2.8 },
  yellow: { at100: 2.8, at200: 2.8 },
  yo: { at100: 3.3, at200: 3.3 },
  orange: { at100: 3.8, at200: 3.8 },
  or: { at100: 3.84, at200: 3.84 },
  red: { at100: 4.32, at200: 4.32 },
};

const LIE_BELOW: Record<Exclude<LieTier, "none">, LieTableEntry> = {
  green: { at100: 0.75, at200: 2 },
  gy: { at100: 1.25, at200: 3.15, cap: 2.8 },
  yellow: { at100: 2.8, at200: 2.8 },
  yo: { at100: 3.3, at200: 3.3 },
  orange: { at100: 3.8, at200: 3.8 },
  or: { at100: 3.84, at200: 3.84 },
  red: { at100: 4.32, at200: 4.32 },
};

export function getLieAdjustment(
  tier: LieTier,
  direction: LieDirection,
  targetDistance: number,
  handedness: Handedness = "right"
): number {
  if (tier === "none") return 0;
  const entry = (direction === "above" ? LIE_ABOVE : LIE_BELOW)[tier];
  let val: number;
  if (targetDistance <= 100) {
    val = entry.at100;
  } else if (targetDistance >= 200) {
    val = entry.at200;
  } else {
    val = entry.at100 + (entry.at200 - entry.at100) * ((targetDistance - 100) / 100);
  }
  if (entry.cap !== undefined) {
    val = Math.min(val, entry.cap);
  }
  const signed = direction === "above" ? val : -val;
  return handedness === "left" ? -signed : signed;
}

export function limitSpecialWedgeDownhill(
  clubId: string,
  elevAdj: number,
  elevStyle?: ElevStyle
): number {
  const specialWedges = ["sw50", "sw52", "sw56", "sw60", "sw62"];
  if (!specialWedges.includes(clubId) || elevAdj >= 0) return elevAdj;
  return Math.max(elevAdj, elevStyle === "aggressive" ? -8 : -6.666666666666667);
}

export function getSurfaceAdjustment(inputs: Pick<ShotInputs, "targetDistance" | "surfaceType" | "liePercentage">): {
  surfaceAdjustment: number;
  effectiveBaseYardage: number;
} {
  let surfaceAdjustment = 0;
  let effectiveBaseYardage = inputs.targetDistance;

  if (inputs.surfaceType === "rough" || inputs.surfaceType === "sand") {
    const ratio = inputs.liePercentage / 100;
    if (ratio > 0) {
      const carry = inputs.targetDistance / ratio;
      let penalty = carry - inputs.targetDistance;
      if (inputs.surfaceType === "rough") {
        let factor = 1;
        if (carry >= 200) factor = 0.75;
        else if (carry > 160) factor = 1 - ((carry - 160) / 40) * 0.25;
        penalty *= factor;
      } else if (inputs.surfaceType === "sand") {
        let factor = 1;
        if (carry >= 200) factor = 1.25;
        else if (carry > 160) factor = 1 + ((carry - 160) / 40) * 0.25;
        penalty *= factor;
      }
      surfaceAdjustment = penalty;
      effectiveBaseYardage = Math.round(inputs.targetDistance + penalty);
    }
  }
  return { surfaceAdjustment, effectiveBaseYardage };
}

export function getShapeWindMultiplier(
  inputs: Pick<ShotInputs, "shotShape" | "handedness" | "windMode" | "clubId" | "shapeStrength">,
  signedCrosswind: number,
  model: "wizard" | "operationSports" = "wizard"
): number {
  let shape = inputs.shotShape ?? "straight";
  if (inputs.handedness === "left") {
    if (shape === "draw") shape = "fade";
    else if (shape === "fade") shape = "draw";
  }
  if (model === "operationSports") {
    if (shape === "draw") shape = "fade";
    else if (shape === "fade") shape = "draw";
  }

  const base = model === "operationSports" ? 1 : 1.1;
  let mult = base;
  const isWizardLowMed =
    model === "wizard" && inputs.windMode !== "high" && inputs.windMode !== "veryhigh";
  const isOsLongIron = model === "operationSports" && /^[2-7]i$/.test(inputs.clubId);

  const intoShape =
    model === "operationSports" &&
    (inputs.clubId === "8i" || inputs.clubId === "9i") &&
    inputs.shotShape === "draw"
      ? 0.8
      : isWizardLowMed
        ? 1.2
        : 1;

  const withShape =
    model === "wizard" &&
    inputs.windMode === "high" &&
    /^[2-7]i$/.test(inputs.clubId) &&
    inputs.shotShape === "draw"
      ? 0.93
      : isWizardLowMed
        ? 0.9
        : 1.2;

  if (shape === "draw" && signedCrosswind !== 0) {
    mult = signedCrosswind < 0 ? intoShape : withShape;
  } else if (shape === "fade" && signedCrosswind !== 0) {
    mult = signedCrosswind > 0 ? intoShape : withShape;
  }

  if (shape !== "straight" && mult !== base) {
    const presetPct =
      inputs.shapeStrength === "half"
        ? 50
        : inputs.shapeStrength === "quarter"
          ? 25
          : inputs.shapeStrength === "full"
            ? 100
            : undefined;
    const pct =
      typeof inputs.shapeStrength === "number"
        ? Math.min(100, Math.max(0, inputs.shapeStrength))
        : (presetPct ?? 100);
    if (
      isOsLongIron &&
      inputs.shotShape === "draw" &&
      (inputs.windMode ?? "lowmed") === "lowmed" &&
      pct === 25
    ) {
      return base;
    }
    mult = base + (mult - base) * (pct / 100);
  }

  return mult;
}

export function getWizardWindLateral(
  clubId: string,
  windDirectionDeg: number,
  windSpeedMph: number,
  windMode: WindModeKey
): number {
  const deg = ((windDirectionDeg % 360) + 360) % 360;
  const rad = (deg * Math.PI) / 180;
  let lat = -Math.sin(rad) * windSpeedMph * getAveragedLateral(clubId, deg, windMode);

  let edgeDist = -1;
  let anchor = -1;
  if (deg > 0 && deg < 45) {
    edgeDist = deg;
    anchor = 45;
  } else if (deg > 315 && deg < 360) {
    edgeDist = 360 - deg;
    anchor = 315;
  } else if (deg > 135 && deg < 180) {
    edgeDist = 180 - deg;
    anchor = 135;
  } else if (deg > 180 && deg < 225) {
    edgeDist = deg - 180;
    anchor = 225;
  }

  if (edgeDist > 0 && anchor >= 0) {
    const anchorAvg = getAveragedLateral(clubId, anchor, windMode);
    if (anchorAvg !== 0) {
      const anchorSin = Math.sin((anchor * Math.PI) / 180);
      const anchorLat = -anchorSin * windSpeedMph * anchorAvg;
      const sinRatio = Math.abs(Math.sin(rad)) / Math.abs(anchorSin);
      lat = anchorLat * Math.min(1.25 * sinRatio, 1) * Math.min(edgeDist / 5, 1);
    }
  }

  if (["8i", "9i", "pw"].includes(clubId) && deg > 70 && deg < 90 && windSpeedMph > 0) {
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const leftEdge = smooth(Math.min((deg - 70) / 8, 1));
    const rightEdge = smooth(Math.min((90 - deg) / 10, 1));
    const modeScale = windMode === "high" ? 1.2075 : windMode === "veryhigh" ? 1.342 : 1;
    lat -= 0.8004 * Math.min(windSpeedMph / 3, 1) * leftEdge * rightEdge * modeScale;
  }

  return lat;
}

export function calculateShot(
  inputs: ShotInputs,
  options: { disableDownhillLateralBoost?: boolean } = {}
): ShotResult {
  const club = CLUBS.find((c) => c.id === inputs.clubId) ?? CLUBS[0];
  const windFactor = getWindFactor(inputs.windDirectionDeg);
  const windType = getWindType(windFactor);
  const { surfaceAdjustment, effectiveBaseYardage } = getSurfaceAdjustment(inputs);

  const deg = ((inputs.windDirectionDeg % 360) + 360) % 360;
  const isSpecialWedge = ["sw50", "sw52", "sw56", "sw60", "sw62"].includes(club.id);
  const lookupDeg = windType === "Headwind" ? 180 : deg;
  const lookup = findClosestTestShot(club.id, lookupDeg, inputs.windSpeedMph, inputs.windMode);

  let distRate = lookup ? lookup.distance : 0;
  if (lookupDeg === 180) {
    const spd = inputs.windSpeedMph;
    const baseRate =
      (inputs.windMode ? inputs.windMode === "lowmed" : spd < 14) && isSpecialWedge ? 1.35 : 1.2;
    distRate =
      spd <= 10 ? baseRate : spd >= 15 ? 1.5 : baseRate + ((1.5 - baseRate) / 5) * (spd - 10);
    if (club.id === "pw" && inputs.windMode === "high") {
      distRate = 1.5;
    }
  }

  const sign = Math.abs(windFactor) < 1e-6 ? 0 : windFactor < 0 ? 1 : -1;
  const speed = inputs.windSpeedMph;
  const tailwindCoeff =
    club.category === "driver" || club.category === "wood" || club.category === "hybrid"
      ? 0.8
      : isSpecialWedge
        ? 0.5
        : 0.8;

  let windAdjustment = sign * speed * distRate;
  if (sign < 0) {
    windAdjustment = sign * speed * tailwindCoeff * Math.abs(windFactor);
  }
  if (inputs.surfaceType === "sand" && windAdjustment < 0) {
    windAdjustment *= 0.5;
  }
  if (inputs.isPartial && windAdjustment > 0 && inputs.targetDistance <= 120) {
    windAdjustment *= 0.5;
  }

  let elevationAdjustment: number;
  if (inputs.elevationFeet < 0) {
    const absElev = Math.abs(inputs.elevationFeet);
    if (inputs.elevStyle === "aggressive") {
      const curve: [number, number][] = [
        [0, 0],
        [20, 9.3],
        [30, 12],
        [40, 15.7],
        [50, 19.3],
        [60, 23],
        [70, 26.7],
        [80, 30.3],
        [90, 34],
        [100, 37.7],
      ];
      let val = 0;
      if (absElev < 20) {
        val = absElev / 3;
      } else if (absElev >= 100) {
        val = 37.7 + 0.37 * (absElev - 100);
      } else {
        for (let i = 1; i < curve.length; i++) {
          if (absElev <= curve[i][0]) {
            const t = (absElev - curve[i - 1][0]) / (curve[i][0] - curve[i - 1][0]);
            val = curve[i - 1][1] + (curve[i][1] - curve[i - 1][1]) * t;
            break;
          }
        }
      }
      elevationAdjustment = -val;
    } else {
      elevationAdjustment = -absElev / 3;
    }
    elevationAdjustment = limitSpecialWedgeDownhill(club.id, elevationAdjustment, inputs.elevStyle);
  } else {
    const elev = inputs.elevationFeet;
    const baseElev = elev < 50 ? elev / 3 : 0.38 * elev + 0.0019 * elev * elev;
    elevationAdjustment =
      club.category === "driver"
        ? 1.6666666666666667 * baseElev
        : club.category === "wood"
          ? 1.5 * baseElev
          : baseElev;
  }

  let windLateral = getWizardWindLateral(
    club.id,
    inputs.windDirectionDeg,
    speed,
    inputs.windMode ?? "lowmed"
  );
  if (inputs.crosswindMultipliers && windLateral !== 0) {
    windLateral *= getCrosswindMultiplier(
      inputs.targetDistance,
      inputs.windDirectionDeg,
      inputs.crosswindMultipliers
    );
  }
  if (!isSpecialWedge && windLateral !== 0) {
    const signedCross = speed * Math.sin((inputs.windDirectionDeg * Math.PI) / 180);
    windLateral *= getShapeWindMultiplier(inputs, signedCross) / 1.1;
  }

  const isCrosswindSector = (deg >= 30 && deg <= 150) || (deg >= 210 && deg <= 330);
  const isIronOrWedge = club.category === "iron" || club.category === "wedge";
  const downhillFt = Math.abs(Math.min(inputs.elevationFeet, 0));
  const boostFactor = Math.min(1, Math.max(0, (downhillFt - 20) / 20));
  if (
    !options.disableDownhillLateralBoost &&
    isIronOrWedge &&
    isCrosswindSector &&
    boostFactor > 0 &&
    windLateral !== 0
  ) {
    const boost = (downhillFt / 20) * Math.min(speed / 10, 1) * 2 * boostFactor;
    windLateral += windLateral > 0 ? boost : -boost;
  }
  if (isIronOrWedge && isCrosswindSector && inputs.elevationFeet > 0 && windLateral !== 0) {
    windLateral *= 1 - 0.4 * Math.min(inputs.elevationFeet / 50, 1);
  }
  if (inputs.isPartial) {
    windLateral *= 0.5;
  }

  const lieAngleAdjustment =
    getLieAdjustment(
      inputs.lieTier ?? "none",
      inputs.lieDirection ?? "above",
      inputs.targetDistance,
      inputs.handedness
    ) *
    (inputs.lieAngleSteepness ?? 1) *
    (isSpecialWedge ? 0.8 : 1) *
    (inputs.isPartial ? 0.5 : 1);

  const adjustedYardage =
    effectiveBaseYardage + windAdjustment + elevationAdjustment - (inputs.overpowerOffset ?? 0);
  const delta = adjustedYardage - inputs.targetDistance;

  return {
    adjustedYardage,
    delta,
    windAdjustment,
    elevationAdjustment,
    powerAdjustment: 0,
    lieAdjustment: 0,
    lateralAdjustment: windLateral + lieAngleAdjustment,
    lieAngleAdjustment,
    windFactor,
    windType,
    club,
    surfaceAdjustment,
  };
}

export function calculationModeForChoice(choice: WindChoice): WindModeKey {
  return choice === "low" || choice === "medium" ? "lowmed" : choice;
}

export function selectedWindChoice(windSpeedMph: number): WindChoice {
  const s = Number.isFinite(windSpeedMph) ? Math.max(0, windSpeedMph) : 0;
  if (s <= 5) return "low";
  if (s <= 10) return "medium";
  if (s <= 17) return "high";
  return "veryhigh";
}

export function windModeOptions(): { value: WindChoice; label: string; range: string }[] {
  return [
    { value: "low", label: "Low", range: "0–5" },
    { value: "medium", label: "Medium", range: "6–10" },
    { value: "high", label: "High", range: "11–17" },
    { value: "veryhigh", label: "Very High", range: "18+" },
  ];
}

export function formatSharedShot(shot: SharedShotRecord, golferNote = ""): string {
  const { inputs, result, greenReader } = shot;
  const latSq = (1.25 * Math.abs(result.lateralAdjustment)) / greenReader.lateralYardsPerSquare;
  const fwdDiff = inputs.targetDistance - result.adjustedYardage;
  const payload = {
    format: "Caddie Wizard shot v1",
    capturedAt: shot.timestamp,
    model: shot.model,
    landingResult: "Not recorded — calculation only",
    golferNote: golferNote.trim() || null,
    club: {
      id: inputs.clubId,
      label: result.club.shortName,
      configuredCarryYards: shot.clubCarryYards,
    },
    inputs,
    windSelection: {
      choice: shot.windSelection,
      automatic: shot.windSelectionAutomatic,
    },
    testTuners: {
      active: shot.model === "test",
      headwindMultiplier: 1,
      drawExtraTunePercent: shot.drawTunePct,
      fadeExtraTunePercent: shot.fadeTunePct,
    },
    greenReader,
    lateralDisplayCalibrationMultiplier: 1.25,
    aim: {
      distanceYards: result.adjustedYardage,
      lateralDirection:
        Math.abs(result.lateralAdjustment) <= 0.05
          ? "None"
          : result.lateralAdjustment > 0
            ? "Right"
            : "Left",
      lateralSquares: latSq,
      lateralDisplayedSquares: latSq.toFixed(1),
      forwardDirection: fwdDiff > 0 ? "Back" : "Forward",
      forwardSquares: Math.abs(fwdDiff) / greenReader.forwardYardsPerSquare,
    },
    result,
  };
  return JSON.stringify(payload, null, 2);
}
