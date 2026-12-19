import { useCallback } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../lib/theme";

type ThemeToggleProps = {
  className?: string;
  showLabel?: boolean;
};

/** Theme switch. Reads and writes the shared theme context. */
export function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleClick = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={!isDark}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={[
        "inline-flex items-center gap-2 rounded-sm border border-line bg-bg px-2.5 py-2 text-muted transition-colors hover:border-muted hover:text-hl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
      {showLabel ? (
        <span className="font-pixel text-[10px] uppercase tracking-[0.16em]">
          {isDark ? "Light" : "Dark"}
        </span>
      ) : null}
    </button>
  );
}
