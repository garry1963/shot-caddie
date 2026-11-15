"use client";

import React from "react";
import { AlertCircle, Flag, X } from "lucide-react";

interface HelpModalProps {
  visible: boolean;
  onClose: () => void;
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="bg-[var(--cw-control-tint)] border-l-[3px] border-l-[var(--cw-primary)] px-3 py-[7px] rounded-[6px] mb-[10px] mt-[18px]">
      <h3 className="text-[12px] font-bold tracking-[1.2px] uppercase text-[var(--cw-primary)]">
        {title}
      </h3>
    </div>
  );
}

function StepRow({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <div className="flex gap-3 mb-3">
      <div className="w-[28px] h-[28px] rounded-full bg-[var(--cw-control-tint)] flex items-center justify-center shrink-0 mt-[1px]">
        <span className="text-[13px] font-bold text-[var(--cw-primary)]">
          {number}
        </span>
      </div>
      <div className="flex-1">
        <div className="text-[14px] font-semibold text-[var(--cw-fg)] mb-[2px]">
          {title}
        </div>
        <p className="text-[13px] leading-[19px] text-[var(--cw-muted-fg)]">
          {body}
        </p>
      </div>
    </div>
  );
}

function FeatureChip({ label }: { label: string }) {
  return (
    <span className="border border-[var(--cw-primary)]/35 bg-[var(--cw-control-tint)] rounded-[6px] px-2 py-[3px] mr-[6px] mb-[6px] text-[12px] font-semibold text-[var(--cw-primary)] inline-block">
      {label}
    </span>
  );
}

const RESULT_ROWS = [
  {
    label: "AIM DISTANCE",
    desc: "The adjusted yardage to select — already accounts for wind, elevation, and surface.",
  },
  {
    label: "SQ FWD / BACK",
    desc: "How many squares to move your aim marker forward or back from your entered target landing distance. Uses your selected Green Reader setting. No Green Reader is currently set to 1.5 yd/sq for testing.",
  },
  {
    label: "AIM LEFT / RIGHT",
    desc: "Yards to aim off the flag to counter crosswind. Red = aim right, Blue = aim left.",
  },
  {
    label: "WIND",
    desc: "Yardage added or removed by the wind component along your shot line.",
  },
  {
    label: "ELEV",
    desc: "Yardage change from elevation — roughly 1 yd per 3 ft of elevation change.",
  },
  {
    label: "SURF",
    desc: "Extra yardage required due to rough or sand lie percentage.",
  },
  {
    label: "CLUB",
    desc: "Recommended club from your bag for the adjusted distance.",
  },
];

const TIPS = [
  "Always match the in-game wind speed and direction exactly — small changes have a big impact.",
  "Hitting a partial power shot? Tap the orange Partial button — it reduces wind-driven lateral aim using your selected calculation model and wind mode.",
  "Downhill shots with crosswind get extra lateral bonus — trust the numbers.",
  "Tap Reset to clear all fields and start fresh for the next hole.",
];

