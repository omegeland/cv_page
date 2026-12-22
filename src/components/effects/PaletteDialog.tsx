"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { usePointerFine } from "@/lib/motion/usePointerFine";
import { groupResults, nextIndex, searchActions } from "@/lib/palette/search";
import type { PaletteAction, PaletteLabels } from "@/lib/palette/types";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The page still switches when storage is blocked.
  }
}

export function PaletteDialog({
  actions,
  labels,
}: {
  actions: PaletteAction[];
  labels: PaletteLabels;
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const listId = useId();
  const fine = usePointerFine();
  const [query, setQuery] = useState<string | null>(null);
  const open = query !== null;
  const [active, setActive] = useState(0);
  const results = open ? searchActions(actions, query) : [];
  const selected = results[active];

  useEffect(() => {
    const modal = dialog.current!;
    function show() {
      if (modal.open) return;
      // The first focusable child is the input. close() restores the opener.
      modal.showModal();
      setQuery("");
      setActive(0);
      list.current!.scrollTop = 0;
    }
    function shortcut(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k" &&
        !event.isComposing
      ) {
        event.preventDefault();
        show();
      }
    }
    function backdrop(event: MouseEvent) {
      if (event.target === modal) modal.close();
    }
    window.addEventListener("keydown", shortcut);
    window.addEventListener("palette:open", show);
    modal.addEventListener("click", backdrop);
    return () => {
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("palette:open", show);
      modal.removeEventListener("click", backdrop);
    };
  }, []);

  function activate(action: PaletteAction) {
    if (action.kind === "theme") toggleTheme();
    else if (action.external) window.open(action.href, "_blank", "noopener");
    else router.push(action.href);
    dialog.current?.close();
  }

  function navigate(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter" && selected) {
      event.preventDefault();
      activate(selected);
      return;
    }
    const next = nextIndex(event.key, active, results.length);
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    if (next === 0) list.current!.scrollTop = 0;
    else
      document
        .getElementById(`${listId}-${next}`)
        ?.scrollIntoView({ block: "nearest" });
  }

  return (
    <dialog
      ref={dialog}
      className="palette"
      aria-label={labels.title}
      onClose={(event) => {
        // A queued close event can arrive after the next showModal().
        if (!event.currentTarget.open) setQuery(null);
      }}
    >
      <div className="palette-panel">
        <div className="palette-search">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5 shrink-0 fill-none stroke-current stroke-2 text-accent"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            role="combobox"
            aria-label={labels.placeholder}
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={selected ? `${listId}-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            placeholder={labels.placeholder}
            value={query ?? ""}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
              list.current!.scrollTop = 0;
            }}
            onKeyDown={navigate}
          />
          <button
            type="button"
            aria-keyshortcuts="Escape"
            onClick={() => dialog.current?.close()}
          >
            <kbd>Esc</kbd>
            <span className="sr-only">{labels.close}</span>
          </button>
        </div>
        <div ref={list} id={listId} role="listbox" aria-label={labels.title}>
          {groupResults(results).map(({ name, start, items }) => (
            <div key={start} role="group" aria-label={name}>
              <div aria-hidden="true" className="palette-heading font-mono">
                {name}
              </div>
              {items.map((action, offset) => {
                const index = start + offset;
                return (
                  <button
                    key={action.id}
                    type="button"
                    tabIndex={-1}
                    id={`${listId}-${index}`}
                    role="option"
                    aria-selected={index === active}
                    onMouseMove={fine ? () => setActive(index) : undefined}
                    onClick={() => activate(action)}
                  >
                    <span aria-hidden="true" className="palette-icon">
                      {action.kind === "theme"
                        ? "◐"
                        : action.external
                          ? "↗"
                          : action.href.includes("#")
                            ? "#"
                            : "→"}
                    </span>
                    <span>{action.label}</span>
                    {index === active && <kbd aria-hidden="true">Enter</kbd>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <p
          role="status"
          aria-live="polite"
          className={results.length ? "sr-only" : "palette-empty"}
        >
          {open && (results.length || labels.empty)}
        </p>
      </div>
    </dialog>
  );
}
