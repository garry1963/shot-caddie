"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowBigLeft,
  ArrowBigRight,
  ArrowDownSquare,
  ArrowLeft,
  ArrowUpSquare,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Dumbbell,
  HelpCircle,
  Info,
  Leaf,
  Minus,
  Mountain,
  Plus,
  RotateCcw,
  Settings,
  Share2,
  SlidersHorizontal,
  Target,
  Wind,
} from "lucide-react";
import {
  CLUBS,
  DEFAULT_CROSSWIND_MULTIPLIERS,
  GREEN_READER_PRESETS,
  ROUGH_CARRY_FACTOR,
  calculateShot,
  calculationModeForChoice,
  getDefaultLiePercentage,
  getWindFactor,
  getWindType,
  selectedWindChoice,
  windModeOptions,
} from "@/lib/caddiewizard/calculator";
import {
  DEFAULT_ARCHETYPE_NAMES,
  getActiveArchetype,
  getArchetypeActiveBag,
  getArchetypeNames,
  getBagData,
  getStorageItem,
  loadCrosswindMultipliers,
  saveActiveArchetype,
  saveArchetypeActiveBag,
  saveArchetypeNames,
  saveBagData,
  saveCrosswindMultipliers,
  setStorageItem,
} from "@/lib/caddiewizard/storage";
import type {
  Club,
  CrosswindMultipliers,
  ElevStyle,
  EquipmentBias,
  Handedness,
  LieDirection,
  LieTier,
  SharedShotRecord,
  ShotInputs,
  ShotShape,
  SurfaceType,
  WindChoice,
} from "@/lib/caddiewizard/types";
import { BagSetupModal } from "./BagSetupModal";
import { EquipmentBiasSelector } from "./EquipmentBiasSelector";
import { HelpModal } from "./HelpModal";
import { ProfileDropdown } from "./ProfileDropdown";
import { SettingsModal } from "./SettingsModal";
import { ShareShotModal } from "./ShareShotModal";
import { useColors, useTheme } from "./ThemeContext";
import { WindCompass } from "./WindCompass";

const LIE_ROW_1: { tier: LieTier; label: string; color: string | null }[] = [
  { tier: "none", label: "None", color: null },
  { tier: "green", label: "Green", color: "#4ade80" },
  { tier: "gy", label: "G-Y", color: "#bef264" },
];

const LIE_ROW_2: { tier: LieTier; label: string; color: string }[] = [
  { tier: "yellow", label: "Yellow", color: "#fde047" },
  { tier: "yo", label: "Y-O", color: "#fbbf24" },
  { tier: "orange", label: "Orange", color: "#fb923c" },
  { tier: "or", label: "O-R", color: "#ff8057" },
  { tier: "red", label: "Red", color: "#ff6262" },
];

const SLOPE_COLORS: Record<string, string> = {
  green: "#22c55e",
  gy: "#84cc16",
  yellow: "#eab308",
  yo: "#f59e0b",
  orange: "#f97316",
  or: "#fb5b1f",
  red: "#ef4444",
};

function BreakdownStat({
  label,
  value,
  textOverride,
}: {
  label: string;
  value?: number;
  textOverride?: string;
}) {
  const colors = useColors();

  let valColor = colors.foreground;
  let formatted = textOverride ?? "";
  if (value !== undefined) {
    valColor =
      Math.abs(value) < 0.05
        ? colors.mutedForeground
        : value > 0
          ? colors.red
          : colors.blue;
    formatted = `${value > 0 ? "+" : ""}${value.toFixed(1)}`;
  }

  return (
    <div className="flex-1 flex flex-col items-center">
      <span className="text-[8px] font-bold tracking-[1.5px] mb-[3px] text-[var(--cw-muted-fg)]">
        {label}
      </span>
      <span className="text-[14px] font-bold" style={{ color: valColor }}>
        {formatted}
      </span>
    </div>
  );
}

