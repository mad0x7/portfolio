import { useEffect, useRef, useState } from "react";
import { profile } from "../../lib/content";
import { SocialLinks } from "./SocialLinks";

/**
 * Hero title: the supplied ASCII Cinema "Two Truths" web component
 * (references/title/ascii-cinema-two-truths.js, copied to public/).
 *
 * The tag from references/title/tag and prompt.txt:
 *   <ascii-cinema look='{"tint":[[0.25,0.25,0.27],[1,1,1]]}' text="madhav">
 *
 * The piece fills its box, so the strip keeps its established height. The
 * canvas is opaque black, so mix-blend-mode (see .hero-cinema in index.css)
 * lets the flow field show through the dark areas.
 */

// No bloom or fill: the piece's soft glow would light up its whole square
// canvas and show as a box over the flow field.
// glyphs: a custom string is supported by the piece (non-preset values are
// turned into the glyph atlas), so the title uses only lowercase hex digits.
const LOOK = JSON.stringify({
  glyphs: "0123456789abcdef",
  tint: [[0.25, 0.25, 0.27], [1, 1, 1]],
  bloom: 0,
  fill: 0,
});

/**
 * The piece loops on its own (16 s): it holds the front word for the first
 * 22% of the loop, then swings the point cloud around and back. With one word
 * the swing only shows a giant, unreadable cloud and the glyphs grow. Hold the
 * clock in the front-word dwell so the name stays clear. The last render sets
 * the phase; setting `stage.t` inside `onFrame` moves the next frame to the
 * start of the hold, which is the same pose, so the reset is invisible.
 */
const HOLD_SECONDS = 3.2;

/**
 * Responsive grid.
 *
 * The piece derives its columns from its own desktop cell width: its default
 * look has `cols: 168`, and `cellPx() = 1440 / 168` CSS px. `stage.setCell(px)`
 * is the piece's own way to set that cell width directly; its ResizeObserver
 * then keeps the canvas buffer at CSS size x min(devicePixelRatio, 2) and
 * rebuilds the grid only when the size or columns really change.
 *
 * The box below keeps the desktop aspect ratio (1120 x 250) at every width, so
 * the wordmark keeps its shape. On narrow screens the native cell width gives
 * too few columns and rows, so the grid holds 84 columns (9-10 rows) and the
 * cell size shrinks with the box. From 720 px of box width up the piece's own
 * cell width is used, so desktop renders exactly as before.
 */
const NATIVE_CELL_PX = 1440 / 168;
const COMPACT_COLS = 84;
const COMPACT_MAX_WIDTH = NATIVE_CELL_PX * COMPACT_COLS; // 720 px

// Time allowed for the WebGL piece to report ready or error before the plain
// text fallback shows.
const LOAD_TIMEOUT_MS = 10000;

type Stage = {
  t: number;
  autoQuality: boolean;
  onFrame: ((time: number) => void) | null;
  supported?: boolean;
  cell: number | null;
  setCell: (cell: number) => void;
};

export function ASCIIName() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let alive = true;
    let ready = false;
    let lastCell = -1;
    let timeout = 0;
    let waitTimeout = 0;
    let observer: ResizeObserver | null = null;
    let piece: (HTMLElement & { stage?: Stage }) | null = null;

    const onFail = () => {
      if (alive) setFailed(true);
    };
    const onReady = () => {
      ready = true;
      window.clearTimeout(timeout);
    };

    const removePiece = () => {
      if (!piece) return;
      piece.removeEventListener("error", onFail);
      piece.removeEventListener("ready", onReady);
      piece.remove();
      piece = null;
    };

    const start = () => {
      if (!alive) return;

      const el = document.createElement("ascii-cinema") as HTMLElement & {
        stage?: Stage;
      };
      piece = el;
      el.className = "hero-cinema block h-full w-full";
      el.setAttribute("look", LOOK);
      el.setAttribute("text", profile.asciiName);
      el.setAttribute("label", `${profile.name} — interactive wordmark`);

      el.addEventListener("error", onFail);
      el.addEventListener("ready", onReady);
      host.appendChild(el);

      const stage = el.stage;

      // No WebGL2 or a failed load: show the text fallback.
      if (!stage || !stage.supported) {
        onFail();
        return;
      }

      el.shadowRoot
        ?.querySelector("canvas")
        ?.addEventListener("webglcontextlost", onFail);

      // The piece lowers its grid resolution when frames are slow, which makes
      // the characters bigger and the name muddy. Keep the grid fixed.
      stage.autoQuality = false;
      stage.onFrame = (t) => {
        if (t >= HOLD_SECONDS) stage.t = t - HOLD_SECONDS;
      };

      const resize = () => {
        const width = host.getBoundingClientRect().width;
        if (width < 16) return;
        const cols =
          width < COMPACT_MAX_WIDTH ? COMPACT_COLS : Math.round(width / NATIVE_CELL_PX);
        const cell = width / cols;
        if (Math.abs(cell - lastCell) < 0.01) return;
        lastCell = cell;
        stage.setCell(cell);
      };

      observer = new ResizeObserver(resize);
      observer.observe(host);
      resize();

      timeout = window.setTimeout(() => {
        if (!ready && alive) setFailed(true);
      }, LOAD_TIMEOUT_MS);
    };

    // The title script is deferred. If it has not run yet, wait for the
    // element to be registered instead of failing immediately. If it is still
    // missing after LOAD_TIMEOUT_MS, show the text fallback.
    if (customElements.get("ascii-cinema")) {
      start();
    } else {
      waitTimeout = window.setTimeout(onFail, LOAD_TIMEOUT_MS);
      customElements
        .whenDefined("ascii-cinema")
        .then(() => {
          window.clearTimeout(waitTimeout);
          start();
        })
        .catch(onFail);
    }

    return () => {
      alive = false;
      window.clearTimeout(timeout);
      window.clearTimeout(waitTimeout);
      observer?.disconnect();
      removePiece();
    };
  }, []);

  return (
    <div className="relative">
      <h1 className="sr-only">{profile.name}</h1>

      <div className="@container relative aspect-[1120/250] w-full overflow-hidden">
        <div
          ref={hostRef}
          className={failed ? "hidden" : "h-full w-full"}
        />

        {failed && (
          <div className="flex h-full w-full items-center justify-center">
            <span
              aria-hidden="true"
              className="whitespace-nowrap font-heading text-[21cqw] uppercase leading-none tracking-[0.12em] text-hl"
            >
              {profile.asciiName}
            </span>
          </div>
        )}
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-line" />
          <span className="font-pixel text-[10px] uppercase tracking-[0.22em] text-muted">
            {profile.role}
          </span>
        </div>
        <SocialLinks />
      </div>
    </div>
  );
}
