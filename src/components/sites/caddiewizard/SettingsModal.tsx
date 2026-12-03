"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
  Contrast,
  Minus,
  Palette,
  Plus,
  RotateCcw,
  Wind,
  X,
} from "lucide-react";
import { DEFAULT_CROSSWIND_MULTIPLIERS } from "@/lib/caddiewizard/calculator";
import {
  contrastRatio,
  hexToHsv,
  hsvToHex,
  isValidHex,
  normalizeHex,
  SWATCHES,
  THEME_PRESETS,
  themesEqual,
  USER_THEME_SLOT_COUNT,
} from "@/lib/caddiewizard/theme";
import {
  areCrosswindMultipliersDefault,
  loadUserThemeSlots,
  sanitizeCrosswindMultiplier,
  saveUserThemeSlot,
} from "@/lib/caddiewizard/storage";
import type {
  ButtonTextStyle,
  CrosswindMultipliers,
  ThemeChoice,
  UserThemeSlot,
} from "@/lib/caddiewizard/types";
import { useColors, useTheme } from "./ThemeContext";

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
  crosswindMultipliers: CrosswindMultipliers;
  onChangeCrosswindMultipliers: (next: CrosswindMultipliers) => void;
  onResetCrosswindMultipliers: () => void;
}

const COLOR_SLOTS: { key: keyof ThemeChoice; label: string }[] = [
  { key: "background", label: "Background" },
  { key: "text", label: "Text" },
  { key: "accent", label: "Accent" },
];

export function SettingsModal({
  visible,
  onClose,
  crosswindMultipliers,
  onChangeCrosswindMultipliers,
  onResetCrosswindMultipliers,
}: SettingsModalProps) {
  const [panel, setPanel] = useState<"menu" | "theme" | "crosswind">("menu");

  if (!visible) return null;

  const handleCloseAll = () => {
    setPanel("menu");
    onClose();
  };

  if (panel === "theme") {
    return (
      <CustomizeThemeModal
        onBack={() => setPanel("menu")}
        onClose={handleCloseAll}
      />
    );
  }

  if (panel === "crosswind") {
    return (
      <CrosswindMultipliersModal
        multipliers={crosswindMultipliers}
        onChange={onChangeCrosswindMultipliers}
        onReset={onResetCrosswindMultipliers}
        onBack={() => setPanel("menu")}
        onClose={handleCloseAll}
      />
    );
  }

  const isDefaultMultipliers = areCrosswindMultipliersDefault(crosswindMultipliers);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3"
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
      onClick={handleCloseAll}
    >
      <div
        className="w-full max-w-[440px] max-h-[92%] rounded-[14px] border border-[var(--cw-border)] bg-[var(--cw-bg)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center p-[14px] border-b border-[var(--cw-border)] gap-[10px]">
          <div className="flex-1">
            <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-primary)]">
              SETTINGS
            </div>
            <h2 className="text-[18px] font-bold text-[var(--cw-fg)]">
              Settings
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseAll}
            aria-label="Close settings"
            className="w-[34px] h-[34px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] flex items-center justify-center text-[var(--cw-fg)] cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>

        <div className="p-[14px] flex flex-col gap-[10px]">
          <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-muted-fg)]">
            WIND CALCULATION
          </div>
          <button
            type="button"
            onClick={() => setPanel("crosswind")}
            aria-label="Crosswind Multipliers"
            className="flex items-center justify-start gap-2.5 min-h-[54px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] hover:bg-[var(--cw-muted)] transition-colors px-3 py-2 cursor-pointer text-left"
          >
            <Wind className="w-[18px] h-[18px] text-[var(--cw-primary)] shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-semibold text-[var(--cw-fg)]">
                Crosswind Multipliers
              </div>
              <div className="text-[11px] font-medium text-[var(--cw-muted-fg)]">
                {isDefaultMultipliers
                  ? "Default (1.00×) · Yardage ranges & 45° diagonal"
                  : "Custom values active · Yardage ranges & 45° diagonal"}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[var(--cw-muted-fg)] shrink-0" />
          </button>

          <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-muted-fg)] mt-1">
            APPEARANCE
          </div>
          <button
            type="button"
            onClick={() => setPanel("theme")}
            aria-label="Customize Theme"
            className="flex items-center justify-start gap-2.5 h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] hover:bg-[var(--cw-muted)] transition-colors px-3 cursor-pointer text-left"
          >
            <Palette className="w-[18px] h-[18px] text-[var(--cw-primary)] shrink-0" />
            <span className="text-[14px] font-semibold text-[var(--cw-fg)] flex-1">
              Customize Theme
            </span>
            <ChevronRight className="w-4 h-4 text-[var(--cw-muted-fg)] shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}

