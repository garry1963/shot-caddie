"use client";

import React, { useMemo, useState } from "react";
import { formatSharedShot } from "@/lib/caddiewizard/calculator";
import type { SharedShotRecord } from "@/lib/caddiewizard/types";

interface ShareShotModalProps {
  shot: SharedShotRecord | null;
  onClose: () => void;
}

export function ShareShotModal({ shot, onClose }: ShareShotModalProps) {
  if (!shot) return null;
  return <ShareShotInner key={shot.timestamp} shot={shot} onClose={onClose} />;
}

function ShareShotInner({
  shot,
  onClose,
}: {
  shot: SharedShotRecord;
  onClose: () => void;
}) {
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");
  const [sharing, setSharing] = useState(false);

  const formatted = useMemo(() => formatSharedShot(shot, note), [shot, note]);

  const handleCopy = async () => {
    setStatus("");
    try {
      let copied = false;
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(formatted);
          copied = true;
        } catch {
          // fallback below
        }
      }
      if (!copied && typeof document !== "undefined") {
        const ta = document.createElement("textarea");
        ta.value = formatted;
        ta.className = "fixed opacity-0 pointer-events-none";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        if (!ok) throw new Error("Copy unavailable");
      }
      setStatus("Copied. Paste it into this chat so it can be logged.");
    } catch {
      setStatus(
        "Automatic copy is unavailable. Select and copy the shot text below."
      );
    }
  };

  const handleShare = async () => {
    setSharing(true);
    setStatus("");
    try {
      if (typeof navigator === "undefined" || !navigator.share) {
        setStatus(
          "Sharing is unavailable in this browser. Use Copy shot data or select the text below."
        );
        return;
      }
      await navigator.share({
        title: "Caddie Wizard shot",
        text: formatted,
      });
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        setStatus(
          "Sharing could not be opened. Copy or select the shot text below instead."
        );
      }
    } finally {
      setSharing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Share shot"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] max-h-[90%] bg-[var(--cw-card)] border border-[var(--cw-border)] rounded-[14px] p-4 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-[19px] font-bold text-[var(--cw-fg)]">
          Share shot
        </h2>

        <div className="flex-1 overflow-y-auto mt-2">
          <p className="text-[var(--cw-fg)] text-[14px] mb-3">
            A snapshot of your calculation. Nothing is sent automatically. Copy
            or share it into this chat for logging.
          </p>

          <label
            htmlFor="cw-landing-note"
            className="block text-[13px] text-[var(--cw-muted-fg)] mb-[6px]"
          >
            Optional: how did the shot land?
          </label>

          <textarea
            id="cw-landing-note"
            aria-label="Shot landing note"
            placeholder="For example: landed on target, or 3 yards long"
            value={note}
            maxLength={1000}
            onChange={(e) => {
              setNote(e.target.value);
              setStatus("");
            }}
            className="w-full border border-[var(--cw-border)] rounded-[8px] p-[10px] min-h-[66px] text-[14px] bg-transparent text-[var(--cw-fg)] placeholder:text-[var(--cw-muted-fg)] outline-none focus:border-[var(--cw-primary)]"
          />

          {status && (
            <p
              aria-live="polite"
              className="text-[13px] text-[var(--cw-fg)] my-2"
            >
              {status}
            </p>
          )}

          <textarea
            readOnly
            aria-label="Shot data to copy"
            value={formatted}
            onFocus={(e) => e.target.select()}
            className="w-full mt-2 bg-[var(--cw-bg)] text-[var(--cw-fg)] p-[10px] rounded-[8px] text-[11px] font-mono min-h-[180px] border border-[var(--cw-border)] outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-3 rounded-[8px] bg-[var(--cw-control-fill)] text-[var(--cw-primary-fg)] font-bold text-[14px] cursor-pointer"
          >
            Copy shot data
          </button>
          <button
            type="button"
            disabled={sharing}
            onClick={handleShare}
            className="min-h-[44px] px-3 rounded-[8px] border border-[var(--cw-primary)] text-[var(--cw-control-fg)] font-semibold text-[14px] cursor-pointer disabled:opacity-50"
          >
            {sharing ? "Opening…" : "Share"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-3 rounded-[8px] text-[var(--cw-fg)] font-semibold text-[14px] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
