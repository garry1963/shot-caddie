"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronUp, Pencil, UserCircle } from "lucide-react";
import { DEFAULT_ARCHETYPE_NAMES } from "@/lib/caddiewizard/storage";

interface ProfileDropdownProps {
  active: number;
  names: string[];
  onSelect: (profileId: number) => void;
  onRename: (profileId: number, newName: string) => void;
}

const PROFILE_IDS = [1, 2, 3, 4, 5];

export function ProfileDropdown({
  active,
  names,
  onSelect,
  onRename,
}: ProfileDropdownProps) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draftName, setDraftName] = useState("");

  const getName = (id: number) =>
    names[id - 1] || DEFAULT_ARCHETYPE_NAMES[id - 1];

  const closeSheet = () => {
    if (editingId !== null) {
      onRename(editingId, draftName);
    }
    setEditingId(null);
    setDraftName("");
    setOpen(false);
  };

  const startEdit = (id: number) => {
    setOpen(true);
    setDraftName(getName(id));
    setEditingId(id);
  };

  const commitEdit = (id: number) => {
    onRename(id, draftName);
    setEditingId(null);
    setDraftName("");
  };

  const activeName = getName(active);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-label={`Select profile. Current profile: ${activeName}`}
        className="flex-1 min-w-0 min-h-[44px] flex items-center gap-[6px] px-[10px] border rounded-[10px] border-[var(--cw-primary)] bg-[var(--cw-control-tint)] cursor-pointer text-left"
      >
        <UserCircle className="w-[18px] h-[18px] text-[var(--cw-primary)] shrink-0" />
        <span className="flex-1 min-w-0 truncate text-[14px] font-bold text-[var(--cw-control-fg)]">
          {activeName}
        </span>
        {open ? (
          <ChevronUp className="w-[14px] h-[14px] text-[var(--cw-primary)] shrink-0" />
        ) : (
          <ChevronDown className="w-[14px] h-[14px] text-[var(--cw-primary)] shrink-0" />
        )}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={closeSheet}
          role="dialog"
          aria-modal="true"
          aria-label="Profiles"
        >
          <div
            className="w-full max-w-[420px] border rounded-[14px] p-3 flex flex-col gap-2 bg-[var(--cw-card)] border-[var(--cw-border)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[11px] font-extrabold tracking-[1.5px] mb-[2px] ml-[2px] text-[var(--cw-primary)]">
              PROFILES
            </div>
            {PROFILE_IDS.map((id) => {
              const isSelected = id === active;
              const isEditing = editingId === id;
              const label = getName(id);
              return (
                <div
                  key={id}
                  className={`flex items-center border rounded-[10px] min-h-[48px] ${
                    isSelected
                      ? "bg-[var(--cw-control-tint)] border-[var(--cw-primary)]"
                      : "bg-[var(--cw-bg)] border-[var(--cw-border)]"
                  }`}
                >
                  {isEditing ? (
                    <input
                      autoFocus
                      type="text"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          commitEdit(id);
                        } else if (e.key === "Escape") {
                          setEditingId(null);
                          setDraftName("");
                        }
                      }}
                      placeholder={label}
                      maxLength={14}
                      aria-label={`Rename profile ${id}`}
                      className="flex-1 min-h-[48px] px-3 text-[15px] font-bold bg-transparent outline-none text-[var(--cw-control-fg)] placeholder:text-[var(--cw-muted-fg)]"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (!isSelected) onSelect(id);
                        setOpen(false);
                      }}
                      className="flex-1 flex items-center gap-[10px] px-3 min-h-[48px] text-left cursor-pointer"
                    >
                      <span
                        className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "border-[var(--cw-primary)]"
                            : "border-[var(--cw-muted-fg)]"
                        }`}
                      >
                        {isSelected && (
                          <span className="w-[8px] h-[8px] rounded-full bg-[var(--cw-primary)]" />
                        )}
                      </span>
                      <span
                        className={`flex-1 text-[15px] font-bold ${
                          isSelected
                            ? "text-[var(--cw-control-fg)]"
                            : "text-[var(--cw-fg)]"
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => (isEditing ? commitEdit(id) : startEdit(id))}
                    aria-label={
                      isEditing
                        ? `Save name for profile ${id}`
                        : `Rename ${label}`
                    }
                    className="w-12 h-12 flex items-center justify-center shrink-0 cursor-pointer text-[var(--cw-primary)]"
                  >
                    {isEditing ? (
                      <Check className="w-[18px] h-[18px]" />
                    ) : (
                      <Pencil className="w-[16px] h-[16px]" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
