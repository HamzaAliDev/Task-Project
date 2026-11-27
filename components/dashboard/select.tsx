"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cx } from "./ui";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

export function Select<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
  className,
}: {
  id?: string;
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const openMenu = () => {
    setHighlight(selectedIndex);
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
  };

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openMenu();
        else setHighlight((h) => Math.min(options.length - 1, h + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openMenu();
        else setHighlight((h) => Math.max(0, h - 1));
        break;
      case "Home":
        if (open) {
          e.preventDefault();
          setHighlight(0);
        }
        break;
      case "End":
        if (open) {
          e.preventDefault();
          setHighlight(options.length - 1);
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(highlight);
        else openMenu();
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(false);
        }
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={rootRef} className={cx("relative", className)}>
      <button
        id={id}
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${highlight}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
        className={cx(
          "flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border bg-black px-3 text-sm text-white transition-colors focus-visible:outline-none",
          open
            ? "border-[rgba(124,58,237,0.5)] ring-2 ring-[rgba(124,58,237,0.2)]"
            : "border-white/10 hover:border-white/20 focus-visible:border-[rgba(124,58,237,0.5)] focus-visible:ring-2 focus-visible:ring-[rgba(124,58,237,0.2)]"
        )}
      >
        <span className="truncate">{selected.label}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={cx(
            "flex-shrink-0 text-white/40 transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 top-full z-40 mt-2 min-w-full origin-top rounded-xl border border-white/10 bg-[oklch(0.1_0.005_240)] p-1 shadow-2xl animate-in fade-in-0 zoom-in-95 duration-150 motion-reduce:animate-none"
        >
          {options.map((o, i) => {
            const isSelected = o.value === value;
            return (
              <li
                key={o.value}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={isSelected}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setHighlight(i)}
                onClick={() => choose(i)}
                className={cx(
                  "flex h-9 cursor-pointer items-center justify-between gap-3 whitespace-nowrap rounded-lg px-3 text-sm transition-colors",
                  isSelected
                    ? "bg-[rgba(124,58,237,0.12)] text-white"
                    : i === highlight
                      ? "bg-white/[0.06] text-white"
                      : "text-white/60"
                )}
              >
                {o.label}
                {isSelected && (
                  <Check size={14} aria-hidden="true" className="text-[#a78bfa]" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}