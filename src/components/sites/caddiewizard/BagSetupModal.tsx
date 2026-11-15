"use client";

import React, { useState } from "react";
import { Check, X } from "lucide-react";
import { CLUBS, CLUB_CATEGORIES } from "@/lib/caddiewizard/calculator";
import { saveBagData } from "@/lib/caddiewizard/storage";

interface BagSetupModalProps {
  visible: boolean;
  onClose: () => void;
  bagId: number;
  archetypeId: number;
  customYardages: Record<string, number>;
  bagSelection: Record<string, boolean>;
  onSave: (
    yardages: Record<string, number>,
    selection: Record<string, boolean>
  ) => void;
}

export function BagSetupModal(props: BagSetupModalProps) {
  if (!props.visible) return null;
  return (
    <BagSetupModalInner
      key={`${props.archetypeId}-${props.bagId}`}
      {...props}
    />
  );
}

function BagSetupModalInner({
  onClose,
  bagId,
  archetypeId,
  customYardages,
  bagSelection,
  onSave,
}: BagSetupModalProps) {
  const [yardages, setYardages] = useState<Record<string, number>>(() => ({
    ...customYardages,
  }));
  const [selection, setSelection] = useState<Record<string, boolean>>(() => ({
    ...bagSelection,
  }));
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const isSelected = (id: string) => selection[id] !== false;

  const toggleClub = (id: string) => {
    const next = { ...selection, [id]: !isSelected(id) };
    setSelection(next);
    saveBagData(bagId, next, yardages, archetypeId);
  };

  const clearClubDraft = (id: string) => {
    setDrafts((prev) => ({ ...prev, [id]: "" }));
  };

  const clearAll = () => {
    const nextDrafts: Record<string, string> = {};
    CLUBS.forEach((c) => {
      nextDrafts[c.id] = "";
    });
    setDrafts(nextDrafts);
    setYardages({});
  };

  const handleYardageChange = (id: string, raw: string) => {
    const clean = raw.replace(/[^0-9]/g, "");
    if (drafts[id] !== undefined) {
      setDrafts((prev) => ({ ...prev, [id]: clean }));
    } else {
      const n = parseInt(clean, 10);
      if (!Number.isNaN(n) && n > 0) {
        setYardages((prev) => ({ ...prev, [id]: n }));
      } else if (clean === "") {
        setDrafts((prev) => ({ ...prev, [id]: "" }));
      }
    }
  };

  const handleYardageBlur = (id: string) => {
    const raw = drafts[id];
    if (raw === undefined) return;
    const n = parseInt(raw, 10);
    const nextYardages = { ...yardages };
    if (!Number.isNaN(n) && n > 0) {
      nextYardages[id] = n;
    } else {
      delete nextYardages[id];
    }
    setYardages(nextYardages);
    setDrafts((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
    saveBagData(bagId, selection, nextYardages, archetypeId);
  };

  const handleSaveAndClose = () => {
    const finalYardages = { ...yardages };
    for (const [id, raw] of Object.entries(drafts)) {
      const n = parseInt(raw, 10);
      if (!Number.isNaN(n) && n > 0) {
        finalYardages[id] = n;
      } else {
        delete finalYardages[id];
      }
    }
    saveBagData(bagId, selection, finalYardages, archetypeId);
    onSave(finalYardages, selection);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center bg-black/70"
      role="dialog"
      aria-modal="true"
      aria-label={`Bag ${bagId} setup`}
      onClick={handleSaveAndClose}
    >
      <div
        className="w-full max-w-[480px] lg:max-w-[580px] h-full lg:h-[90vh] lg:my-auto lg:rounded-[16px] lg:border lg:border-[var(--cw-border)] lg:overflow-hidden flex flex-col bg-[var(--cw-bg)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 pt-6 pb-[14px] border-b border-[var(--cw-border)]">
          <button
            type="button"
            onClick={handleSaveAndClose}
            aria-label="Close bag setup"
            className="p-1 text-[var(--cw-muted-fg)] cursor-pointer"
          >
            <X className="w-[22px] h-[22px]" />
          </button>

          <h2 className="text-[17px] font-semibold tracking-[0.3px] text-[var(--cw-fg)]">
            BAG {bagId}
          </h2>

          <button
            type="button"
            onClick={handleSaveAndClose}
            className="px-4 py-[7px] rounded-[20px] bg-[var(--cw-control-fill)] text-[var(--cw-primary-fg)] text-[14px] font-semibold cursor-pointer"
          >
            Save
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 pb-10">
          <div className="flex items-center justify-between gap-[10px] mb-5">
            <p className="text-[13px] leading-[19px] text-[var(--cw-muted-fg)] flex-1">
              Toggle clubs in your bag and set custom max yardages.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="border border-[var(--cw-border)] rounded-[8px] px-3 py-[6px] text-[12px] font-medium text-[var(--cw-muted-fg)] hover:text-[var(--cw-fg)] shrink-0 cursor-pointer"
            >
              Clear All
            </button>
          </div>

          {CLUB_CATEGORIES.map((category) => {
            const clubsInCategory = CLUBS.filter(
              (c) => c.category === category.id
            );
            return (
              <div key={category.id} className="mb-5">
                <div className="text-[11px] font-bold tracking-[2px] uppercase text-[var(--cw-primary)] mb-2">
                  {category.label}
                </div>

                {clubsInCategory.map((club) => {
                  const active = isSelected(club.id);
                  const displayVal =
                    drafts[club.id] !== undefined
                      ? drafts[club.id]
                      : yardages[club.id]?.toString() ??
                        club.defaultYardage.toString();

                  return (
                    <div
                      key={club.id}
                      className={`flex items-center justify-between p-3 rounded-[10px] border mb-[6px] ${
                        active
                          ? "bg-[var(--cw-card)] border-[var(--cw-border)] opacity-100"
                          : "bg-[var(--cw-muted)] border-transparent opacity-50"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleClub(club.id)}
                        className="flex items-center flex-1 gap-[10px] text-left cursor-pointer"
                      >
                        <span
                          className={`w-[22px] h-[22px] rounded-[6px] border-[1.5px] flex items-center justify-center shrink-0 ${
                            active
                              ? "border-[var(--cw-primary)] bg-[var(--cw-control-fill)]"
                              : "border-[var(--cw-muted-fg)] bg-transparent"
                          }`}
                        >
                          {active && (
                            <Check className="w-3 h-3 text-[var(--cw-primary-fg)] stroke-[3]" />
                          )}
                        </span>
                        <div>
                          <div className="text-[14px] font-medium text-[var(--cw-fg)]">
                            {club.name}
                          </div>
                          <div className="text-[11px] text-[var(--cw-muted-fg)] mt-[1px]">
                            Default: {club.defaultYardage} yd
                          </div>
                        </div>
                      </button>

                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={3}
                          disabled={!active}
                          value={displayVal}
                          onChange={(e) =>
                            handleYardageChange(club.id, e.target.value)
                          }
                          onBlur={() => handleYardageBlur(club.id)}
                          aria-label={`${club.name} yardage`}
                          className="w-[54px] h-[36px] rounded-[8px] border border-[var(--cw-border)] bg-[var(--cw-muted)] text-[var(--cw-fg)] text-center text-[15px] font-semibold outline-none focus:border-[var(--cw-primary)]"
                        />
                        <span className="text-[12px] text-[var(--cw-muted-fg)]">
                          yd
                        </span>
                        {active && (
                          <button
                            type="button"
                            onClick={() => clearClubDraft(club.id)}
                            aria-label={`Clear custom yardage for ${club.name}`}
                            className="p-1 text-[var(--cw-muted-fg)] hover:text-[var(--cw-fg)] cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
