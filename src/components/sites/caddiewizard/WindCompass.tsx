"use client";

import React, { useCallback, useRef } from "react";
import { degreesToCardinal } from "@/lib/caddiewizard/calculator";
import { mixHex } from "@/lib/caddiewizard/theme";
import { useColors } from "./ThemeContext";

interface WindCompassProps {
  value: number;
  onChange: (deg: number) => void;
  windSpeed: number;
  windType: string;
}

const round3 = (n: number) => Math.round(n * 1000) / 1000;

const SIZE = 240;
const HALF = 120;
const NEEDLE_OFFSET_Y = 6.138;

const TICKS = Array.from({ length: 36 }, (_, i) => i * 10)
  .filter((deg) => deg % 90 !== 0)
  .map((deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      deg,
      x1: round3(85 * Math.cos(rad)),
      y1: round3(85 * Math.sin(rad)),
      x2: round3(94 * Math.cos(rad)),
      y2: round3(94 * Math.sin(rad)),
    };
  });

export function WindCompass({
  value,
  onChange,
  windSpeed,
  windType,
}: WindCompassProps) {
  const colors = useColors();
  const dialRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateAngleFromClient = useCallback(
    (clientX: number, clientY: number) => {
      const el = dialRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = clientX - rect.left - HALF;
      const dy = clientY - rect.top - HALF;
      const deg = (Math.atan2(dy, dx) * (180 / Math.PI) + 90 + 360) % 360;
      onChange(Math.round(deg) % 360);
    },
    [onChange]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateAngleFromClient(e.clientX, e.clientY);
    },
    [updateAngleFromClient]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      e.preventDefault();
      updateAngleFromClient(e.clientX, e.clientY);
    },
    [updateAngleFromClient]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture already released
      }
    },
    []
  );

  const fillHeight = 162 * Math.min(Math.max(windSpeed, 0) / 30, 1);
  const fillY = 81 - fillHeight;
  const fillBottom = mixHex(colors.primary, "#000000", 0.4);
  const fillTop = mixHex(colors.primary, "#000000", 0.58);

  const badgeColor =
    windType === "Headwind" || windType === "Partial Headwind"
      ? colors.red
      : windType === "Tailwind" || windType === "Partial Tailwind"
        ? colors.primary
        : colors.yellow;

  return (
    <div className="flex flex-col items-center select-none">
      <div className="text-center text-[22px] font-bold leading-tight mb-2 text-[var(--cw-fg)]">
        {value}°
      </div>

      <div
        ref={dialRef}
        role="slider"
        tabIndex={0}
        aria-label="Wind direction compass"
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={value}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
            e.preventDefault();
            onChange((value + 355) % 360);
          } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
            e.preventDefault();
            onChange((value + 5) % 360);
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-[240px] h-[240px] touch-none cursor-grab active:cursor-grabbing shrink-0"
      >
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`-120 -120 ${SIZE} ${SIZE}`}
          className="block pointer-events-none"
        >
          <defs>
            <clipPath id="cwFillClip">
              <circle cx={0} cy={0} r={81} />
            </clipPath>
            <linearGradient id="cwFillGrad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor={fillBottom} stopOpacity={1} />
              <stop offset="1" stopColor={fillTop} stopOpacity={1} />
            </linearGradient>
          </defs>

          {/* Outer inner card disc */}
          <circle cx={0} cy={0} r={82} fill={colors.card} />

          {/* Liquid wind speed fill */}
          {fillHeight > 0 && (
            <rect
              x={-81}
              y={fillY}
              width={162}
              height={fillHeight}
              fill="url(#cwFillGrad)"
              clipPath="url(#cwFillClip)"
            />
          )}

          {/* Ring stroke */}
          <circle
            cx={0}
            cy={0}
            r={81.5}
            fill="none"
            stroke={colors.primary}
            strokeWidth={4.5}
          />

          {/* 32 radial ticks (every 10 deg excluding 0/90/180/270) */}
          {TICKS.map((t) => (
            <line
              key={t.deg}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={colors.border}
              strokeWidth={1}
            />
          ))}

          {/* Rotated Wind Arrow */}
          <g transform={`rotate(${value})`}>
            <g transform={`translate(0 ${NEEDLE_OFFSET_Y})`}>
              <path
                d="M 0,-80 L 48,50 L 0,35 L -48,50 Z"
                fill={`${colors.primary}28`}
                stroke={colors.primary}
                strokeWidth={2.5}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <line
                x1={0}
                y1={-80}
                x2={0}
                y2={35}
                stroke={colors.primary}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Center pivot */}
          <circle
            cx={0}
            cy={0}
            r={5}
            fill={colors.background}
            stroke={colors.primary}
            strokeWidth={2}
          />
        </svg>
      </div>

      {/* Info Row: SPEED | Wind Type Badge | FROM */}
      <div className="flex items-center justify-between w-[240px] mt-[14px]">
        <div className="flex-1 flex flex-col items-center">
          <span className="text-[9px] font-bold tracking-[1.5px] mb-[2px] text-[var(--cw-muted-fg)]">
            SPEED
          </span>
          <span className="text-[17px] font-bold text-[var(--cw-fg)]">
            {windSpeed}
            <span className="text-[11px] font-normal text-[var(--cw-muted-fg)]">
              {" "}
              mph
            </span>
          </span>
        </div>

        <div
          className="flex-[2] flex items-center justify-center py-[6px] px-[10px] rounded-[20px] border mx-2"
          style={{
            backgroundColor: `${badgeColor}22`,
            borderColor: `${badgeColor}66`,
          }}
        >
          <span
            className="text-[12px] font-semibold tracking-[0.3px] text-center whitespace-nowrap"
            style={{ color: colors.controlLabelOverride ?? badgeColor }}
          >
            {windType}
          </span>
        </div>

        <div className="flex-1 flex flex-col items-center">
          <span className="text-[9px] font-bold tracking-[1.5px] mb-[2px] text-[var(--cw-muted-fg)]">
            FROM
          </span>
          <span className="text-[17px] font-bold text-[var(--cw-fg)]">
            {degreesToCardinal(value)}
          </span>
        </div>
      </div>
    </div>
  );
}
