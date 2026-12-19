import { useEffect, useRef } from "react";

/**
 * ASCII helix strip for the footer.
 *
 * The reference ASCII Cinema helix piece paints a solid white box in this
 * browser, so the same shape is drawn with Canvas 2D: two binary strands that
 * cross in a slow wave, with rungs between them. Size, colours and speed are
 * the design values from the reference tag (binary glyphs, 8 px cells, 30 fps).
 */

const CELL = 8;
const FPS = 30;
const SPEED = 1.5;
const WAVELENGTH = 26;
const AMPLITUDE = 0.34;

function readTokens() {
  const styles = getComputedStyle(document.documentElement);
  return {
    front: styles.getPropertyValue("--hl").trim() || "#ffffff",
    back: styles.getPropertyValue("--muted").trim() || "#929292",
    rung: styles.getPropertyValue("--line").trim() || "#292929",
  };
}

export function ASCIIHelix() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const canvasEl: HTMLCanvasElement = canvas;
    const context: CanvasRenderingContext2D = ctx;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tokens = readTokens();
    let width = 0;
    let height = 0;
    let time = 0;
    let lastFrame = 0;
    let frame = 0;
    let resizeFrame = 0;

    const themeObserver = new MutationObserver(() => {
      tokens = readTokens();
      if (reducedMotion.matches) draw(0, true);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    function draw(step: number, still = false) {
      if (!still) time += step * 0.001;
      context.clearRect(0, 0, width, height);

      const cycles = (Math.PI * 2) / WAVELENGTH;
      const amplitude = height * AMPLITUDE;
      const middle = height / 2;
      const cols = Math.ceil(width / CELL);

      context.font = `${CELL}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (let index = 0; index < cols; index += 1) {
        const x = index * CELL + CELL / 2;
        const phase = index * cycles + time * SPEED;
        const yFront = middle + Math.sin(phase) * amplitude;
        const yBack = middle - Math.sin(phase) * amplitude;

        // Depth: the strand nearer the viewer is brighter.
        const depth = (Math.cos(phase) + 1) / 2;
        const frontGlyph = index % 2 === 0 ? "1" : "0";
        const backGlyph = index % 2 === 0 ? "0" : "1";

        context.globalAlpha = 0.25 + depth * 0.7;
        context.fillStyle = depth > 0.5 ? tokens.front : tokens.back;
        context.fillText(frontGlyph, x, yFront);

        context.globalAlpha = 0.75 - depth * 0.6;
        context.fillStyle = tokens.back;
        context.fillText(backGlyph, x, yBack);

        // Rungs between the strands.
        if (index % 3 === 0) {
          const top = Math.min(yFront, yBack);
          const bottom = Math.max(yFront, yBack);
          context.globalAlpha = 0.25 + depth * 0.35;
          context.fillStyle = tokens.rung;
          for (let y = top + CELL; y < bottom - CELL / 2; y += CELL) {
            context.fillText(index % 2 === 0 ? "-" : "=", x, y);
          }
        }
      }

      context.globalAlpha = 1;
    }

    function resize() {
      const rect = canvasEl.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.round(width * dpr);
      canvasEl.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      draw(0, true);
    }

    function animate(timestamp: number) {
      if (document.hidden || reducedMotion.matches) return;
      frame = window.requestAnimationFrame(animate);

      if (!lastFrame) lastFrame = timestamp - 1000 / FPS;
      if (timestamp - lastFrame < 1000 / FPS - 2) return;

      const elapsed = Math.min(timestamp - lastFrame, 60);
      lastFrame = timestamp;
      draw(elapsed);
    }

    function start() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      if (reducedMotion.matches) {
        draw(0, true);
        return;
      }
      frame = window.requestAnimationFrame(animate);
    }

    function scheduleResize() {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resize();
        start();
      });
    }

    window.addEventListener("resize", scheduleResize, { passive: true });
    document.addEventListener("visibilitychange", start);
    reducedMotion.addEventListener("change", start);

    resize();
    start();

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", scheduleResize);
      document.removeEventListener("visibilitychange", start);
      reducedMotion.removeEventListener("change", start);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="relative h-24 overflow-hidden border-t border-line">
      <canvas ref={canvasRef} className="helix-canvas block h-full w-full" />
    </div>
  );
}