export function HelpModal({ visible, onClose }: HelpModalProps) {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-label="How It Works"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[480px] lg:max-w-[600px] h-full lg:h-[90vh] lg:my-auto lg:rounded-[16px] lg:border lg:border-[var(--cw-border)] lg:overflow-hidden flex flex-col bg-[var(--cw-bg)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-end justify-between px-5 pt-6 pb-[14px] border-b border-[var(--cw-border)] bg-[var(--cw-bg)]">
          <div>
            <h2 className="text-[20px] font-bold text-[var(--cw-fg)]">
              How It Works
            </h2>
            <p className="text-[13px] text-[var(--cw-muted-fg)] mt-[2px]">
              Shot Caddie guide
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close help"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--cw-border)] bg-[var(--cw-card)] text-[var(--cw-fg)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pt-2 pb-10">
          <div className="flex items-start gap-3 border border-[var(--cw-primary)]/30 bg-[var(--cw-card)] rounded-[12px] p-[14px] mt-[14px]">
            <Flag className="w-[22px] h-[22px] text-[var(--cw-primary)] shrink-0 mt-[1px]" />
            <p className="flex-1 text-[14px] leading-[20px] text-[var(--cw-muted-fg)]">
              Shot Caddie calculates your adjusted aim distance and lateral
              offset for{" "}
              <span className="text-[var(--cw-fg)]">
                drives, approach shots, and rough/sand lies
              </span>{" "}
              in <span className="text-[var(--cw-fg)]">PGA 2K25</span> —
              accounting for wind, elevation, surface, and lie.
              <br />
              <br />
              <span className="text-[var(--cw-fg)]">Not applicable</span> to
              pitch shots, flop shots, spinners, splash shots, or super flops —
              those shot types operate independently.
            </p>
          </div>

          <div className="flex items-start gap-3 border-2 border-[var(--cw-primary)] bg-[var(--cw-control-tint)] rounded-[12px] p-[14px] mt-4">
            <AlertCircle className="w-[22px] h-[22px] text-[var(--cw-primary)] shrink-0 mt-[1px]" />
            <div className="flex-1">
              <div className="text-[13px] font-bold tracking-[1.2px] text-white mb-[5px]">
                DO THIS FIRST
              </div>
              <p className="text-[14px] leading-[20px] text-[var(--cw-fg)]">
                The first time you use Shot Caddie, set{" "}
                <strong className="text-white font-bold">
                  SET YOUR GREEN READER
                </strong>{" "}
                to either{" "}
                <strong className="text-white font-bold">
                  No Green Reader
                </strong>{" "}
                or the exact{" "}
                <strong className="text-white font-bold">
                  Green Reader + boost
                </strong>{" "}
                you have equipped in-game. It saves and stays set — you only
                need to change it if you swap your in-game setup. This drives
                the square sizing, so getting it wrong throws off every aim
                count.
              </p>
            </div>
          </div>

          <SectionHeading title="Using the Calculator" />

          <StepRow
            number="1"
            title="Set the Wind"
            body="Drag the arrow on the Wind Compass to match the in-game wind direction. Use the – / + buttons to set the wind speed in mph."
          />
          <StepRow
            number="2"
            title="Enter Your Target Distance"
            body="Enter the distance in yards to where you want the ball to land. The calculator updates automatically as you type."
          />
          <StepRow
            number="3"
            title="Set Elevation (if any)"
            body="Enter the elevation change in feet and tap Uphill or Downhill. Leave blank on flat ground."
          />
          <StepRow
            number="4"
            title="Set Surface & Lie"
            body="Choose Fairway, Rough, or Sand. For rough and sand, enter the lie percentage shown in-game — this adjusts the effective carry needed."
          />
          <StepRow
            number="5"
            title="Read the Results"
            body="AIM DISTANCE is the yardage you should select in-game. AIM LEFT/RIGHT tells you how many yards to aim off-center to compensate for crosswind drift."
          />

          <SectionHeading title="Results Explained" />

          <div className="border border-[var(--cw-border)] bg-[var(--cw-card)] rounded-[12px] overflow-hidden mb-1">
            {RESULT_ROWS.map((row, idx) => (
              <div
                key={row.label}
                className={`px-[14px] py-[11px] ${
                  idx < RESULT_ROWS.length - 1
                    ? "border-b border-[var(--cw-border)]"
                    : ""
                }`}
              >
                <div className="text-[12px] font-bold tracking-[0.8px] text-[var(--cw-primary)] mb-[2px]">
                  {row.label}
                </div>
                <p className="text-[13px] leading-[18px] text-[var(--cw-muted-fg)]">
                  {row.desc}
                </p>
              </div>
            ))}
          </div>

          <SectionHeading title="Setting Up Your Bag" />
          <p className="text-[14px] leading-[20px] text-[var(--cw-muted-fg)] mb-3">
            Tap the <span className="text-[var(--cw-fg)]">Manage Bag</span>{" "}
            button in the top bar to open Bag Setup. Here you can:
          </p>
          <div className="flex flex-wrap mb-2">
            <FeatureChip label="Toggle clubs in/out of bag" />
            <FeatureChip label="Enter your personal yardages" />
            <FeatureChip label="Auto-club selection" />
          </div>
          <p className="text-[14px] leading-[20px] text-[var(--cw-muted-fg)] mb-3">
            The calculator automatically recommends the club from your bag
            closest to the adjusted distance. Your yardages and bag selection
            are saved between sessions.
          </p>

          <SectionHeading title="Tips" />
          {TIPS.map((tip, idx) => (
            <div key={idx} className="flex items-start gap-[10px] mb-[10px]">
              <span className="w-[6px] h-[6px] rounded-full bg-[var(--cw-primary)] mt-[7px] shrink-0" />
              <p className="flex-1 text-[13px] leading-[19px] text-[var(--cw-muted-fg)]">
                {tip}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
