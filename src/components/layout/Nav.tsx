"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cx } from "@/components/ui/cx";
import { focusTarget } from "./helpers";
import { observeNavSections } from "./NavActive";

type NavProps = {
  items: { id: string; href: string; label: string }[];
  labels: { navigation: string; openMenu: string; closeMenu: string };
};

/** One list of links: a row from `md`, a disclosure menu below it. */
export function Nav({ items, labels }: NavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const [active, setActive] = useState<string>();
  const button = useRef<HTMLButtonElement>(null);

  if (openPath !== pathname) {
    setOpenPath(pathname);
    setOpen(false);
    setActive(undefined);
  }

  useEffect(() => {
    if (items.some(({ href, id }) => href === `${pathname}#${id}`)) {
      return observeNavSections(setActive);
    }
  }, [items, pathname]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="ml-auto inline-flex size-9 cursor-pointer items-center justify-center rounded-pill text-muted transition-colors hover:text-text md:hidden"
        aria-expanded={open}
        aria-controls="main-nav"
        aria-label={open ? labels.closeMenu : labels.openMenu}
        onClick={() => setOpen(!open)}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5 fill-none stroke-current stroke-2"
        >
          <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>
      <nav
        id="main-nav"
        aria-label={labels.navigation}
        className={cx(
          "md:ml-auto",
          open
            ? "max-md:absolute max-md:inset-x-0 max-md:top-full max-md:mt-2 max-md:rounded-card max-md:border max-md:border-border max-md:bg-surface max-md:p-2"
            : "max-md:hidden",
        )}
      >
        <ul className="flex flex-col gap-1 md:flex-row">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={active === item.id ? "location" : undefined}
                className="block rounded-pill px-3 py-2 text-sm text-muted transition-colors hover:text-text"
                onClick={() => {
                  setOpen(false);
                  focusTarget(item.id);
                }}
              >
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
