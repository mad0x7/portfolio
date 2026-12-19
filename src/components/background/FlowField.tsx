import { useEffect, useRef } from "react";

/**
 * Flow-field background.
 *
 * Ported from references/background/flow-background.html (the newest of the
 * three reference files). The visual concept, constants and behaviour are
 * kept: fixed canvas, area-based particle count, 45 FPS cap, reduced-motion
 * still frame, pause when the tab is hidden.
 *
 * The loop runs outside React state. Nothing re-renders per frame.
 */

const PARTICLE_LIMIT = 300;
const TRAIL_LENGTH = 36;
const MIN_LIFE = 55;
const MAX_LIFE = 125;
const SPEED = 0.75;
const ZOOM = 0.0025;
const SNAP_ANGLE = Math.PI / 4;
const CURSOR_RADIUS = 85;
const CURSOR_RADIUS_SQUARED = CURSOR_RADIUS * CURSOR_RADIUS;
const SPEED_BOOST = 3.2;
const FRAME_INTERVAL = 1000 / 45;
const BASE_FRAME_DURATION = 1000 / 60;
// Subtle monochrome texture: visible against #080808, subordinate to text.
const ALPHA_LEVELS = [0.05, 0.08, 0.12, 0.18];
const FLOW_VISIBILITY = 1.15;

type Point = { x: number; y: number };

type Particle = {
  x: number;
  y: number;
  trail: Point[];
  life: number;
  lifetime: number;
};

