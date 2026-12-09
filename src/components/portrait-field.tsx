"use client";

import { useEffect, useRef } from "react";

/**
 * The hero artwork. Ben's portrait is sampled into a grid; every cell prints
 * its own luminance as a digit (0–9) whose stroke weight is that same value.
 * The pointer raises local resolution into a halftone; scrolling collapses
 * each column into a bar whose width is the column's mean luminance.
 */

const SRC = "/art/portrait-data.png";
const IMG_W = 240;
const IMG_H = 336;
const LEVELS = 10;
const CELL_ASPECT = 1.5; // cell height / cell width
const SUB_X = 2;
const SUB_Y = 3;

type Grid = {
  cols: number;
  rows: number;
  cw: number;
  ch: number;
  ox: number;
  oy: number;
  lum: Float32Array;
  mask: Uint8Array;
  hi: Float32Array;
  colMean: Float32Array;
  seed: Float32Array;
  energy: Float32Array;
  cells: number;
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function PortraitField({
  progress,
  inverted,
  onStats,
}: {
  /** 0 → 1 as the hero scrolls away. Read every frame, never causes a render. */
  progress: React.RefObject<number>;
  inverted: boolean;
  onStats?: (stats: { cols: number; rows: number; cells: number }) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const invertedRef = useRef(inverted);
  const redraw = useRef<() => void>(() => {});
  const statsRef = useRef(onStats);

  useEffect(() => {
    statsRef.current = onStats;
  });

  useEffect(() => {
    invertedRef.current = inverted;
    redraw.current();
  }, [inverted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const img = new Image();
    let grid: Grid | null = null;
    let atlas: HTMLCanvasElement | null = null;
    let atlasInk = "";
    let dpr = 1;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;
    let disposed = false;
    let start = 0;
    let lastFrame = 0;
    let lastProgress = -1;
    let eased = -1;
    let forced = true;
    const pointer = { x: -9999, y: -9999, active: false, moved: 0 };

    const family = () =>
      getComputedStyle(probeRef.current ?? canvas).fontFamily || "monospace";

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height || !img.complete || !img.naturalWidth)
        return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      // Portrait covers the canvas height with a little bleed off the bottom.
      const ph = height * 1.38;
      const pw = ph * (IMG_W / IMG_H);
      const cols = width < 440 ? 68 : width < 620 ? 86 : 108;
      const cw = pw / cols;
      const ch = cw * CELL_ASPECT;
      const rows = Math.ceil(ph / ch);
      const ox = (width - pw) / 2;
      const oy = -height * 0.085;

      const sample = (w: number, h: number) => {
        const off = document.createElement("canvas");
        off.width = w;
        off.height = h;
        const o = off.getContext("2d", { willReadFrequently: true })!;
        o.imageSmoothingQuality = "high";
        o.drawImage(img, 0, 0, w, h);
        return o.getImageData(0, 0, w, h).data;
      };
      const base = sample(cols, rows);
      const fine = sample(cols * SUB_X, rows * SUB_Y);

      const lum = new Float32Array(cols * rows);
      const mask = new Uint8Array(cols * rows);
      const seed = new Float32Array(cols * rows);
      const colMean = new Float32Array(cols);
      let cells = 0;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          const m = base[k * 4 + 1] / 255;
          // Lift shadows inside the matte so the dark suit still reads.
          const raw = base[k * 4 + 2] / 255;
          // Levels: open the shadows a little, stretch the skin tones apart.
          const v = Math.max(0.05, Math.pow(smooth(0.02, 0.93, raw), 1.25) * 0.97 + raw * 0.03);
          mask[k] = m > 0.45 ? 1 : 0;
          lum[k] = v;
          // Deterministic per-cell noise for the reconstruction order.
          const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
          seed[k] = s - Math.floor(s);
          if (mask[k]) {
            cells++;
            colMean[i] += v;
          }
        }
      }
      for (let i = 0; i < cols; i++) colMean[i] /= rows;
      const hi = new Float32Array(cols * SUB_X * rows * SUB_Y);
      for (let k = 0; k < hi.length; k++) {
        const m = fine[k * 4 + 1] / 255;
        hi[k] = m > 0.45 ? Math.max(0.03, Math.pow(smooth(0.02, 0.95, fine[k * 4 + 2] / 255), 1.2)) : 0;
      }

      grid = {
        cols,
        rows,
        cw,
        ch,
        ox,
        oy,
        lum,
        mask,
        hi,
        colMean,
        seed,
        energy: new Float32Array(cols * rows),
        cells,
      };
      atlas = null;
      forced = true;
      statsRef.current?.({ cols, rows, cells });
    };

    const buildAtlas = (ink: string) => {
      if (!grid) return;
      const tw = Math.ceil(grid.cw * dpr);
      const th = Math.ceil(grid.ch * dpr);
      const a = document.createElement("canvas");
      a.width = tw * LEVELS;
      a.height = th;
      const c = a.getContext("2d")!;
      c.fillStyle = ink;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const fam = family();
      for (let l = 0; l < LEVELS; l++) {
        const weight = Math.round(100 + (l / (LEVELS - 1)) * 700);
        c.font = `${weight} ${th * 0.86}px ${fam}`;
        c.fillText(String(l), tw * l + tw / 2, th / 2 + th * 0.04);
      }
      atlas = a;
      atlasInk = ink;
    };

    const draw = (now: number) => {
      raf = 0;
      if (disposed || !grid) return;
      const g = grid;
      const ink = invertedRef.current ? "#0a0a0a" : "#f3f2ee";
      if (!atlas || atlasInk !== ink) buildAtlas(ink);
      if (!atlas) return;

      const still = reduce.matches;
      const t = still ? 99999 : now - start;
      const target = still ? 0 : (progress.current ?? 0);
      eased = target;
      const p = target;
      const intro = Math.min(1, t / 1400);
      const tw = Math.ceil(g.cw * dpr);
      const th = Math.ceil(g.ch * dpr);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ink;

      // A reading head crosses the field every nine seconds.
      const scan = still ? -1 : ((t / 9000) % 1) * 1.3 - 0.15;
      const radius = g.cw * 13;
      let busy = intro < 1 || eased !== target;

      for (let i = 0; i < g.cols; i++) {
        const u = i / g.cols;
        const x = g.ox + i * g.cw;
        const scanBoost = scan < 0 ? 0 : Math.max(0, 1 - Math.abs(u - scan) * 14);


        for (let j = 0; j < g.rows; j++) {
          const k = j * g.cols + i;
          if (!g.mask[k]) continue;
          // Scroll: each cell counts down to zero, lifts and fades, top of the frame first.
          const drain = p <= 0 ? 0 : smooth(0, 1, p * 1.9 - (j / g.rows) * 0.6 - g.seed[k] * 0.3);
          if (drain >= 0.995) continue;
          const glyphFade = 1 - drain * drain;
          const y = g.oy + j * g.ch - drain * g.ch * (1.5 + g.seed[k] * 5);
          if (y > height || y + g.ch < 0) continue;

          // Pointer energy: quick to rise, slow to fall, so it leaves a wake.
          let e = g.energy[k];
          if (pointer.active || e > 0.004) {
            const dx = x + g.cw / 2 - pointer.x;
            const dy = y + g.ch / 2 - pointer.y;
            const d = Math.sqrt(dx * dx + dy * dy);
            const target = pointer.active ? 1 - smooth(radius * 0.35, radius, d) : 0;
            e += target > e ? (target - e) * 0.3 : (target - e) * 0.045;
            if (e < 0.004) e = 0;
            g.energy[k] = e;
            if (e > 0) busy = true;
          }

          const v = g.lum[k];
          // Reconstruction: cells settle from noise in a diagonal sweep.
          const order = u * 0.45 + (j / g.rows) * 0.25 + g.seed[k] * 0.3;
          const settled = smooth(order, order + 0.18, intro * 1.18);
          let level = Math.min(LEVELS - 1, Math.floor(v * (1 - drain * 0.85) * LEVELS));
          if (settled < 1) {
            const flick = Math.floor(
              (g.seed[k] * 10 + Math.floor(t / 70)) % LEVELS,
            );
            level = settled > 0.5 ? level : flick;
          }
          const alpha =
            (0.14 + 0.86 * Math.pow(v, 0.9) + scanBoost * 0.3) *
            (0.25 + 0.75 * settled) *
            glyphFade *
            // Narrow screens: clear the empty ground behind the name so it inverts cleanly.
            (g.cols <= 68 && v < 0.16 ? 1 - smooth(0.5, 0.72, j / g.rows) : 1);

          if (e < 0.97) {
            ctx.globalAlpha = Math.min(1, alpha * (1 - e));
            ctx.drawImage(
              atlas,
              level * tw,
              0,
              tw,
              th,
              Math.round(x * dpr),
              Math.round(y * dpr),
              tw,
              th,
            );
          }
          if (e > 0.03) {
            // Local super-resolution: six halftone dots per cell.
            const sw = g.cw / SUB_X;
            const sh = g.ch / SUB_Y;
            ctx.globalAlpha = Math.min(1, e * glyphFade);
            for (let b = 0; b < SUB_Y; b++) {
              for (let a = 0; a < SUB_X; a++) {
                const hv =
                  g.hi[(j * SUB_Y + b) * g.cols * SUB_X + (i * SUB_X + a)];
                if (hv <= 0.02) continue;
                const size = Math.min(sw, sh) * (0.12 + 0.86 * hv);
                ctx.fillRect(
                  (x + a * sw + (sw - size) / 2) * dpr,
                  (y + b * sh + (sh - size) / 2) * dpr,
                  size * dpr,
                  size * dpr,
                );
              }
            }
          }
        }
      }
      ctx.globalAlpha = 1;

      lastProgress = eased === target ? target : -1;
      forced = false;
      lastFrame = now;
      if (visible && !still && (busy || p < 1)) schedule();
    };

    const schedule = () => {
      if (raf || disposed) return;
      raf = requestAnimationFrame((now) => {
        const p = progress.current ?? 0;
        const active =
          forced ||
          pointer.active ||
          now - pointer.moved < 2600 ||
          now - start < 1600 ||
          Math.abs(p - lastProgress) > 0.0005;
        // Idle: only the reading head moves, so 20fps is plenty.
        if (!active && now - lastFrame < 50) {
          raf = 0;
          schedule();
          return;
        }
        draw(now);
      });
    };
    redraw.current = () => {
      forced = true;
      schedule();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" && !event.isPrimary) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x > -80 &&
        pointer.y > -80 &&
        pointer.x < rect.width + 80 &&
        pointer.y < rect.height + 80;
      pointer.moved = performance.now();
      schedule();
    };
    const onLeave = () => {
      pointer.active = false;
      schedule();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(() => {
      build();
      schedule();
    });
    resize.observe(canvas);
    const onVisibility = () => {
      visible = !document.hidden;
      if (visible) schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    const onUp = (event: PointerEvent) => {
      if (event.pointerType === "touch") onLeave();
    };
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("scroll", schedule, { passive: true });
    reduce.addEventListener("change", redraw.current);

    img.decoding = "async";
    img.onload = () => {
      const ready = document.fonts?.ready ?? Promise.resolve();
      ready.then(() => {
        if (disposed) return;
        start = performance.now();
        build();
        schedule();
      });
    };
    img.src = SRC;

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", schedule);
      reduce.removeEventListener("change", redraw.current);
    };
  }, [progress]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="field-canvas"
        role="img"
        aria-label="Portrait of Ben Zlatin, drawn as a grid of digits where each digit is that cell's brightness."
      />
      <span ref={probeRef} className="field-probe" aria-hidden="true" />
    </>
  );
}
