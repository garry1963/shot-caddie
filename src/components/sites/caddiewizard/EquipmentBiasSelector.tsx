"use client";

import React, { useEffect, useRef, useState } from "react";
import type { EquipmentBias } from "@/lib/caddiewizard/types";

interface EquipmentBiasSelectorProps {
  value: EquipmentBias;
  onChange: (next: EquipmentBias) => void;
}

export function EquipmentBiasSelector({
  value,
  onChange,
}: EquipmentBiasSelectorProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const label = value === "fade" ? "Fade" : "Draw";

  return (
    <div ref={wrapRef} className="relative flex-[1.25] flex">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Bias: ${label}. Choose equipment bias`}
        className="flex-1 flex items-center justify-between gap-1 px-[6px] min-h-[36px] rounded-[8px] border border-[var(--cw-primary)] bg-[var(--cw-control-tint)] cursor-pointer"
      >
        <span className="text-[11px] font-bold truncate text-[var(--cw-control-fg)]">
          Bias: {label}
        </span>
        <span className="text-[10px] text-[var(--cw-control-fg)] shrink-0">
          ▼
        </span>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Equipment bias options"
          className="absolute right-0 top-full mt-1 z-40 min-w-[120px] border border-[var(--cw-border)] rounded-[8px] p-1 bg-[var(--cw-card)] shadow-xl"
        >
          {(["fade", "draw"] as const).map((option) => {
            const selected = value === option;
            return (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`w-full min-h-[44px] flex items-center px-[10px] rounded-[4px] text-[11px] font-bold cursor-pointer ${
                  selected
                    ? "bg-[var(--cw-control-tint)] text-[var(--cw-control-fg)]"
                    : "bg-[var(--cw-card)] text-[var(--cw-fg)] hover:bg-[var(--cw-muted)]"
                }`}
              >
                {option === "fade" ? "Fade" : "Draw"}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