export function FlowField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const inkRef = { current: "240 240 240", alpha: 1 };

    const readInk = () => {
      const styles = getComputedStyle(document.documentElement);
      const value = styles.getPropertyValue("--flow-ink").trim();
      if (value) inkRef.current = value;

      // A lighter page needs a softer field: same lines, less weight.
      const weight = Number.parseFloat(
        styles.getPropertyValue("--flow-alpha"),
      );
      inkRef.alpha = Number.isFinite(weight) && weight > 0 ? weight : 1;
    };
    readInk();

    const themeObserver = new MutationObserver(readInk);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Bind the narrowed values for use inside nested functions.
    const canvasEl: HTMLCanvasElement = canvas;
    const ctx: CanvasRenderingContext2D = context;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let time = 0;
    let lastFrame = 0;
    let animationFrame = 0;
    let resizeFrame = 0;
    let particles: Particle[] = [];
    const fadingTrails: Point[][] = [];
    const pointer = { x: -9999, y: -9999, energy: 0 };

    function createParticle(stagger = false): Particle {
      const lifetime = MIN_LIFE + Math.random() * (MAX_LIFE - MIN_LIFE);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        trail: [],
        life: stagger ? Math.random() * lifetime : 0,
        lifetime,
      };
    }

    function flowAngle(x: number, y: number, elapsed: number): number {
      const raw =
        Math.sin(x * ZOOM + elapsed) *
          Math.cos(y * ZOOM - elapsed * 0.7) *
          Math.PI *
          2 +
        Math.sin((x + y) * ZOOM * 0.5) * Math.PI;
      return Math.round(raw / SNAP_ANGLE) * SNAP_ANGLE;
    }

    function addTrail(trail: Point[], buckets: Path2D[], alphaScale = 1) {
      const length = trail.length;
      for (let index = 1; index < length; index += 1) {
        const fade = (index / length) * alphaScale;
        if (fade <= 0.02) continue;

        const band = fade < 0.28 ? 0 : fade < 0.55 ? 1 : fade < 0.8 ? 2 : 3;
        buckets[band].moveTo(trail[index - 1].x, trail[index - 1].y);
        buckets[band].lineTo(trail[index].x, trail[index].y);
      }
    }

    
    function strokeBuckets(buckets: Path2D[]) {
      ctx.lineCap = "round";
      ctx.lineWidth = 1.15 * (0.5 + inkRef.alpha / 2);

      // CSS token is space-separated: "255 255 255".
      // Convert it to comma-separated channels for rgba().
      const rgb = inkRef.current.trim().split(/\s+/).join(", ");

      for (let index = 0; index < buckets.length; index += 1) {
        const alpha = Math.min(
  1,
  ALPHA_LEVELS[index] * inkRef.alpha * FLOW_VISIBILITY,
);

        ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctx.stroke(buckets[index]);
      }
    }


    function drawStill() {
      ctx.clearRect(0, 0, width, height);
      const buckets = ALPHA_LEVELS.map(() => new Path2D());
      for (const particle of particles) {
        const angle = flowAngle(particle.x, particle.y, time);
        const length = 10 + Math.random() * 18;
        addTrail(
          [
            { x: particle.x, y: particle.y },
            {
              x: particle.x + Math.cos(angle) * length,
              y: particle.y + Math.sin(angle) * length,
            },
          ],
          buckets,
          0.65,
        );
      }
      strokeBuckets(buckets);
    }

    function draw(step: number) {
      time += 0.0015 * step;
      pointer.energy *= Math.pow(0.94, step);
      if (pointer.energy < 0.01) pointer.energy = 0;

      ctx.clearRect(0, 0, width, height);
      const buckets = ALPHA_LEVELS.map(() => new Path2D());

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        const angle = flowAngle(particle.x, particle.y, time);
        let currentSpeed = SPEED;

        if (pointer.energy) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared < CURSOR_RADIUS_SQUARED) {
            const falloff = 1 - Math.sqrt(distanceSquared) / CURSOR_RADIUS;
            currentSpeed += SPEED * SPEED_BOOST * falloff * falloff * pointer.energy;
          }
        }

        particle.x += Math.cos(angle) * currentSpeed * step;
        particle.y += Math.sin(angle) * currentSpeed * step;
        particle.life += step;
        particle.trail.push({ x: particle.x, y: particle.y });
        if (particle.trail.length > TRAIL_LENGTH) particle.trail.shift();

        const outside =
          particle.x < 0 ||
          particle.x > width ||
          particle.y < 0 ||
          particle.y > height;

        if (outside || particle.life >= particle.lifetime) {
          if (particle.trail.length > 1) fadingTrails.push(particle.trail);
          particles[index] = createParticle();
          continue;
        }

        addTrail(particle.trail, buckets, Math.min(1, particle.life / 12));
      }

      for (let index = fadingTrails.length - 1; index >= 0; index -= 1) {
        const trail = fadingTrails[index];
        trail.shift();
        if (trail.length <= 1) {
          fadingTrails.splice(index, 1);
        } else {
          addTrail(trail, buckets, trail.length / TRAIL_LENGTH);
        }
      }

      strokeBuckets(buckets);
    }

    function animate(timestamp: number) {
      if (document.hidden || reducedMotion.matches) return;
      animationFrame = window.requestAnimationFrame(animate);
      if (!lastFrame) lastFrame = timestamp - FRAME_INTERVAL;
      if (timestamp - lastFrame < FRAME_INTERVAL) return;

      const elapsed = Math.min(timestamp - lastFrame, 50);
      lastFrame = timestamp;
      draw(elapsed / BASE_FRAME_DURATION);
    }

    function startAnimation() {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      lastFrame = 0;
      if (document.hidden) return;
      if (reducedMotion.matches) drawStill();
      else animationFrame = window.requestAnimationFrame(animate);
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;

      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        1.5,
        Math.sqrt(2_200_000 / (width * height)),
      );

      canvasEl.width = Math.round(width * pixelRatio);
      canvasEl.height = Math.round(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.min(
        PARTICLE_LIMIT,
        Math.max(100, Math.round((width * height) / 4500)),
      );

      particles = Array.from({ length: count }, () => createParticle(true));
      fadingTrails.length = 0;
      if (reducedMotion.matches) drawStill();
    }

    function scheduleResize() {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(resize);
    }

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.energy = 1;
    };
    const onPointerLeave = () => {
      pointer.energy = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", scheduleResize, { passive: true });
    document.addEventListener("visibilitychange", startAnimation);
    reducedMotion.addEventListener("change", startAnimation);

    resize();
    startAnimation();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", scheduleResize);
      document.removeEventListener("visibilitychange", startAnimation);
      reducedMotion.removeEventListener("change", startAnimation);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block h-full w-full"
    />
  );
}
