import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { SECTIONS, type SectionId } from "../../lib/sections";
import { ThemeToggle } from "./ThemeToggle";

function scrollToSection(id: SectionId) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
}

/**
 * Right-hand vertical navigation rail on desktop (lg and up). On smaller
 * screens it becomes a compact floating menu button with a small panel.
 * Both share the same SECTIONS list and the active section from scroll-spy.
 */
export function NavRail({ active }: { active: SectionId }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const go = useCallback((id: SectionId) => {
    setOpen(false);
    buttonRef.current?.focus();
    scrollToSection(id);
  }, []);

  useEffect(() => {
    if (!open) return;

    // Move focus into the panel so keyboard users start inside the menu.
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <>
      {/* Desktop rail */}
      <nav
        aria-label="Sections"
        className="fixed right-3 top-1/2 z-40 hidden w-[var(--rail-w)] -translate-y-1/2 flex-col items-end lg:flex xl:right-4"
      >
        {/* <p className="mb-3 font-pixel text-[9px] uppercase tracking-[0.24em] text-muted">
          Index
        </p> */}

        <ul className="flex flex-col items-end gap-0.5">
          {SECTIONS.map((section) => {
            const isActive = active === section.id;

            return (
              <li key={section.id}>
                <button
                  type="button"
                  onClick={() => go(section.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={[
                    "group flex items-center justify-end gap-2 rounded-sm py-1 pl-2 text-right text-[12px] transition-colors",
                    isActive ? "text-hl" : "text-muted hover:text-fg",
                  ].join(" ")}
                >
                  <span>{section.label}</span>
                  <span
                    aria-hidden="true"
                    className={[
                      "h-px transition-all duration-200",
                      isActive
                        ? "w-4 bg-hl"
                        : "w-0 bg-transparent group-hover:w-2 group-hover:bg-muted",
                    ].join(" ")}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-4">
          <ThemeToggle />
        </div>
      </nav>

      {/* Mobile / tablet compact control */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end lg:hidden">
        {open ? (
          <div
            ref={panelRef}
            id="mobile-nav-panel"
            className="mb-3 w-56 rounded-md border border-line bg-bg/95 p-3 shadow-lg backdrop-blur-sm"
          >
            <p className="px-2 pb-2 font-pixel text-[9px] uppercase tracking-[0.28em] text-muted">
              Index
            </p>

            <ul className="flex flex-col">
              {SECTIONS.map((section) => {
                const isActive = active === section.id;

                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => go(section.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={[
                        "flex w-full items-center gap-2.5 rounded-sm px-2 py-2 text-left text-sm transition-colors",
                        isActive ? "text-hl" : "text-muted hover:text-fg",
                      ].join(" ")}
                    >
                      <span
                        aria-hidden="true"
                        className={[
                          "h-3 w-px transition-colors",
                          isActive ? "bg-hl" : "bg-transparent",
                        ].join(" ")}
                      />
                      <span>{section.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-2 flex items-center justify-between border-t border-line px-2 pt-3">
              <span className="font-pixel text-[9px] uppercase tracking-[0.2em] text-muted">
                Theme
              </span>
              <ThemeToggle />
            </div>
          </div>
        ) : null}

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg/90 text-fg backdrop-blur-sm transition-colors hover:border-muted hover:text-hl"
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>
    </>
  );
}