const MULTIPLIER_FIELDS: {
  key: keyof CrosswindMultipliers;
  section: "range" | "angle";
  label: string;
  description: string;
}[] = [
  {
    key: "under100",
    section: "range",
    label: "< 100 yrds",
    description: "Short shots & wedges under 100 yards",
  },
  {
    key: "range100to175",
    section: "range",
    label: "100 – 175 yrds",
    description: "Wedges to mid-irons (100 to 175 yards)",
  },
  {
    key: "range175to225",
    section: "range",
    label: "175 – 225 yrds",
    description: "Long irons, hybrids & fairway woods",
  },
  {
    key: "over225",
    section: "range",
    label: "> 225 yrds",
    description: "Driver & woods over 225 yards",
  },
  {
    key: "diagonal45",
    section: "angle",
    label: "Diagonal 45° Angle Wind",
    description: "Applies at 45°, 135°, 225°, and 315° wind angles",
  },
];

function MultiplierRow({
  label,
  description,
  value,
  onChange,
}: {
  label: string;
  description: string;
  value: number;
  onChange: (next: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const formattedValue = value.toFixed(2);
  const displayValue = draft !== null ? draft : formattedValue;
  const pctDelta = Math.round((value - 1) * 100);
  const isDefault = Math.abs(value - 1) < 0.001;

  const commitStep = (delta: number) => {
    setDraft(null);
    onChange(sanitizeCrosswindMultiplier(value + delta));
  };

  return (
    <div className="border border-[var(--cw-border)] bg-[var(--cw-card)] rounded-[12px] p-3 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[14px] font-bold text-[var(--cw-fg)]">
            {label}
          </div>
          <div className="text-[11px] text-[var(--cw-muted-fg)]">
            {description}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-[6px] tabular-nums ${
              isDefault
                ? "bg-[var(--cw-muted)] text-[var(--cw-muted-fg)]"
                : "bg-[var(--cw-control-tint)] text-[var(--cw-control-fg)]"
            }`}
          >
            {isDefault
              ? "Default"
              : `${pctDelta > 0 ? "+" : ""}${pctDelta}%`}
          </span>
          {!isDefault && (
            <button
              type="button"
              onClick={() => {
                setDraft(null);
                onChange(1);
              }}
              className="text-[11px] underline text-[var(--cw-muted-fg)] hover:text-[var(--cw-fg)] cursor-pointer"
            >
              reset
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 tabular-nums">
        <button
          type="button"
          onClick={() => commitStep(-0.05)}
          aria-label={`Decrease ${label} multiplier`}
          className="w-[38px] h-[38px] rounded-[8px] border border-[var(--cw-border)] bg-[var(--cw-muted)] hover:border-[var(--cw-primary)]/60 flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0"
        >
          <Minus className="w-4 h-4" />
        </button>

        <div className="flex-1 h-[38px] rounded-[8px] border border-[var(--cw-border)] bg-[var(--cw-bg)] focus-within:border-[var(--cw-primary)] flex items-center justify-center gap-1 px-2">
          <input
            type="text"
            inputMode="decimal"
            aria-label={`${label} multiplier`}
            value={displayValue}
            maxLength={5}
            onChange={(e) => {
              const clean = e.target.value
                .replace(",", ".")
                .replace(/[^0-9.]/g, "");
              const parts = clean.split(".");
              const normalized =
                parts.length > 1
                  ? `${parts[0]}.${parts.slice(1).join("").slice(0, 2)}`
                  : clean;
              setDraft(normalized);
              const parsed = parseFloat(normalized);
              if (
                normalized !== "" &&
                !normalized.endsWith(".") &&
                Number.isFinite(parsed)
              ) {
                onChange(sanitizeCrosswindMultiplier(parsed));
              }
            }}
            onBlur={() => {
              if (draft !== null) {
                const parsed = parseFloat(draft);
                if (Number.isFinite(parsed)) {
                  onChange(sanitizeCrosswindMultiplier(parsed));
                }
                setDraft(null);
              }
            }}
            onFocus={(e) => e.target.select()}
            className="w-[62px] text-center text-[16px] font-bold bg-transparent text-[var(--cw-fg)] outline-none"
          />
          <span className="text-[12px] font-semibold text-[var(--cw-muted-fg)]">
            ×
          </span>
        </div>

        <button
          type="button"
          onClick={() => commitStep(0.05)}
          aria-label={`Increase ${label} multiplier`}
          className="w-[38px] h-[38px] rounded-[8px] border border-[var(--cw-border)] bg-[var(--cw-muted)] hover:border-[var(--cw-primary)]/60 flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <input
        type="range"
        min={0.25}
        max={2.0}
        step={0.05}
        value={Math.min(2.0, Math.max(0.25, value))}
        onChange={(e) => {
          setDraft(null);
          onChange(sanitizeCrosswindMultiplier(Number(e.target.value)));
        }}
        aria-label={`${label} multiplier slider`}
        className="w-full accent-[var(--cw-primary)] cursor-pointer h-5"
      />
    </div>
  );
}

function CrosswindMultipliersModal({
  multipliers,
  onChange,
  onReset,
  onBack,
  onClose,
}: {
  multipliers: CrosswindMultipliers;
  onChange: (next: CrosswindMultipliers) => void;
  onReset: () => void;
  onBack: () => void;
  onClose: () => void;
}) {
  const rangeFields = MULTIPLIER_FIELDS.filter((f) => f.section === "range");
  const angleFields = MULTIPLIER_FIELDS.filter((f) => f.section === "angle");
  const isDefault = areCrosswindMultipliersDefault(multipliers);

  const updateField = (key: keyof CrosswindMultipliers, val: number) => {
    onChange({
      ...DEFAULT_CROSSWIND_MULTIPLIERS,
      ...multipliers,
      [key]: val,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3"
      role="dialog"
      aria-modal="true"
      aria-label="Crosswind Multipliers"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] max-h-[92%] rounded-[14px] border border-[var(--cw-border)] bg-[var(--cw-bg)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center p-[14px] border-b border-[var(--cw-border)] gap-[10px]">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to settings"
            className="w-[34px] h-[34px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-[18px] h-[18px]" />
          </button>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-primary)]">
              WIND CALCULATION
            </div>
            <h2 className="text-[18px] font-bold text-[var(--cw-fg)] truncate">
              Crosswind Multipliers
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close crosswind multipliers"
            className="w-[34px] h-[34px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-[14px] flex flex-col gap-[10px]">
          <p className="text-[12px] leading-[18px] text-[var(--cw-muted-fg)]">
            Customize crosswind lateral multipliers by target yardage range and
            for 45° diagonal winds.{" "}
            <strong className="text-[var(--cw-fg)]">1.00×</strong> keeps the
            built-in default wind model. Saved on this device.
          </p>

          <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-muted-fg)] mt-1">
            BY YARDAGE RANGE
          </div>

          {rangeFields.map((field) => (
            <MultiplierRow
              key={field.key}
              label={field.label}
              description={field.description}
              value={multipliers[field.key]}
              onChange={(val) => updateField(field.key, val)}
            />
          ))}

          <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-muted-fg)] mt-1">
            DIAGONAL WIND ANGLE
          </div>

          {angleFields.map((field) => (
            <MultiplierRow
              key={field.key}
              label={field.label}
              description={field.description}
              value={multipliers[field.key]}
              onChange={(val) => updateField(field.key, val)}
            />
          ))}

          <button
            type="button"
            disabled={isDefault}
            onClick={onReset}
            className="flex items-center justify-center gap-2 h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] hover:bg-[var(--cw-muted)] px-3 text-[14px] font-semibold text-[var(--cw-fg)] cursor-pointer disabled:opacity-50 disabled:cursor-default mt-1"
          >
            <RotateCcw className="w-4 h-4 text-[var(--cw-primary)]" />
            <span>Restore Default Multipliers</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function UserThemePresets({
  profile,
  choice,
  onSelectTheme,
}: {
  profile: number;
  choice: ThemeChoice;
  onSelectTheme: (t: ThemeChoice) => void;
}) {
  const [slots, setSlots] = useState<(UserThemeSlot | null)[]>(() =>
    loadUserThemeSlots(profile)
  );
  const [selectedSlot, setSelectedSlot] = useState(0);
  const [slotName, setSlotName] = useState(() => slots[0]?.name ?? "");
  const [confirmReplace, setConfirmReplace] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const selectSlot = (idx: number) => {
    setSelectedSlot(idx);
    setSlotName(slots[idx]?.name ?? "");
    setConfirmReplace(false);
    setStatusMsg("");
    setErrMsg(null);
  };

  const handleSave = () => {
    if (!slotName.trim()) return;
    if (slots[selectedSlot] && !confirmReplace) {
      setConfirmReplace(true);
      return;
    }
    try {
      const updated = saveUserThemeSlot(profile, selectedSlot, slotName, choice);
      setSlots(updated);
      setSlotName(updated[selectedSlot]?.name ?? "");
      setStatusMsg(
        `Saved "${updated[selectedSlot]?.name ?? slotName.trim()}" in slot ${selectedSlot + 1}.`
      );
      setConfirmReplace(false);
      setErrMsg(null);
    } catch (err) {
      setErrMsg(`Could not save custom theme: ${String(err)}`);
    }
  };

  const handleLoad = () => {
    const slot = slots[selectedSlot];
    if (!slot) return;
    onSelectTheme({ ...slot.theme });
    setStatusMsg(`Loaded "${slot.name}".`);
  };

  return (
    <div className="flex flex-col gap-[10px] mt-[14px]">
      <div className="text-[11px] font-bold tracking-[1px] text-[var(--cw-muted-fg)]">
        MY THEMES — {USER_THEME_SLOT_COUNT} SLOTS
      </div>
      <p className="text-[12px] text-[var(--cw-muted-fg)]">
        Choose a slot, name it, and save your current colors. Stored only on
        this device for profile {profile}.
      </p>

      <div className="grid grid-cols-3 gap-2">
        {slots.map((slot, idx) => {
          const isSelected = selectedSlot === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => selectSlot(idx)}
              aria-label={`Theme slot ${idx + 1}: ${slot?.name ?? "Empty"}`}
              aria-pressed={isSelected}
              className={`min-h-[56px] p-[9px] flex flex-col gap-[6px] rounded-[8px] bg-[var(--cw-card)] text-left cursor-pointer ${
                isSelected
                  ? "border-2 border-[var(--cw-primary)]"
                  : "border border-[var(--cw-border)]"
              }`}
            >
              <div className="flex gap-1 items-center">
                {slot ? (
                  [
                    slot.theme.background,
                    slot.theme.text,
                    slot.theme.accent,
                  ].map((hex, dotIdx) => (
                    <span
                      key={dotIdx}
                      className="w-3 h-3 rounded-full border border-[var(--cw-border)] shrink-0"
                      style={{ backgroundColor: hex }}
                    />
                  ))
                ) : (
                  <span className="text-[12px] text-[var(--cw-muted-fg)]">
                    Empty
                  </span>
                )}
              </div>
              <span className="text-[12px] text-[var(--cw-fg)] truncate w-full">
                {idx + 1}. {slot?.name ?? "Save here"}
              </span>
            </button>
          );
        })}
      </div>

      <input
        type="text"
        aria-label="Custom theme name"
        placeholder={`Name for slot ${selectedSlot + 1}`}
        value={slotName}
        onChange={(e) => {
          setSlotName(e.target.value);
          setConfirmReplace(false);
        }}
        maxLength={40}
        className="border border-[var(--cw-border)] bg-[var(--cw-card)] rounded-[8px] p-[10px] text-[14px] text-[var(--cw-fg)] placeholder:text-[var(--cw-muted-fg)] outline-none focus:border-[var(--cw-primary)]"
      />

      <div className="flex gap-2">
        <button
          type="button"
          disabled={!slotName.trim()}
          onClick={handleSave}
          className="flex-1 border border-[var(--cw-border)] bg-[var(--cw-card)] rounded-[8px] p-3 text-[13px] font-semibold text-[var(--cw-fg)] text-center disabled:opacity-50 cursor-pointer"
        >
          {confirmReplace
            ? "Confirm replace"
            : slots[selectedSlot]
              ? "Replace saved theme"
              : "Save current theme"}
        </button>
        <button
          type="button"
          disabled={!slots[selectedSlot]}
          onClick={handleLoad}
          className="flex-1 border border-[var(--cw-border)] bg-[var(--cw-card)] rounded-[8px] p-3 text-[13px] font-semibold text-[var(--cw-fg)] text-center disabled:opacity-50 cursor-pointer"
        >
          Load theme
        </button>
      </div>

      {confirmReplace && (
        <p className="text-[12px] text-[var(--cw-fg)]">
          This replaces &quot;{slots[selectedSlot]?.name}&quot; in slot{" "}
          {selectedSlot + 1} with your current colors.
        </p>
      )}
      {statusMsg && (
        <p className="text-[12px] text-[var(--cw-fg)]" aria-live="polite">
          {statusMsg}
        </p>
      )}
      {errMsg && (
        <p className="text-[12px] text-[var(--cw-red)]" role="alert">
          {errMsg}
        </p>
      )}
    </div>
  );
}

function ColorSlotEditor({
  slotKey,
  label,
  value,
  onCommit,
}: {
  slotKey: keyof ThemeChoice;
  label: string;
  value: string;
  onCommit: (slot: keyof ThemeChoice, hex: string) => void;
}) {
  const [hexDraft, setHexDraft] = useState(value.toUpperCase());
  const [hexInvalid, setHexInvalid] = useState(false);

  const normalizedUpper = value.toUpperCase();
  const displayHex = hexInvalid ? hexDraft : normalizedUpper;
  const hsv = useMemo(() => hexToHsv(value), [value]);

  const handleHsvChange = (channel: "h" | "s" | "v", num: number) => {
    const nextHsv = { ...hsv, [channel]: num };
    const nextHex = hsvToHex(nextHsv);
    setHexInvalid(false);
    setHexDraft(nextHex.toUpperCase());
    onCommit(slotKey, nextHex);
  };

  const handleHexInput = (raw: string) => {
    setHexDraft(raw.toUpperCase());
    if (isValidHex(raw)) {
      const normalized = normalizeHex(raw);
      if (normalized) {
        setHexInvalid(false);
        onCommit(slotKey, normalized);
      }
    } else {
      setHexInvalid(true);
    }
  };

  const sliders: {
    key: "h" | "s" | "v";
    name: string;
    max: number;
    unit: string;
  }[] = [
    { key: "h", name: "Hue", max: 360, unit: "°" },
    { key: "s", name: "Saturation", max: 100, unit: "%" },
    { key: "v", name: "Brightness", max: 100, unit: "%" },
  ];

  return (
    <div className="border border-[var(--cw-border)] bg-[var(--cw-card)] rounded-[12px] p-[10px] flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span
          className="w-[22px] h-[22px] rounded-[6px] border border-[var(--cw-border)] shrink-0"
          style={{ backgroundColor: value }}
        />
        <span className="flex-1 text-[14px] font-semibold text-[var(--cw-fg)]">
          {label}
        </span>
        <input
          type="color"
          value={value}
          aria-label={`${label} color picker`}
          onChange={(e) => {
            setHexInvalid(false);
            onCommit(slotKey, e.target.value);
          }}
          className="w-10 h-9 border-0 p-0 bg-transparent cursor-pointer"
        />
        <input
          type="text"
          value={displayHex}
          onChange={(e) => handleHexInput(e.target.value)}
          onBlur={() => {
            if (hexInvalid) {
              setHexInvalid(false);
              setHexDraft(normalizedUpper);
            }
          }}
          maxLength={7}
          aria-label={`${label} hex color`}
          className={`w-[92px] h-[38px] border rounded-[8px] px-2 text-[14px] font-semibold bg-[var(--cw-bg)] text-[var(--cw-fg)] outline-none ${
            hexInvalid
              ? "border-[var(--cw-destructive)]"
              : "border-[var(--cw-border)]"
          }`}
        />
      </div>

      {hexInvalid && (
        <div className="text-[11px] font-medium text-[var(--cw-red)]">
          Use a hex color like #1A2B3C
        </div>
      )}

      {sliders.map((s) => (
        <div key={s.key} className="flex flex-col gap-[2px]">
          <div className="flex justify-between text-[11px] font-medium">
            <span className="text-[var(--cw-fg)]">{s.name}</span>
            <span className="text-[var(--cw-muted-fg)]">
              {Math.round(hsv[s.key])}
              {s.unit}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={s.max}
            step={1}
            value={Math.round(hsv[s.key])}
            onChange={(e) => handleHsvChange(s.key, Number(e.target.value))}
            aria-label={`${label} ${s.name.toLowerCase()}`}
            className="w-full accent-[var(--cw-primary)] cursor-pointer h-6"
          />
        </div>
      ))}

      <div className="flex flex-wrap gap-[6px]">
        {SWATCHES.map((swatch) => {
          const active = swatch.toLowerCase() === value.toLowerCase();
          return (
            <button
              key={swatch}
              type="button"
              onClick={() => {
                setHexInvalid(false);
                onCommit(slotKey, swatch);
              }}
              aria-label={`Set ${label.toLowerCase()} to ${swatch}`}
              aria-pressed={active}
              className={`w-[26px] h-[26px] rounded-[7px] cursor-pointer ${
                active
                  ? "border-2 border-[var(--cw-primary)]"
                  : "border border-[var(--cw-border)]"
              }`}
              style={{ backgroundColor: swatch }}
            />
          );
        })}
      </div>
    </div>
  );
}

function CustomizeThemeModal({
  onBack,
  onClose,
}: {
  onBack: () => void;
  onClose: () => void;
}) {
  const colors = useColors();
  const {
    choice,
    setChoice,
    restoreOriginal,
    notes,
    error,
    clearError,
    profile,
    flushTheme,
    buttonTextStyle,
    setButtonTextStyle,
  } = useTheme();

  const handleClose = () => {
    flushTheme();
    onClose();
  };

  const handleBack = () => {
    flushTheme();
    onBack();
  };

  const handleColorCommit = (slot: keyof ThemeChoice, hex: string) => {
    setChoice({ ...choice, [slot]: hex });
  };

  const textContrast = contrastRatio(colors.foreground, colors.background).toFixed(1);
  const accentContrast = contrastRatio(colors.primary, colors.background).toFixed(1);

  const buttonTextOptions: {
    id: ButtonTextStyle;
    title: string;
    desc: string;
  }[] = [
    {
      id: "chosen",
      title: "Use chosen text color",
      desc: "Labels use your text color; fills adjust for readability.",
    },
    {
      id: "original",
      title: "Original behavior",
      desc: "Accent-colored labels and automatic contrast text.",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3"
      role="dialog"
      aria-modal="true"
      aria-label="Customize Theme"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-[440px] max-h-[92%] rounded-[14px] border border-[var(--cw-border)] bg-[var(--cw-bg)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center p-[14px] border-b border-[var(--cw-border)] gap-[10px]">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back to settings"
            className="w-[34px] h-[34px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] flex items-center justify-center text-[var(--cw-fg)] cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-[18px] h-[18px]" />
          </button>
          <div className="flex-1">
            <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-primary)]">
              APPEARANCE
            </div>
            <h2 className="text-[18px] font-bold text-[var(--cw-fg)]">
              Customize Theme
            </h2>
            <p className="text-[11px] font-medium text-[var(--cw-muted-fg)] mt-[2px]">
              Saved on this device for profile {profile}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close theme editor"
            className="w-[34px] h-[34px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] flex items-center justify-center text-[var(--cw-fg)] cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-[14px] flex flex-col gap-[10px]">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 border border-[var(--cw-destructive)] bg-[var(--cw-card)] rounded-[10px] p-[10px]"
            >
              <AlertTriangle className="w-4 h-4 text-[var(--cw-red)] shrink-0 mt-[2px]" />
              <p className="flex-1 text-[12px] font-medium text-[var(--cw-fg)]">
                {error}
              </p>
              <button
                type="button"
                onClick={clearError}
                aria-label="Dismiss error"
                className="text-[var(--cw-muted-fg)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-muted-fg)] mt-1">
            PRESETS
          </div>

          <div className="grid grid-cols-2 gap-2">
            {THEME_PRESETS.map((preset) => {
              const selected = themesEqual(preset.theme, choice);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setChoice(preset.theme)}
                  aria-pressed={selected}
                  className="flex items-center gap-2 px-[10px] h-[40px] rounded-[10px] cursor-pointer text-left"
                  style={{
                    backgroundColor: preset.theme.background,
                    borderColor: selected ? colors.primary : colors.border,
                    borderWidth: selected ? 2 : 1,
                  }}
                >
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: preset.theme.accent }}
                  />
                  <span
                    className="text-[13px] font-semibold truncate"
                    style={{ color: preset.theme.text }}
                  >
                    {preset.name}
                  </span>
                </button>
              );
            })}
          </div>

          <UserThemePresets
            key={profile}
            profile={profile}
            choice={choice}
            onSelectTheme={(t) => setChoice(t)}
          />

          <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-muted-fg)] mt-2">
            COLORS
          </div>

          {COLOR_SLOTS.map((slot) => (
            <ColorSlotEditor
              key={slot.key}
              slotKey={slot.key}
              label={slot.label}
              value={choice[slot.key]}
              onCommit={handleColorCommit}
            />
          ))}

          <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-muted-fg)] mt-2">
            BUTTON TEXT STYLE
          </div>

          <div
            role="radiogroup"
            aria-label="Button text style"
            className="flex flex-col gap-2"
          >
            {buttonTextOptions.map((opt) => {
              const checked = buttonTextStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => setButtonTextStyle(opt.id)}
                  className={`p-3 rounded-[8px] text-left cursor-pointer ${
                    checked
                      ? "border-2 border-[var(--cw-primary)] bg-[var(--cw-control-tint)]"
                      : "border border-[var(--cw-border)] bg-[var(--cw-card)]"
                  }`}
                >
                  <div className="text-[13px] font-bold text-[var(--cw-fg)]">
                    {checked ? "● " : "○ "}
                    {opt.title}
                  </div>
                  <div className="text-[11px] font-medium text-[var(--cw-muted-fg)] mt-1">
                    {opt.desc}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] font-medium text-[var(--cw-muted-fg)]">
            Your colors stay the same. Applies to custom colors and presets;
            Original keeps its classic appearance.
          </p>

          <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-muted-fg)] mt-1">
            LIVE PREVIEW
          </div>

          <div className="border border-[var(--cw-border)] bg-[var(--cw-card)] rounded-[12px] p-3">
            <div className="text-[10px] font-bold tracking-[1.6px] text-[var(--cw-primary)]">
              AIM DIST
            </div>
            <div className="text-[28px] font-bold text-[var(--cw-fg)] mt-[2px]">
              162.4{" "}
              <span className="text-[13px] text-[var(--cw-muted-fg)] font-medium">
                yds
              </span>
            </div>
            <div className="flex gap-2 mt-2">
              <span className="px-[10px] py-[5px] rounded-full bg-[var(--cw-control-fill)] text-[var(--cw-primary-fg)] text-[12px] font-semibold">
                7 Iron
              </span>
              <span className="px-[10px] py-[5px] rounded-full bg-[var(--cw-secondary)] border border-[var(--cw-border)] text-[var(--cw-secondary-fg)] text-[12px] font-semibold">
                Headwind
              </span>
            </div>
            <p className="text-[11px] font-medium text-[var(--cw-muted-fg)] mt-2">
              Text {textContrast}:1 / Accent {accentContrast}:1 (min 4.5:1)
            </p>
          </div>

          {notes.length > 0 && (
            <div
              aria-live="polite"
              className="flex items-start gap-2 border border-[var(--cw-yellow)] bg-[var(--cw-card)] rounded-[10px] p-[10px]"
            >
              <Contrast className="w-4 h-4 text-[var(--cw-yellow)] shrink-0 mt-[2px]" />
              <div className="flex-1 flex flex-col gap-1">
                {notes.map((n) => (
                  <p
                    key={n}
                    className="text-[12px] font-medium leading-[17px] text-[var(--cw-fg)]"
                  >
                    {n}
                  </p>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={restoreOriginal}
            className="flex items-center justify-center gap-2 h-[46px] rounded-[10px] border border-[var(--cw-border)] bg-[var(--cw-card)] px-3 text-[14px] font-semibold text-[var(--cw-fg)] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[var(--cw-primary)]" />
            <span>Restore Original Theme</span>
          </button>
        </div>
      </div>
    </div>
  );
}