export function CalculatorScreen() {
  const colors = useColors();
  const { setProfile: setThemeProfile } = useTheme();

  // Modals & Popovers
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [bagModalOpen, setBagModalOpen] = useState(false);
  const [shareShot, setShareShot] = useState<SharedShotRecord | null>(null);
  const [bagMenuOpen, setBagMenuOpen] = useState(false);
  const [bagMenuMode, setBagMenuMode] = useState<"select" | "duplicate">("select");
  const [overwriteConfirmBag, setOverwriteConfirmBag] = useState<number | null>(null);

  // Collapsibles & Info Toggles
  const [grExpanded, setGrExpanded] = useState(false);
  const [grIndex, setGrIndex] = useState(0);
  const [sqTooltipOpen, setSqTooltipOpen] = useState(false);
  const [sqTooltipDismissed, setSqTooltipDismissed] = useState(false);
  const [overpowerInfoOpen, setOverpowerInfoOpen] = useState(false);
  const [targetInfoOpen, setTargetInfoOpen] = useState(false);
  const [elevInfoOpen, setElevInfoOpen] = useState(false);
  const [windModeInfoOpen, setWindModeInfoOpen] = useState(false);

  // Profiles & Bag Data
  const [archetypeId, setArchetypeId] = useState(1);
  const [archetypeNames, setArchetypeNames] = useState<string[]>([
    ...DEFAULT_ARCHETYPE_NAMES,
  ]);
  const [bagId, setBagId] = useState(1);
  const [customYardages, setCustomYardages] = useState<Record<string, number>>(
    {}
  );
  const [bagSelection, setBagSelection] = useState<Record<string, boolean>>({});
  const hydratedRef = useRef(false);

  // Shot Inputs
  const [windSpeed, setWindSpeed] = useState(0);
  const [manualWindChoice, setManualWindChoice] = useState<WindChoice | null>(
    null
  );
  const [windDirection, setWindDirection] = useState(0);
  const [surface, setSurface] = useState<SurfaceType>("fairway");
  const [isPartial, setIsPartial] = useState(false);
  const [targetStr, setTargetStr] = useState("");
  const [elevStr, setElevStr] = useState("");
  const [elevDir, setElevDir] = useState<"uphill" | "downhill" | null>(null);
  const [elevStyle, setElevStyle] = useState<ElevStyle>("standard");
  const [liePctStr, setLiePctStr] = useState("100");
  const [lieTier, setLieTier] = useState<LieTier>("none");
  const [lieSteepness, setLieSteepness] = useState(100);
  const [lieDirection, setLieDirection] = useState<LieDirection>("above");
  const [overpowerOffset, setOverpowerOffset] = useState(0);
  const [shotShape, setShotShape] = useState<ShotShape>("straight");
  const [shapeStrength, setShapeStrength] = useState(25);
  const [handedness, setHandedness] = useState<Handedness>("right");
  const [equipmentBias, setEquipmentBias] = useState<EquipmentBias>("fade");
  const [crosswindMultipliers, setCrosswindMultipliers] =
    useState<CrosswindMultipliers>(DEFAULT_CROSSWIND_MULTIPLIERS);

  // Manual club override tied to the exact conditions key when tapped
  const [manualClubOverride, setManualClubOverride] = useState<{
    clubId: string;
    key: string;
  } | null>(null);

  // Refs for scrolling
  const pageTopRef = useRef<HTMLDivElement | null>(null);
  const breakdownRef = useRef<HTMLDivElement | null>(null);
  const sideHillRef = useRef<HTMLDivElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const clubChipRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Hydrate persisted preferences & bag data on mount
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (getStorageItem("cw_sq_tooltip_dismissed") === "1") {
        setSqTooltipDismissed(true);
      }
      const savedShape = getStorageItem("cw_shot_shape");
      if (
        savedShape === "draw" ||
        savedShape === "straight" ||
        savedShape === "fade"
      ) {
        setShotShape(savedShape);
      }
      const savedHand = getStorageItem("cw_handedness");
      if (savedHand === "right" || savedHand === "left") {
        setHandedness(savedHand);
      }
      const savedBias = getStorageItem("cw_equipment_bias");
      if (savedBias === "fade" || savedBias === "draw") {
        setEquipmentBias(savedBias);
      }
      const savedGr = Number(getStorageItem("cw_green_reader_idx"));
      if (
        Number.isInteger(savedGr) &&
        savedGr >= 0 &&
        savedGr < GREEN_READER_PRESETS.length
      ) {
        setGrIndex(savedGr);
      }

      const activeProf = getActiveArchetype();
      const activeBag = getArchetypeActiveBag(activeProf);
      const names = getArchetypeNames();
      const bagData = getBagData(activeBag, activeProf);

      setArchetypeId(activeProf);
      setThemeProfile(activeProf);
      setArchetypeNames(names);
      setBagId(activeBag);
      setCustomYardages(bagData.yardages);
      setBagSelection(bagData.selection);
      setCrosswindMultipliers(loadCrosswindMultipliers());
      hydratedRef.current = true;
    });
    return () => cancelAnimationFrame(id);
  }, [setThemeProfile]);

  // Debounced bag save
  useEffect(() => {
    if (!hydratedRef.current) return;
    const t = setTimeout(() => {
      saveBagData(bagId, bagSelection, customYardages, archetypeId);
    }, 400);
    return () => clearTimeout(t);
  }, [bagId, bagSelection, customYardages, archetypeId]);

  const windChoice: WindChoice =
    manualWindChoice ?? selectedWindChoice(windSpeed);
  const windMode = calculationModeForChoice(windChoice);

  const grPreset = GREEN_READER_PRESETS[grIndex] ?? GREEN_READER_PRESETS[0];
  const grLat = grPreset.lat;
  const grFwd = grPreset.fwd;

  const activeClubs = useMemo(
    () => CLUBS.filter((c) => bagSelection[c.id] !== false),
    [bagSelection]
  );

  const leftColClubs = useMemo(() => {
    const mid = Math.ceil(activeClubs.length / 2);
    return activeClubs.slice(0, mid);
  }, [activeClubs]);

  const rightColClubs = useMemo(() => {
    const mid = Math.ceil(activeClubs.length / 2);
    return activeClubs.slice(mid);
  }, [activeClubs]);

  const conditionsKey = useMemo(
    () =>
      JSON.stringify([
        targetStr,
        windSpeed,
        windDirection,
        surface,
        elevStr,
        elevDir,
        liePctStr,
        lieTier,
        lieDirection,
        lieSteepness,
        elevStyle,
        isPartial,
        windMode,
        overpowerOffset,
        shotShape,
        shapeStrength,
        handedness,
        equipmentBias,
        crosswindMultipliers,
        customYardages,
        bagSelection,
      ]),
    [
      targetStr,
      windSpeed,
      windDirection,
      surface,
      elevStr,
      elevDir,
      liePctStr,
      lieTier,
      lieDirection,
      lieSteepness,
      elevStyle,
      isPartial,
      windMode,
      overpowerOffset,
      shotShape,
      shapeStrength,
      handedness,
      equipmentBias,
      crosswindMultipliers,
      customYardages,
      bagSelection,
    ]
  );

  const recommendedClubId = useMemo(() => {
    const target = parseFloat(targetStr);
    if (Number.isNaN(target) || target <= 0) return "driver";

    const pool = activeClubs.length > 0 ? activeClubs : CLUBS;
    const sorted = [...pool].sort(
      (a, b) =>
        (customYardages[a.id] ?? a.defaultYardage) -
        (customYardages[b.id] ?? b.defaultYardage)
    );
    const findClubForDist = (dist: number): Club =>
      sorted.find((c) => (customYardages[c.id] ?? c.defaultYardage) >= dist) ??
      sorted[sorted.length - 1];

    let carryEst = target;
    if (surface === "rough") carryEst = target / ROUGH_CARRY_FACTOR;
    else if (surface === "sand") carryEst = target / 1.19;

    const initialClub = findClubForDist(carryEst);
    const elevVal = parseFloat(elevStr) || 0;
    const signedElev =
      elevDir === "uphill" ? elevVal : elevDir === "downhill" ? -elevVal : 0;
    const defaultLie = getDefaultLiePercentage(surface);
    const parsedLie = parseFloat(liePctStr);
    const liePct =
      liePctStr === "" || Number.isNaN(parsedLie) ? defaultLie : parsedLie;

    const firstPass = calculateShot({
      targetDistance: target,
      windSpeedMph: windSpeed,
      windDirectionDeg: windDirection,
      elevationFeet: signedElev,
      shotPowerPct: 100,
      liePercentage: liePct,
      clubId: initialClub.id,
      surfaceType: surface,
      lieTier,
      lieDirection,
      lieAngleSteepness: lieSteepness / 100,
      elevStyle,
      isPartial,
      windMode,
      overpowerOffset,
      shotShape,
      shapeStrength,
      handedness,
      equipmentBias,
      crosswindMultipliers,
    });

    return findClubForDist(firstPass.adjustedYardage).id;
  }, [
    targetStr,
    activeClubs,
    customYardages,
    surface,
    elevStr,
    elevDir,
    liePctStr,
    windSpeed,
    windDirection,
    lieTier,
    lieDirection,
    lieSteepness,
    elevStyle,
    isPartial,
    windMode,
    overpowerOffset,
    shotShape,
    shapeStrength,
    handedness,
    equipmentBias,
    crosswindMultipliers,
  ]);

  const selectedClubId =
    manualClubOverride && manualClubOverride.key === conditionsKey
      ? manualClubOverride.clubId
      : recommendedClubId;

  const shotData = useMemo(() => {
    const target = parseFloat(targetStr);
    if (Number.isNaN(target) || target <= 0) return null;

    const elevVal = parseFloat(elevStr) || 0;
    const signedElev =
      elevDir === "uphill" ? elevVal : elevDir === "downhill" ? -elevVal : 0;
    const defaultLie = getDefaultLiePercentage(surface);
    const parsedLie = parseFloat(liePctStr);
    const liePct =
      liePctStr === "" || Number.isNaN(parsedLie) ? defaultLie : parsedLie;

    const inputs: ShotInputs = {
      targetDistance: target,
      windSpeedMph: windSpeed,
      windDirectionDeg: windDirection,
      elevationFeet: signedElev,
      shotPowerPct: 100,
      liePercentage: liePct,
      clubId: selectedClubId,
      surfaceType: surface,
      lieTier,
      lieDirection,
      lieAngleSteepness: lieSteepness / 100,
      elevStyle,
      isPartial,
      windMode,
      overpowerOffset,
      shotShape,
      shapeStrength,
      handedness,
      equipmentBias,
      crosswindMultipliers,
    };

    return { inputs, result: calculateShot(inputs) };
  }, [
    targetStr,
    elevStr,
    elevDir,
    surface,
    liePctStr,
    windSpeed,
    windDirection,
    selectedClubId,
    lieTier,
    lieDirection,
    lieSteepness,
    elevStyle,
    isPartial,
    windMode,
    overpowerOffset,
    shotShape,
    shapeStrength,
    handedness,
    equipmentBias,
    crosswindMultipliers,
  ]);

  // Smoothly center the active club chip in its vertical column
  useEffect(() => {
    const chip = clubChipRefs.current[selectedClubId];
    if (!chip) return;
    const isLeft = leftColClubs.some((c) => c.id === selectedClubId);
    const container = isLeft ? leftColRef.current : rightColRef.current;
    if (!container) return;
    const targetTop = Math.max(0, chip.offsetTop - 88);
    container.scrollTo({ top: targetTop, behavior: "smooth" });
  }, [selectedClubId, leftColClubs]);

  const handleWindSpeedChange = (nextSpeed: number) => {
    const clamped = Math.max(0, Math.min(30, nextSpeed));
    if (clamped !== windSpeed) {
      setManualWindChoice(null);
    }
    setWindSpeed(clamped);
  };

  const handleTargetStep = (delta: number) => {
    const cur = parseFloat(targetStr) || 0;
    const next = Math.max(0, Math.min(600, cur + delta));
    setTargetStr(String(next));
  };

  const handleElevStep = (delta: number) => {
    const cur = parseFloat(elevStr) || 0;
    const next = Math.max(0, cur + delta);
    setElevStr(String(next));
  };

  const handleLieStep = (delta: number) => {
    const parsed = parseFloat(liePctStr);
    const cur = Number.isNaN(parsed)
      ? getDefaultLiePercentage(surface)
      : parsed;
    const next = Math.max(0, Math.min(100, cur + delta));
    setLiePctStr(String(next));
  };

  const handleReset = () => {
    setManualWindChoice(null);
    setWindSpeed(0);
    setWindDirection(0);
    setSurface("fairway");
    setTargetStr("");
    setElevStr("");
    setElevDir(null);
    setLiePctStr("100");
    setLieTier("none");
    setLieSteepness(100);
    setLieDirection("above");
    setIsPartial(false);
    setOverpowerOffset(0);
    setShotShape("straight");
    setStorageItem("cw_shot_shape", "straight");
    setShapeStrength(25);
    setManualClubOverride(null);
    pageTopRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectProfile = (nextId: number) => {
    saveBagData(bagId, bagSelection, customYardages, archetypeId);
    setBagMenuOpen(false);
    setBagMenuMode("select");
    setOverwriteConfirmBag(null);
    const nextBag = getArchetypeActiveBag(nextId);
    const nextData = getBagData(nextBag, nextId);
    saveActiveArchetype(nextId);
    setArchetypeId(nextId);
    setThemeProfile(nextId);
    setBagId(nextBag);
    setCustomYardages(nextData.yardages);
    setBagSelection(nextData.selection);
  };

  const handleRenameProfile = (id: number, rawName: string) => {
    const updated = [...archetypeNames];
    const clean =
      rawName.trim() || updated[id - 1] || DEFAULT_ARCHETYPE_NAMES[id - 1];
    updated[id - 1] = clean;
    setArchetypeNames(updated);
    saveArchetypeNames(updated);
  };

  const handleSwitchBag = (nextBagId: number) => {
    saveBagData(bagId, bagSelection, customYardages, archetypeId);
    const nextData = getBagData(nextBagId, archetypeId);
    saveArchetypeActiveBag(archetypeId, nextBagId);
    setBagId(nextBagId);
    setCustomYardages(nextData.yardages);
    setBagSelection(nextData.selection);
    setBagMenuOpen(false);
  };

  const handleDuplicateBagTo = (destBagId: number) => {
    const existing = getBagData(destBagId, archetypeId);
    const hasData =
      Object.keys(existing.selection).length > 0 ||
      Object.keys(existing.yardages).length > 0;
    if (hasData && overwriteConfirmBag !== destBagId) {
      setOverwriteConfirmBag(destBagId);
      return;
    }
    saveBagData(destBagId, bagSelection, customYardages, archetypeId);
    saveArchetypeActiveBag(archetypeId, destBagId);
    setBagId(destBagId);
    setBagMenuOpen(false);
    setBagMenuMode("select");
    setOverwriteConfirmBag(null);
  };

  const handleOpenShare = () => {
    if (!shotData) return;
    setShareShot({
      inputs: shotData.inputs,
      result: shotData.result,
      model: "wizard",
      clubCarryYards:
        customYardages[shotData.inputs.clubId] ??
        shotData.result.club.defaultYardage,
      greenReader: {
        label: grPreset.label,
        lateralYardsPerSquare: grLat,
        forwardYardsPerSquare: grFwd,
      },
      windSelection: windChoice,
      windSelectionAutomatic: manualWindChoice === null,
      drawTunePct: 0,
      fadeTunePct: 0,
      timestamp: new Date().toISOString(),
    });
  };

  const scrollSideHillVisible = () => {
    window.setTimeout(() => {
      sideHillRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 60);
  };

  const windType = getWindType(getWindFactor(windDirection));
  const result = shotData?.result ?? null;
  const latAdj = result?.lateralAdjustment ?? 0;
  const latDirLabel = latAdj >= 0 ? "Right" : "Left";
  const absLat = Math.abs(latAdj);
  const latSquares = absLat * (1.25 / grLat);
  const latColor =
    absLat < 0.05 ? colors.foreground : latAdj >= 0 ? colors.red : colors.blue;

  const targetNum = parseFloat(targetStr);
  const fwdDiff =
    result && Number.isFinite(targetNum) ? targetNum - result.adjustedYardage : 0;
  const fwdSquares = Math.abs(fwdDiff) / grFwd;
  const fwdLabel = fwdDiff > 0 ? "BACK" : "FWD";

  const slopeColor = SLOPE_COLORS[lieTier] ?? colors.primary;
  const slopeMax = lieTier === "red" ? 500 : 200;
  const slopeTiltDeg = (lieDirection === "above" ? -1 : 1) * 0.13 * lieSteepness;

  const renderClubChip = (club: Club) => {
    const selected = club.id === selectedClubId;
    const yd = customYardages[club.id] ?? club.defaultYardage;
    return (
      <button
        key={club.id}
        ref={(el) => {
          clubChipRefs.current[club.id] = el;
        }}
        type="button"
        onClick={() =>
          setManualClubOverride({ clubId: club.id, key: conditionsKey })
        }
        className={`w-[52px] rounded-[8px] border px-1 py-[6px] mb-[5px] flex flex-col items-center cursor-pointer transition-colors ${
          selected
            ? "bg-[var(--cw-control-fill)] border-[var(--cw-primary)]"
            : "bg-[var(--cw-muted)] border-[var(--cw-border)]"
        }`}
      >
        <span
          className={`text-[11px] font-bold leading-tight ${
            selected ? "text-[var(--cw-primary-fg)]" : "text-[var(--cw-fg)]"
          }`}
        >
          {club.shortName}
        </span>
        <span
          className={`text-[9px] mt-[1px] leading-tight ${
            selected
              ? "text-[var(--cw-control-detail-fg)]"
              : "text-[var(--cw-muted-fg)]"
          }`}
        >
          {yd}
        </span>
      </button>
    );
  };

  return (
    <div className="w-full max-w-[480px] lg:max-w-[1160px] min-h-screen flex flex-col bg-[var(--cw-bg)] shadow-[0_0_40px_rgba(0,0,0,0.6)] lg:shadow-none">
      {/* Unified Responsive App Header */}
      <header className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 px-4 lg:px-6 pt-4 pb-[14px] bg-[var(--cw-bg)] border-b border-[var(--cw-border)] shrink-0">
        <div className="flex items-baseline gap-3 shrink-0">
          <div>
            <div className="text-[22px] font-bold tracking-[4px] leading-[26px] text-[var(--cw-fg)]">
              SHOT
            </div>
            <div className="text-[13px] font-semibold tracking-[4px] leading-[16px] text-[var(--cw-primary)]">
              CADDIE
            </div>
          </div>
          <span className="hidden lg:inline text-[12px] font-medium text-[var(--cw-muted-fg)] border-l border-[var(--cw-border)] pl-3 whitespace-nowrap">
            PGA 2K25 Shot Calculator
          </span>
        </div>

        {/* Profile + Bag + Settings + Reset Toolbar (second row on mobile, inline on desktop) */}
        <div className="flex items-stretch gap-[6px] w-full lg:w-auto lg:ml-auto order-3 lg:order-2">
          <div className="flex-1 min-w-0 lg:flex-initial lg:w-[190px] flex">
            <ProfileDropdown
              active={archetypeId}
              names={archetypeNames}
              onSelect={handleSelectProfile}
              onRename={handleRenameProfile}
            />
          </div>

          <button
            type="button"
            onClick={() => setBagModalOpen(true)}
            aria-label="Bag management"
            className="min-w-[44px] min-h-[44px] lg:px-3 rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] hover:bg-[var(--cw-muted)] transition-colors flex items-center justify-center gap-[6px] text-[var(--cw-primary)] shrink-0 cursor-pointer whitespace-nowrap"
          >
            <Briefcase className="w-[18px] h-[18px]" />
            <span className="hidden lg:inline text-[13px] font-semibold text-[var(--cw-fg)]">
              Manage Bag
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Settings"
            className="min-w-[44px] min-h-[44px] lg:px-3 rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] hover:bg-[var(--cw-muted)] transition-colors flex items-center justify-center gap-[6px] text-[var(--cw-primary)] shrink-0 cursor-pointer whitespace-nowrap"
          >
            <Settings className="w-[18px] h-[18px]" />
            <span className="hidden lg:inline text-[13px] font-semibold text-[var(--cw-fg)]">
              Settings
            </span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset all shot inputs"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center gap-[5px] px-3 rounded-[10px] border border-[var(--cw-primary)]/40 bg-[var(--cw-control-tint)] hover:opacity-90 transition-opacity text-[var(--cw-primary)] shrink-0 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden min-[420px]:inline text-[13px] font-semibold text-[var(--cw-control-fg)]">
              Reset
            </span>
          </button>
        </div>

        {/* Share + Help Utility Actions */}
        <div className="flex items-center gap-2 shrink-0 order-2 lg:order-3">
          <button
            type="button"
            disabled={!result}
            onClick={handleOpenShare}
            aria-label="Share current shot"
            className="min-w-[40px] h-[40px] lg:h-[44px] lg:px-3 rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] hover:bg-[var(--cw-muted)] transition-colors flex items-center justify-center gap-[6px] text-[var(--cw-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-default whitespace-nowrap"
          >
            <Share2 className="w-[18px] h-[18px]" />
            <span className="hidden lg:inline text-[13px] font-semibold text-[var(--cw-fg)]">
              Share
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            aria-label="Help"
            className="min-w-[40px] h-[40px] lg:h-[44px] lg:px-3 rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] hover:bg-[var(--cw-muted)] transition-colors flex items-center justify-center gap-[6px] text-[var(--cw-primary)] cursor-pointer whitespace-nowrap"
          >
            <HelpCircle className="w-[19px] h-[19px]" />
            <span className="hidden lg:inline text-[13px] font-semibold text-[var(--cw-fg)]">
              Guide
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Sticky Result Bar */}
      {result && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Current shot result. Tap to view the shot breakdown."
          onClick={() =>
            breakdownRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            })
          }
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              breakdownRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
              });
            }
          }}
          className="lg:hidden sticky top-0 z-30 min-h-[68px] pl-3 pr-2 py-[7px] bg-[var(--cw-secondary)] border-b border-[var(--cw-primary)]/40 flex items-center shadow-[0_4px_14px_rgba(0,0,0,0.45)] cursor-pointer tabular-nums"
        >
          <div className="flex-1 min-w-0 flex flex-col items-center justify-center">
            <span className="text-[9px] font-bold tracking-[1px] mb-[2px] text-[var(--cw-muted-fg)]">
              AIM DIST
            </span>
            <span className="text-[26px] leading-[30px] font-bold text-[var(--cw-fg)]">
              {result.adjustedYardage.toFixed(1)}
              <span className="text-[13px] font-medium text-[var(--cw-muted-fg)]">
                {" "}
                yd
              </span>
            </span>
          </div>

          <div className="w-[1px] h-[30px] bg-[var(--cw-border)] shrink-0" />

          <div className="flex-1 min-w-0 flex flex-col items-center justify-center">
            <span className="text-[9px] font-bold tracking-[1px] mb-[2px] text-[var(--cw-muted-fg)]">
              {Math.abs(fwdDiff) < 0.5 ? "FWD / BACK" : `AIM ${fwdLabel}`}
            </span>
            <span className="text-[26px] leading-[30px] font-bold text-[var(--cw-fg)]">
              {Math.abs(fwdDiff) < 0.5 ? "—" : fwdSquares.toFixed(2)}
              {Math.abs(fwdDiff) >= 0.5 && (
                <span className="text-[13px] font-medium text-[var(--cw-muted-fg)]">
                  {" "}
                  sq
                </span>
              )}
            </span>
          </div>

          <div className="w-[1px] h-[30px] bg-[var(--cw-border)] shrink-0" />

          <div className="flex-1 min-w-0 flex flex-col items-center justify-center">
            <span className="text-[9px] font-bold tracking-[1px] mb-[2px] text-[var(--cw-muted-fg)]">
              {absLat > 0.05 ? `AIM ${latDirLabel.toUpperCase()}` : "LATERAL"}
            </span>
            <div className="flex items-center gap-1">
              {absLat > 0.05 &&
                (latAdj >= 0 ? (
                  <ArrowBigRight
                    className="w-5 h-5 fill-current shrink-0"
                    style={{ color: latColor }}
                  />
                ) : (
                  <ArrowBigLeft
                    className="w-5 h-5 fill-current shrink-0"
                    style={{ color: latColor }}
                  />
                ))}
              <span
                className="text-[26px] leading-[30px] font-bold"
                style={{ color: latColor }}
              >
                {latSquares.toFixed(1)}
                <span className="text-[13px] font-medium text-[var(--cw-muted-fg)]">
                  {" "}
                  sq
                </span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
            aria-label="Reset calculator"
            className="w-9 h-9 ml-1 rounded-[9px] border border-[var(--cw-border)] bg-[var(--cw-card)] flex items-center justify-center text-[var(--cw-primary)] shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-[18px] h-[18px]" />
          </button>
        </div>
      )}

      {/* Main Content */}
      <main
        ref={pageTopRef}
        className="flex-1 p-[10px] pb-6 lg:px-6 lg:py-5 flex flex-col gap-3 lg:gap-4"
      >
        {/* Desktop Persistent Result & Breakdown Dashboard Strip */}
        <section
          aria-label="Desktop shot result summary"
          className="hidden lg:flex items-center justify-between gap-4 rounded-[14px] border border-[var(--cw-primary)]/35 bg-[var(--cw-secondary)] px-6 py-3.5 shadow-[0_4px_16px_rgba(0,0,0,0.28)] tabular-nums"
        >
          <div className="flex items-center gap-6 flex-1 min-w-0">
            <div className="flex flex-col min-w-[115px]">
              <span className="text-[10px] font-bold tracking-[1.2px] text-[var(--cw-muted-fg)]">
                AIM DIST
              </span>
              <span className="text-[30px] leading-[34px] font-bold text-[var(--cw-fg)]">
                {result ? (
                  <>
                    {result.adjustedYardage.toFixed(1)}
                    <span className="text-[14px] font-medium text-[var(--cw-muted-fg)]">
                      {" "}
                      yd
                    </span>
                  </>
                ) : (
                  <span className="text-[var(--cw-muted-fg)]">—</span>
                )}
              </span>
            </div>

            <div className="w-[1px] h-[38px] bg-[var(--cw-border)] shrink-0" />

            <div className="flex flex-col min-w-[115px]">
              <span className="text-[10px] font-bold tracking-[1.2px] text-[var(--cw-muted-fg)]">
                {result && Math.abs(fwdDiff) >= 0.5
                  ? `AIM ${fwdLabel}`
                  : "FWD / BACK"}
              </span>
              <span className="text-[30px] leading-[34px] font-bold text-[var(--cw-fg)]">
                {result ? (
                  Math.abs(fwdDiff) < 0.5 ? (
                    "—"
                  ) : (
                    <>
                      {fwdSquares.toFixed(2)}
                      <span className="text-[14px] font-medium text-[var(--cw-muted-fg)]">
                        {" "}
                        sq
                      </span>
                    </>
                  )
                ) : (
                  <span className="text-[var(--cw-muted-fg)]">—</span>
                )}
              </span>
            </div>

            <div className="w-[1px] h-[38px] bg-[var(--cw-border)] shrink-0" />

            <div className="flex flex-col min-w-[130px]">
              <span className="text-[10px] font-bold tracking-[1.2px] text-[var(--cw-muted-fg)]">
                {result && absLat > 0.05
                  ? `AIM ${latDirLabel.toUpperCase()}`
                  : "LATERAL"}
              </span>
              <div className="flex items-center gap-1.5">
                {result &&
                  absLat > 0.05 &&
                  (latAdj >= 0 ? (
                    <ArrowBigRight
                      className="w-6 h-6 fill-current shrink-0"
                      style={{ color: latColor }}
                    />
                  ) : (
                    <ArrowBigLeft
                      className="w-6 h-6 fill-current shrink-0"
                      style={{ color: latColor }}
                    />
                  ))}
                <span
                  className="text-[30px] leading-[34px] font-bold"
                  style={{ color: result ? latColor : colors.mutedForeground }}
                >
                  {result ? (
                    <>
                      {latSquares.toFixed(1)}
                      <span className="text-[14px] font-medium text-[var(--cw-muted-fg)]">
                        {" "}
                        sq
                      </span>
                    </>
                  ) : (
                    "—"
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="w-[1px] h-[42px] bg-[var(--cw-border)] shrink-0" />

          {result ? (
            <div className="flex items-center gap-5 shrink-0">
              <BreakdownStat label="WIND" value={result.windAdjustment} />
              <BreakdownStat label="ELEV" value={result.elevationAdjustment} />
              <BreakdownStat
                label="CLUB"
                textOverride={result.club.shortName}
              />
              {result.surfaceAdjustment !== 0 && (
                <BreakdownStat label="SURF" value={result.surfaceAdjustment} />
              )}
              {result.lieAngleAdjustment !== 0 && (
                <BreakdownStat label="LIE" value={result.lieAngleAdjustment} />
              )}
            </div>
          ) : (
            <div className="text-[13px] font-medium text-[var(--cw-muted-fg)] whitespace-nowrap">
              Enter Target Distance to compute aim &amp; club selection
            </div>
          )}
        </section>

        {/* Responsive 2-Column Desktop Grid */}
        <div className="flex flex-col gap-2 lg:grid lg:grid-cols-12 lg:gap-4 lg:items-start">
          {/* LEFT WORKSPACE COLUMN: Bag Selector + Wind Compass & Club Matrix + Green Reader */}
          <div className="contents lg:flex lg:flex-col lg:col-span-5 lg:gap-3">
            {/* Bag Dropdown + RIGHTY / LEFTY + Bias */}
            <div className="relative z-20 mb-1 lg:mb-0">
              <div className="flex items-stretch gap-[6px]">
                <button
                  type="button"
                  onClick={() => {
                    setBagMenuOpen((prev) => !prev);
                    setBagMenuMode("select");
                    setOverwriteConfirmBag(null);
                  }}
                  aria-expanded={bagMenuOpen}
                  className="flex-1 flex items-center justify-between py-2 px-2.5 rounded-[8px] border border-[var(--cw-primary)] bg-[var(--cw-control-tint)] cursor-pointer"
                >
                  <span className="text-[11px] font-bold tracking-[1px] text-[var(--cw-control-fg)] truncate">
                    BAG {bagId}
                  </span>
                  {bagMenuOpen ? (
                    <ChevronUp className="w-3 h-3 text-[var(--cw-primary)] shrink-0" />
                  ) : (
                    <ChevronDown className="w-3 h-3 text-[var(--cw-primary)] shrink-0" />
                  )}
                </button>

                {(["right", "left"] as const).map((hand) => {
                  const selected = handedness === hand;
                  return (
                    <button
                      key={hand}
                      type="button"
                      onClick={() => {
                        setHandedness(hand);
                        setStorageItem("cw_handedness", hand);
                      }}
                      className={`flex-[0.85] py-2 rounded-[8px] border text-[11px] font-bold flex items-center justify-center cursor-pointer ${
                        selected
                          ? "bg-[var(--cw-control-tint)] border-[var(--cw-primary)] text-[var(--cw-control-fg)]"
                          : "bg-[var(--cw-muted)] border-[var(--cw-border)] text-[var(--cw-muted-fg)]"
                      }`}
                    >
                      {hand === "right" ? "RIGHTY" : "LEFTY"}
                    </button>
                  );
                })}

                <EquipmentBiasSelector
                  value={equipmentBias}
                  onChange={(next) => {
                    setEquipmentBias(next);
                    setStorageItem("cw_equipment_bias", next);
                  }}
                />
              </div>

              {bagMenuOpen && (
                <div className="mt-[6px] rounded-[8px] border border-[var(--cw-border)] bg-[var(--cw-card)] overflow-hidden">
                  {bagMenuMode === "select" ? (
                    <>
                      {[1, 2, 3, 4].map((id) => {
                        const active = id === bagId;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleSwitchBag(id)}
                            className="w-full flex items-center justify-between py-[11px] px-[14px] hover:bg-[var(--cw-muted)] cursor-pointer"
                          >
                            <span
                              className={`text-[13px] font-bold tracking-[1px] ${
                                active
                                  ? "text-[var(--cw-control-fg)]"
                                  : "text-[var(--cw-fg)]"
                              }`}
                            >
                              BAG {id}
                            </span>
                            {active && (
                              <Check className="w-4 h-4 text-[var(--cw-primary)]" />
                            )}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => {
                          setBagMenuMode("duplicate");
                          setOverwriteConfirmBag(null);
                        }}
                        className="w-full flex items-center py-[11px] px-[14px] border-t border-[var(--cw-border)] hover:bg-[var(--cw-muted)] cursor-pointer"
                      >
                        <Copy className="w-[15px] h-[15px] text-[var(--cw-muted-fg)]" />
                        <span className="text-[13px] font-semibold text-[var(--cw-muted-fg)] ml-2">
                          Duplicate BAG {bagId}…
                        </span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="py-[7px] px-[14px] border-b border-[var(--cw-border)] text-[10px] font-bold tracking-[1px] text-[var(--cw-muted-fg)]">
                        COPY BAG {bagId} TO
                      </div>
                      {[1, 2, 3, 4]
                        .filter((id) => id !== bagId)
                        .map((id) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleDuplicateBagTo(id)}
                            className="w-full flex items-center justify-between py-[11px] px-[14px] hover:bg-[var(--cw-muted)] cursor-pointer"
                          >
                            <span className="text-[13px] font-bold tracking-[1px] text-[var(--cw-fg)]">
                              BAG {id}
                            </span>
                            {overwriteConfirmBag === id && (
                              <span className="text-[11px] font-semibold text-[#ef4444]">
                                tap again to overwrite
                              </span>
                            )}
                          </button>
                        ))}
                      <button
                        type="button"
                        onClick={() => {
                          setBagMenuMode("select");
                          setOverwriteConfirmBag(null);
                        }}
                        className="w-full flex items-center py-[11px] px-[14px] border-t border-[var(--cw-border)] hover:bg-[var(--cw-muted)] cursor-pointer"
                      >
                        <ArrowLeft className="w-[15px] h-[15px] text-[var(--cw-muted-fg)]" />
                        <span className="text-[13px] font-semibold text-[var(--cw-muted-fg)] ml-2">
                          Back
                        </span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Wind Direction & Club Columns Card */}
            <section className="rounded-[14px] border border-[var(--cw-border)] bg-[var(--cw-card)] p-[10px] lg:p-4">
              <div className="flex items-center justify-between mb-[14px]">
                <div className="text-[10px] font-bold tracking-[2.5px] text-[var(--cw-primary)]">
                  WIND DIRECTION
                </div>
                <span className="hidden lg:inline text-[11px] text-[var(--cw-muted-fg)]">
                  Drag dial or use arrows
                </span>
              </div>

              <div className="flex items-center justify-between tabular-nums">
                <div
                  ref={leftColRef}
                  className="flex-1 max-h-[260px] overflow-y-auto no-scrollbar mr-[6px] flex flex-col items-start"
                >
                  {leftColClubs.map(renderClubChip)}
                </div>

                <WindCompass
                  value={windDirection}
                  onChange={setWindDirection}
                  windSpeed={windSpeed}
                  windType={windType}
                />

                <div
                  ref={rightColRef}
                  className="flex-1 max-h-[260px] overflow-y-auto no-scrollbar ml-[6px] flex flex-col items-end"
                >
                  {rightColClubs.map(renderClubChip)}
                </div>
              </div>

              {/* Desktop Quick Compass Presets */}
              <div className="hidden lg:grid lg:grid-cols-8 lg:gap-1.5 mt-4 pt-3 border-t border-[var(--cw-border)]">
                {[
                  { label: "N", deg: 0 },
                  { label: "NE", deg: 45 },
                  { label: "E", deg: 90 },
                  { label: "SE", deg: 135 },
                  { label: "S", deg: 180 },
                  { label: "SW", deg: 225 },
                  { label: "W", deg: 270 },
                  { label: "NW", deg: 315 },
                ].map((preset) => {
                  const active = windDirection === preset.deg;
                  return (
                    <button
                      key={preset.deg}
                      type="button"
                      onClick={() => setWindDirection(preset.deg)}
                      aria-label={`Set wind direction to ${preset.label} (${preset.deg} degrees)`}
                      className={`py-1.5 rounded-[6px] border text-[11px] font-semibold cursor-pointer tabular-nums transition-colors ${
                        active
                          ? "bg-[var(--cw-control-tint)] border-[var(--cw-primary)] text-[var(--cw-control-fg)]"
                          : "bg-[var(--cw-muted)] border-[var(--cw-border)] text-[var(--cw-muted-fg)] hover:text-[var(--cw-fg)]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </section>
            {/* Set Your Green Reader Card */}
            <section className="rounded-[14px] border border-[var(--cw-border)] bg-[var(--cw-card)] p-[10px] lg:p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[6px]">
                  <button
                    type="button"
                    onClick={() => setGrExpanded((prev) => !prev)}
                    className="text-left text-[11px] font-bold tracking-[1.5px] text-[var(--cw-fg)] cursor-pointer"
                  >
                    SET YOUR GREEN READER
                  </button>
                  {!sqTooltipDismissed && (
                    <button
                      type="button"
                      aria-label="Explain forward and back squares"
                      onClick={() => setSqTooltipOpen((prev) => !prev)}
                      className="text-[var(--cw-muted-fg)] cursor-pointer p-[2px]"
                    >
                      <Info className="w-[15px] h-[15px]" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setGrExpanded((prev) => !prev)}
                  aria-expanded={grExpanded}
                  className="flex items-center gap-[6px] cursor-pointer"
                >
                  <span
                    className={`text-[12px] font-semibold ${
                      grIndex === 0
                        ? "text-[var(--cw-control-fg)]"
                        : "text-[var(--cw-fg)]"
                    }`}
                  >
                    {grPreset.label}
                  </span>
                  {grExpanded ? (
                    <ChevronUp className="w-[14px] h-[14px] text-[var(--cw-muted-fg)]" />
                  ) : (
                    <ChevronDown className="w-[14px] h-[14px] text-[var(--cw-muted-fg)]" />
                  )}
                </button>
              </div>

              {sqTooltipOpen && !sqTooltipDismissed && (
                <div className="mt-[6px] p-[10px] rounded-[8px] bg-[var(--cw-card)] border border-[var(--cw-border)] text-[12px] leading-[18px] text-[var(--cw-fg)]">
                  <p>
                    Move your aim marker the sticky bar&apos;s AIM FWD or AIM BACK
                    number of squares from the pin.
                    <br />
                    Calibrated at {grFwd} yd/sq ({grPreset.label}). Set your Green
                    Reader here.
                    <br />
                    <br />
                    Results are typically within 1–2 yd of target. For best accuracy
                    use full power shots.
                  </p>
                  <div className="flex flex-col items-start gap-[6px] mt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setStorageItem("cw_sq_tooltip_dismissed", "1");
                        setSqTooltipDismissed(true);
                        setSqTooltipOpen(false);
                      }}
                      className="py-1 px-[10px] rounded-[6px] bg-[var(--cw-muted)] border border-[var(--cw-border)] text-[12px] text-[var(--cw-muted-fg)] cursor-pointer"
                    >
                      Don&apos;t show again
                    </button>
                    <button
                      type="button"
                      onClick={() => setSqTooltipOpen(false)}
                      className="text-[11px] text-[var(--cw-muted-fg)] cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}

              {grExpanded && (
                <div className="mt-3 tabular-nums">
                  <div className="flex items-center gap-2 mb-[10px]">
                    <label
                      htmlFor="cw-green-reader-select"
                      className="text-[12px] font-medium text-[var(--cw-muted-fg)]"
                    >
                      Green Reader:
                    </label>
                    <select
                      id="cw-green-reader-select"
                      value={grIndex}
                      onChange={(e) => {
                        const idx = parseInt(e.target.value, 10);
                        setGrIndex(idx);
                        setStorageItem("cw_green_reader_idx", String(idx));
                      }}
                      className="flex-1 bg-[var(--cw-bg)] text-[var(--cw-fg)] border border-[var(--cw-border)] rounded-[6px] py-1 px-2 text-[13px] cursor-pointer outline-none"
                    >
                      {GREEN_READER_PRESETS.map((preset, idx) => (
                        <option key={preset.label} value={idx}>
                          {preset.label} — lat {preset.lat} / fwd {preset.fwd}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex text-[10px] font-bold tracking-[1px] text-[var(--cw-muted-fg)] mb-1">
                    <span className="flex-1">SQ</span>
                    <span className="flex-[1.4] text-right">LATERAL</span>
                    <span className="flex-[1.4] text-right">FWD/BACK</span>
                  </div>

                  {Array.from({ length: 10 }, (_, i) => i + 1).map((sq) => (
                    <div
                      key={sq}
                      className="flex py-[3px] border-t border-[var(--cw-border)] text-[13px]"
                    >
                      <span className="flex-1 font-semibold text-[var(--cw-fg)]">
                        {sq}
                      </span>
                      <span className="flex-[1.4] font-bold text-right text-[var(--cw-primary)]">
                        {(sq * grLat).toFixed(2)} yd
                      </span>
                      <span className="flex-[1.4] font-bold text-right text-[var(--cw-primary)]">
                        {(sq * grFwd).toFixed(2)} yd
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Mobile Shot Breakdown Strip */}
          {result && (
            <div
              ref={breakdownRef}
              className="lg:hidden flex items-center justify-around rounded-[10px] border border-[var(--cw-primary)]/30 bg-[var(--cw-secondary)] py-2 px-3 overflow-hidden tabular-nums"
            >
              <BreakdownStat label="WIND" value={result.windAdjustment} />
              <BreakdownStat label="ELEV" value={result.elevationAdjustment} />
              <BreakdownStat
                label="CLUB"
                textOverride={result.club.shortName}
              />
              {result.surfaceAdjustment !== 0 && (
                <BreakdownStat label="SURF" value={result.surfaceAdjustment} />
              )}
              {result.lieAngleAdjustment !== 0 && (
                <BreakdownStat label="LIE" value={result.lieAngleAdjustment} />
              )}
            </div>
          )}

          {/* RIGHT WORKSPACE COLUMN: Overpower + Shot Conditions & Side-Hill Lie */}
          <div className="contents lg:flex lg:flex-col lg:col-span-7 lg:gap-3">

        {/* Overpower Card */}
        <section className="rounded-[14px] border border-[var(--cw-border)] bg-[var(--cw-card)] p-[10px] lg:p-4">
          <div className="flex items-center">
            <div className="w-[84px] lg:w-[96px] flex items-center gap-1.5 shrink-0">
              <Dumbbell className="w-[14px] h-[14px] text-[var(--cw-muted-fg)] shrink-0" />
              <span className="text-[10px] lg:text-[11px] font-semibold tracking-[0.5px] text-[var(--cw-muted-fg)] truncate">
                Overpower
              </span>
            </div>

            <div className="flex-1 flex gap-[5px] lg:gap-2 ml-[6px]">
              {[0, 1.5, 3].map((val) => {
                const selected = overpowerOffset === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setOverpowerOffset(val)}
                    className={`flex-1 py-[5px] lg:py-2 rounded-[6px] border text-[10px] lg:text-[12px] font-semibold cursor-pointer transition-colors ${
                      selected
                        ? "bg-[var(--cw-control-tint)] border-[var(--cw-primary)] text-[var(--cw-control-fg)]"
                        : "bg-[var(--cw-muted)] border-[var(--cw-border)] text-[var(--cw-muted-fg)] hover:text-[var(--cw-fg)]"
                    }`}
                  >
                    {val === 0 ? "Off" : `-${val} yd`}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOverpowerInfoOpen((prev) => !prev)}
              aria-label="Overpower information"
              className="pl-2 text-[var(--cw-muted-fg)] cursor-pointer"
            >
              <Info className="w-[18px] h-[18px]" />
            </button>
          </div>

          {overpowerInfoOpen && (
            <button
              type="button"
              onClick={() => setOverpowerInfoOpen(false)}
              className="w-full text-left mt-[10px] p-[10px] rounded-[8px] bg-[var(--cw-bg)] border border-[var(--cw-border)] text-[12px] leading-[18px] text-[var(--cw-fg)] cursor-pointer"
            >
              <strong className="font-bold">Overpower:</strong> If you generally
              hit your shots a bit long, pick -1.5 or -3 yd. It trims that much
              off the aim distance so you stop flying past the target. -1.5 is
              good for wedges 50-62; -3.0 for all other clubs.
              <br />
              <br />
              <strong className="font-bold text-[var(--cw-primary)]">
                PRO TIP:
              </strong>{" "}
              On very firm greens, -3.0 works great.
              <br />
              <br />
              <span className="text-[var(--cw-muted-fg)]">Tap to dismiss.</span>
            </button>
          )}
        </section>

        {/* Shot Conditions Card */}
        <section className="rounded-[14px] border border-[var(--cw-border)] bg-[var(--cw-card)] p-[10px] lg:p-4">
          <div className="text-[10px] font-bold tracking-[2.5px] mb-[14px] text-[var(--cw-primary)]">
            SHOT CONDITIONS
          </div>

          {/* Shot Shape */}
          <div className="flex items-center gap-[10px] mb-[6px]">
            <div className="w-[46px] lg:w-[74px] flex flex-col lg:flex-row items-center lg:justify-start gap-[3px] lg:gap-1.5 shrink-0">
              <Activity className="w-[14px] h-[14px] text-[var(--cw-muted-fg)] shrink-0" />
              <span className="text-[10px] lg:text-[11px] font-semibold tracking-[0.5px] text-[var(--cw-muted-fg)] text-center lg:text-left leading-tight">
                Shot shape
              </span>
            </div>

            <div className="flex-1 flex gap-[6px]">
              {(["draw", "straight", "fade"] as const).map((shape) => {
                const selected = shotShape === shape;
                return (
                  <button
                    key={shape}
                    type="button"
                    onClick={() => {
                      if (shape !== shotShape && shape !== "straight") {
                        setShapeStrength(25);
                      }
                      setShotShape(shape);
                      setStorageItem("cw_shot_shape", shape);
                    }}
                    className={`flex-1 py-[6px] lg:py-2 rounded-[6px] border text-[11px] lg:text-[12px] font-semibold cursor-pointer transition-colors ${
                      selected
                        ? "bg-[var(--cw-control-tint)] border-[var(--cw-primary)] text-[var(--cw-control-fg)]"
                        : "bg-[var(--cw-muted)] border-[var(--cw-border)] text-[var(--cw-muted-fg)] hover:text-[var(--cw-fg)]"
                    }`}
                  >
                    {shape === "draw"
                      ? "Draw"
                      : shape === "straight"
                        ? "Straight"
                        : "Fade"}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curve Amount Slider */}
          {shotShape !== "straight" && (
            <div className="flex items-center gap-[10px] mb-2">
              <div className="w-[46px] lg:w-[74px] flex flex-col lg:flex-row items-center lg:justify-start gap-[3px] lg:gap-1.5 shrink-0">
                <SlidersHorizontal className="w-[14px] h-[14px] text-[var(--cw-muted-fg)] shrink-0" />
                <span className="text-[10px] lg:text-[11px] font-semibold tracking-[0.5px] text-[var(--cw-muted-fg)] text-center lg:text-left leading-tight">
                  Curve amt
                </span>
              </div>

              <div className="flex-1 pt-[2px]">
                <div className="flex items-baseline justify-between px-[6px]">
                  <span className="text-[10px] text-[var(--cw-muted-fg)]">
                    Straight
                  </span>
                  <span className="text-[14px] font-bold text-[var(--cw-primary)] tabular-nums">
                    {shapeStrength}%
                  </span>
                  <span className="text-[10px] text-[var(--cw-muted-fg)]">
                    Full curve
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={shapeStrength}
                  onChange={(e) => setShapeStrength(Number(e.target.value))}
                  aria-label="Curve amount"
                  className="w-full accent-[var(--cw-primary)] cursor-pointer h-6"
                />
              </div>
            </div>
          )}

          {/* Approach / Partial & Surface Rows (side-by-side on desktop) */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-3 mb-[14px]">
            <div className="flex gap-2 mb-[6px] lg:mb-0">
              <button
                type="button"
                className="flex-1 py-[9px] rounded-[8px] border border-[var(--cw-primary)] bg-[var(--cw-control-fill)] text-[var(--cw-primary-fg)] text-[12px] font-semibold tracking-[0.5px] cursor-default"
              >
                Approach
              </button>
              <button
                type="button"
                onClick={() => setIsPartial((prev) => !prev)}
                className={`flex-1 py-[9px] rounded-[8px] border text-[12px] font-semibold tracking-[0.5px] cursor-pointer ${
                  isPartial
                    ? "bg-[#f9731633] border-[#f97316]"
                    : "bg-[var(--cw-muted)] border-[var(--cw-border)] text-[var(--cw-muted-fg)] hover:text-[var(--cw-fg)]"
                }`}
                style={
                  isPartial
                    ? { color: colors.controlLabelOverride ?? "#f97316" }
                    : undefined
                }
              >
                Partial
              </button>
            </div>

            <div className="flex gap-2">
              {(["fairway", "rough", "sand"] as const).map((surf) => {
                const selected = surface === surf;
                return (
                  <button
                    key={surf}
                    type="button"
                    onClick={() => {
                      setSurface(surf);
                      setLiePctStr(
                        surf === "sand"
                          ? ""
                          : String(getDefaultLiePercentage(surf))
                      );
                    }}
                    className={`flex-1 py-[9px] rounded-[8px] border text-[12px] font-semibold tracking-[0.5px] cursor-pointer transition-colors ${
                      selected
                        ? "bg-[var(--cw-control-fill)] border-[var(--cw-primary)] text-[var(--cw-primary-fg)]"
                        : "bg-[var(--cw-muted)] border-[var(--cw-border)] text-[var(--cw-muted-fg)] hover:text-[var(--cw-fg)]"
                    }`}
                  >
                    {surf.charAt(0).toUpperCase() + surf.slice(1)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Numeric Inputs Grid on Desktop (Wind + Target side-by-side) */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-4 mb-[10px] tabular-nums">
            {/* Wind Speed Row */}
            <div className="flex items-center gap-[10px] mb-[10px] lg:mb-0">
              <div className="w-[46px] lg:w-[60px] flex flex-col items-center gap-[3px] shrink-0">
                <Wind className="w-[14px] h-[14px] text-[var(--cw-muted-fg)]" />
                <span className="text-[10px] font-semibold tracking-[0.5px] text-[var(--cw-muted-fg)]">
                  Wind
                </span>
              </div>

              <div className="flex-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleWindSpeedChange(windSpeed - 1)}
                  aria-label="Decrease wind speed"
                  className="w-[38px] h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-muted)] hover:border-[var(--cw-primary)]/60 flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <div className="flex-1 h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] focus-within:border-[var(--cw-primary)] flex items-center justify-center gap-1 px-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    aria-label="Wind speed"
                    maxLength={2}
                    value={String(windSpeed)}
                    onChange={(e) => {
                      const clean = e.target.value.replace(/[^0-9]/g, "");
                      if (clean === "") {
                        handleWindSpeedChange(0);
                      } else {
                        const n = parseInt(clean, 10);
                        if (!Number.isNaN(n)) {
                          handleWindSpeedChange(Math.min(30, n));
                        }
                      }
                    }}
                    onFocus={(e) => e.target.select()}
                    className="w-[36px] text-center text-[22px] font-bold bg-transparent text-[var(--cw-fg)] outline-none"
                  />
                  <span className="text-[12px] font-medium text-[var(--cw-muted-fg)] self-end mb-[7px]">
                    mph
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleWindSpeedChange(windSpeed + 1)}
                  aria-label="Increase wind speed"
                  className="w-[38px] h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-muted)] hover:border-[var(--cw-primary)]/60 flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Target Distance Row */}
            <div className="flex items-center gap-[10px]">
              <div className="w-[46px] lg:w-[60px] flex flex-col items-center gap-[3px] shrink-0">
                <Target className="w-[14px] h-[14px] text-[var(--cw-muted-fg)]" />
                <div className="flex items-center gap-[2px]">
                  <span className="text-[10px] font-semibold tracking-[0.5px] text-[var(--cw-muted-fg)]">
                    Target
                  </span>
                  <button
                    type="button"
                    onClick={() => setTargetInfoOpen((prev) => !prev)}
                    aria-label="Target landing distance information"
                    className="text-[var(--cw-muted-fg)] cursor-pointer"
                  >
                    <Info className="w-[12px] h-[12px]" />
                  </button>
                </div>
              </div>

              <div className="flex-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleTargetStep(-1)}
                  aria-label="Decrease target distance"
                  className="w-[38px] h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-muted)] hover:border-[var(--cw-primary)]/60 flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <div className="flex-1 h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] focus-within:border-[var(--cw-primary)] flex items-center justify-center gap-1 px-2">
                  <input
                    type="text"
                    inputMode="decimal"
                    aria-label="Target distance"
                    placeholder="0"
                    maxLength={5}
                    value={targetStr}
                    onChange={(e) => {
                      const clean = e.target.value
                        .replace(",", ".")
                        .replace(/[^0-9.]/g, "");
                      const [whole = "", ...rest] = clean.split(".");
                      const hasDot = clean.includes(".");
                      const frac = rest.join("").slice(0, 1);
                      const formatted = hasDot
                        ? `${whole || "0"}.${frac}`
                        : whole;
                      const parsed = parseFloat(formatted);
                      if (formatted === "") {
                        setTargetStr("");
                      } else if (!Number.isNaN(parsed)) {
                        setTargetStr(parsed > 600 ? "600" : formatted);
                      }
                    }}
                    onFocus={(e) => e.target.select()}
                    className="w-[54px] text-center text-[22px] font-bold bg-transparent text-[var(--cw-fg)] placeholder:text-[var(--cw-muted-fg)] outline-none"
                  />
                  <span className="text-[12px] font-medium text-[var(--cw-muted-fg)] self-end mb-[7px]">
                    yd
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleTargetStep(1)}
                  aria-label="Increase target distance"
                  className="w-[38px] h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-muted)] hover:border-[var(--cw-primary)]/60 flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {targetInfoOpen && (
            <div className="-mt-1 mb-[10px] ml-[56px] p-[10px] rounded-[8px] border border-[var(--cw-border)] bg-[var(--cw-muted)] text-[12px] leading-[17px] text-[var(--cw-muted-fg)]">
              Enter the distance in yards to where you want the ball to land.
              You can type a decimal target distance for exact square spacing.
              With No Green Reader, each forward/back square is 1.5 yd, so 3
              squares equals 4.5 yd.
            </div>
          )}

          {/* Elevation Ft + Uphill/Downhill Row */}
          <div className="flex items-center gap-[10px] mb-[10px] tabular-nums">
            <div className="w-[46px] lg:w-[74px] flex flex-col lg:flex-row items-center lg:justify-start gap-[3px] lg:gap-1.5 shrink-0">
              <Mountain className="w-[14px] h-[14px] text-[var(--cw-muted-fg)] shrink-0" />
              <span className="text-[10px] lg:text-[11px] font-semibold tracking-[0.5px] text-[var(--cw-muted-fg)]">
                Elev
              </span>
            </div>

            <div className="flex-1 flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleElevStep(-1)}
                aria-label="Decrease elevation"
                className="w-[38px] h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-muted)] hover:border-[var(--cw-primary)]/60 flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>

              <div className="flex-1 h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] focus-within:border-[var(--cw-primary)] flex items-center justify-center gap-1 px-2">
                <input
                  type="text"
                  inputMode="numeric"
                  aria-label="Elevation"
                  placeholder="0"
                  maxLength={3}
                  value={elevStr}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/[^0-9]/g, "");
                    setElevStr(clean);
                  }}
                  onFocus={(e) => e.target.select()}
                  className="w-[40px] text-center text-[22px] font-bold bg-transparent text-[var(--cw-fg)] placeholder:text-[var(--cw-muted-fg)] outline-none"
                />
                <span className="text-[12px] font-medium text-[var(--cw-muted-fg)] self-end mb-[7px]">
                  ft
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleElevStep(1)}
                aria-label="Increase elevation"
                className="w-[38px] h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-muted)] hover:border-[var(--cw-primary)]/60 flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-[6px] shrink-0">
              <button
                type="button"
                onClick={() =>
                  setElevDir((prev) => (prev === "uphill" ? null : "uphill"))
                }
                aria-label="Uphill"
                aria-pressed={elevDir === "uphill"}
                className="w-[38px] lg:w-auto lg:px-3 h-[46px] rounded-[10px] border flex items-center justify-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor:
                    elevDir === "uphill" ? `${colors.blue}33` : colors.muted,
                  borderColor:
                    elevDir === "uphill" ? colors.blue : colors.border,
                  color:
                    elevDir === "uphill" ? colors.blue : colors.mutedForeground,
                }}
              >
                <ArrowUpSquare className="w-5 h-5" />
                <span className="hidden lg:inline text-[11px] font-semibold">
                  Up
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setElevDir((prev) =>
                    prev === "downhill" ? null : "downhill"
                  )
                }
                aria-label="Downhill"
                aria-pressed={elevDir === "downhill"}
                className="w-[38px] lg:w-auto lg:px-3 h-[46px] rounded-[10px] border flex items-center justify-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor:
                    elevDir === "downhill" ? `${colors.red}33` : colors.muted,
                  borderColor:
                    elevDir === "downhill" ? colors.red : colors.border,
                  color:
                    elevDir === "downhill"
                      ? colors.red
                      : colors.mutedForeground,
                }}
              >
                <ArrowDownSquare className="w-5 h-5" />
                <span className="hidden lg:inline text-[11px] font-semibold">
                  Down
                </span>
              </button>
            </div>
          </div>

          {/* Elevation Style (Standard / Aggressive) */}
          <div className="flex items-center gap-[10px] mb-[10px]">
            <div className="w-[46px] lg:w-[74px] flex flex-col lg:flex-row items-center lg:justify-start gap-[3px] lg:gap-1.5 shrink-0">
              <Mountain className="w-[14px] h-[14px] text-[var(--cw-muted-fg)] shrink-0" />
              <span className="text-[10px] lg:text-[11px] font-semibold tracking-[0.5px] text-[var(--cw-muted-fg)]">
                Elevation
              </span>
            </div>

            <div className="flex-1 flex gap-[6px]">
              {(["standard", "aggressive"] as const).map((style) => {
                const selected = elevStyle === style;
                const accent = style === "aggressive" ? colors.primary : colors.blue;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setElevStyle(style)}
                    className="flex-1 py-[6px] lg:py-2 rounded-[6px] border text-[11px] lg:text-[12px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: selected ? `${accent}22` : colors.muted,
                      borderColor: selected ? accent : colors.border,
                      color:
                        colors.controlLabelOverride ??
                        (selected ? accent : colors.mutedForeground),
                    }}
                  >
                    {style === "standard" ? "Standard" : "Aggressive"}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setElevInfoOpen((prev) => !prev)}
              aria-label="Elevation mode information"
              className="pl-1 text-[var(--cw-muted-fg)] cursor-pointer"
            >
              <Info className="w-[18px] h-[18px]" />
            </button>
          </div>

          {elevInfoOpen && (
            <button
              type="button"
              onClick={() => setElevInfoOpen(false)}
              className="w-full text-left mx-0 mb-2 p-[10px] rounded-[8px] bg-[var(--cw-card)] border border-[var(--cw-border)] text-[12px] leading-[18px] text-[var(--cw-fg)] cursor-pointer"
            >
              <strong className="font-bold">Standard:</strong> Use for normal
              shots — 1 yd per 3 ft, uphill or downhill.
              <br />
              <strong className="font-bold">Aggressive:</strong> Use if you tend
              to overpower your shots or on big downhill elevation — applies a
              steeper curve that accounts for more carry.
              <br />
              <br />
              <span className="text-[var(--cw-muted-fg)]">Tap to dismiss.</span>
            </button>
          )}

          {/* Auto Wind / Wind Mode Row */}
          <div className="flex items-center gap-[10px] mb-[10px]">
            <div className="w-[46px] lg:w-[74px] flex flex-col lg:flex-row items-center lg:justify-start gap-[3px] lg:gap-1.5 shrink-0">
              <Wind className="w-[14px] h-[14px] text-[var(--cw-muted-fg)] shrink-0" />
              <span className="text-[10px] lg:text-[11px] font-semibold tracking-[0.5px] text-[var(--cw-muted-fg)] text-center lg:text-left leading-tight">
                {manualWindChoice ? "Wind mode" : "Auto wind"}
              </span>
            </div>

            <div className="flex-1 flex gap-[6px]">
              {windModeOptions().map(({ value, label, range }) => {
                const selected = windChoice === value;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-label={`${label} wind, ${range} mph`}
                    aria-pressed={selected}
                    onClick={() => setManualWindChoice(value)}
                    className={`flex-1 py-[6px] lg:py-2 rounded-[6px] border text-[11px] lg:text-[12px] font-semibold cursor-pointer ${
                      selected
                        ? "bg-[var(--cw-control-tint)] border-[var(--cw-primary)] text-[var(--cw-control-fg)]"
                        : "bg-[var(--cw-muted)] border-[var(--cw-border)] text-[var(--cw-muted-fg)] hover:text-[var(--cw-fg)]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setWindModeInfoOpen((prev) => !prev)}
              aria-label="Wind mode information"
              aria-expanded={windModeInfoOpen}
              className="pl-1 text-[var(--cw-muted-fg)] cursor-pointer"
            >
              <Info className="w-[18px] h-[18px]" />
            </button>
          </div>

          {windModeInfoOpen && (
            <button
              type="button"
              onClick={() => setWindModeInfoOpen(false)}
              className="w-full text-left mb-2 p-[10px] rounded-[8px] bg-[var(--cw-card)] border border-[var(--cw-border)] text-[12px] leading-[18px] text-[var(--cw-fg)] cursor-pointer"
            >
              Wind mode automatically follows the wind speed you enter: Low 0–5
              mph, Medium 6–10 mph, High 11–17 mph, Very High 18+ mph. Tap a
              mode to override it for the current speed. Your choice stays
              selected until you change the wind speed, which resumes automatic
              selection. Reset also restores automatic selection and returns
              speed to 0 (Low). Low and Medium use the same existing Low/Med
              calculation.
              <br />
              <br />
              <span className="text-[var(--cw-muted-fg)]">Tap to dismiss.</span>
            </button>
          )}

          {/* Conditional Lie Percentage Row (Rough / Sand) */}
          {surface !== "fairway" && (
            <div className="flex items-center gap-[10px] mb-[10px] tabular-nums">
              <div className="w-[46px] lg:w-[74px] flex flex-col lg:flex-row items-center lg:justify-start gap-[3px] lg:gap-1.5 shrink-0">
                <Leaf className="w-[14px] h-[14px] text-[var(--cw-muted-fg)] shrink-0" />
                <span className="text-[10px] lg:text-[11px] font-semibold tracking-[0.5px] text-[var(--cw-muted-fg)]">
                  Lie
                </span>
              </div>

              <div className="flex-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleLieStep(-1)}
                  aria-label="Decrease lie percentage"
                  className="w-[38px] h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-muted)] flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <div className="flex-1 h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] focus-within:border-[var(--cw-primary)] flex items-center justify-center gap-1 px-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    aria-label="Lie percentage"
                    placeholder={String(getDefaultLiePercentage(surface))}
                    maxLength={3}
                    value={liePctStr}
                    onChange={(e) => {
                      const clean = e.target.value.replace(/[^0-9]/g, "");
                      if (clean === "") {
                        setLiePctStr("");
                      } else {
                        const n = parseInt(clean, 10);
                        if (!Number.isNaN(n)) {
                          setLiePctStr(String(Math.min(100, n)));
                        }
                      }
                    }}
                    onFocus={(e) => e.target.select()}
                    className="w-[40px] text-center text-[22px] font-bold bg-transparent text-[var(--cw-fg)] placeholder:text-[var(--cw-muted-fg)] outline-none"
                  />
                  <span className="text-[12px] font-medium text-[var(--cw-muted-fg)] self-end mb-[7px]">
                    %
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleLieStep(1)}
                  aria-label="Increase lie percentage"
                  className="w-[38px] h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-muted)] flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Side-Hill Lie Section */}
          <div ref={sideHillRef} className="mt-[10px]">
            <div className="text-[9px] font-bold tracking-[2px] mb-2 text-[var(--cw-muted-fg)]">
              SIDE-HILL LIE
            </div>

            <div className="flex gap-2 mb-[6px]">
              {LIE_ROW_1.map(({ tier, label, color }) => {
                const selected = lieTier === tier;
                const activeColor = color ?? colors.primary;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => {
                      setLieTier(tier);
                      setLieSteepness(100);
                      if (tier !== "none") scrollSideHillVisible();
                    }}
                    className="flex-1 py-[9px] rounded-[8px] border flex items-center justify-center gap-[6px] cursor-pointer"
                    style={{
                      backgroundColor: selected
                        ? `${activeColor}33`
                        : colors.muted,
                      borderColor: selected
                        ? activeColor
                        : color
                          ? `${color}bb`
                          : colors.border,
                    }}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                      style={{ backgroundColor: color ?? "#e2e8f0" }}
                    />
                    <span className="text-[12px] font-bold tracking-[0.5px] text-[var(--cw-fg)]">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 mb-[6px]">
              {LIE_ROW_2.map(({ tier, label, color }) => {
                const selected = lieTier === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => {
                      setLieTier(tier);
                      setLieSteepness(100);
                      scrollSideHillVisible();
                    }}
                    className="flex-1 py-[9px] px-1 rounded-[8px] border flex items-center justify-center gap-[5px] cursor-pointer min-w-0"
                    style={{
                      backgroundColor: selected ? `${color}33` : colors.muted,
                      borderColor: selected ? color : `${color}bb`,
                    }}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-[11px] font-bold tracking-[0.3px] text-[var(--cw-fg)] truncate">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>

            {lieTier !== "none" && (
              <>
                <div className="flex gap-2 mt-[6px]">
                  {(["above", "below"] as const).map((dir) => {
                    const selected = lieDirection === dir;
                    return (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => setLieDirection(dir)}
                        className={`flex-1 py-[9px] rounded-[8px] border text-[12px] font-bold tracking-[0.5px] cursor-pointer ${
                          selected
                            ? "bg-[var(--cw-control-tint)] border-[var(--cw-primary)] text-[var(--cw-control-fg)]"
                            : "bg-[var(--cw-muted)] border-[var(--cw-border)] text-[var(--cw-muted-fg)]"
                        }`}
                      >
                        {dir === "above" ? "Above Feet" : "Below Feet"}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-[10px] mt-2">
                  {/* Slope Visualizer Box */}
                  <div
                    className="relative w-[100px] h-[68px] rounded-[10px] border bg-[var(--cw-card)] overflow-hidden flex items-center justify-center shrink-0"
                    style={{ borderColor: `${slopeColor}55` }}
                  >
                    <svg
                      width={100}
                      height={68}
                      viewBox="0 0 100 68"
                      className="block pointer-events-none"
                    >
                      <g transform={`rotate(${slopeTiltDeg} 50 34)`}>
                        <rect
                          x={-20}
                          y={32.5}
                          width={140}
                          height={3}
                          rx={1.5}
                          fill={slopeColor}
                        />
                      </g>
                      <circle
                        cx={50}
                        cy={47.5}
                        r={4.5}
                        fill={colors.foreground}
                      />
                    </svg>
                    <span
                      className="absolute top-[6px] left-2 text-[9px] font-bold tabular-nums"
                      style={{ color: slopeColor }}
                    >
                      {lieDirection === "above" ? "▲" : "▼"} {lieSteepness}%
                    </span>
                  </div>

                  {/* Lie Angle Slider */}
                  <div className="flex-1 flex flex-col gap-1">
                    <div className="flex items-baseline justify-between px-[6px]">
                      <span className="text-[9px] font-bold tracking-[1.5px] text-[var(--cw-muted-fg)]">
                        LIE ANGLE
                      </span>
                      <span
                        className="text-[14px] font-bold tabular-nums"
                        style={{
                          color:
                            lieSteepness === 100
                              ? colors.mutedForeground
                              : slopeColor,
                        }}
                      >
                        {lieSteepness}%
                      </span>
                      <span className="text-[10px] text-[var(--cw-muted-fg)]">
                        Steep
                      </span>
                    </div>

                    <input
                      type="range"
                      min={10}
                      max={slopeMax}
                      step={10}
                      value={lieSteepness}
                      onChange={(e) => setLieSteepness(Number(e.target.value))}
                      aria-label="Lie angle steepness"
                      className="w-full cursor-pointer h-6"
                      style={{ accentColor: slopeColor }}
                    />

                    {lieSteepness !== 100 && (
                      <button
                        type="button"
                        onClick={() => setLieSteepness(100)}
                        className="self-start text-[10px] underline text-[var(--cw-muted-fg)] cursor-pointer ml-[6px]"
                      >
                        reset
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
          </div>
        </div>

      </main>

      {/* Modals */}
      <BagSetupModal
        visible={bagModalOpen}
        onClose={() => setBagModalOpen(false)}
        bagId={bagId}
        archetypeId={archetypeId}
        customYardages={customYardages}
        bagSelection={bagSelection}
        onSave={(nextYardages, nextSelection) => {
          setCustomYardages(nextYardages);
          setBagSelection(nextSelection);
        }}
      />

      <HelpModal visible={helpOpen} onClose={() => setHelpOpen(false)} />

      <SettingsModal
        visible={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        crosswindMultipliers={crosswindMultipliers}
        onChangeCrosswindMultipliers={(next) => {
          setCrosswindMultipliers(next);
          saveCrosswindMultipliers(next);
        }}
        onResetCrosswindMultipliers={() => {
          const reset = { ...DEFAULT_CROSSWIND_MULTIPLIERS };
          setCrosswindMultipliers(reset);
          saveCrosswindMultipliers(reset);
        }}
      />

      <ShareShotModal shot={shareShot} onClose={() => setShareShot(null)} />
    </div>
  );
}
