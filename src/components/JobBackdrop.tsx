import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export type BackdropKind = "vision" | "data" | "ml";

const CYAN = "237,241,245";
const VIOLET = "122,137,152";
const BLUE = "176,186,197";

/** Small seeded random generator, so every visit draws the same scene. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// ---------- vision: road grid, a scan line, and detection boxes that light up as it passes ----------
const BOXES = [
  { x: 0.56, y: 0.3, w: 0.11, h: 0.08, label: "crack" },
  { x: 0.74, y: 0.47, w: 0.15, h: 0.11, label: "pothole" },
  { x: 0.5, y: 0.64, w: 0.19, h: 0.12, label: "crack" },
  { x: 0.8, y: 0.74, w: 0.15, h: 0.13, label: "pothole" },
];

function drawVision(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const vx = w * 0.74;
  const vy = h * 0.06;
  const left = w * 0.28;
  const right = w * 1.2;

  // road edges and lane lines converging on the vanishing point
  ctx.lineWidth = 1;
  for (let i = 0; i <= 6; i++) {
    const bx = left + ((right - left) * i) / 6;
    ctx.strokeStyle = `rgba(${CYAN},${i === 0 || i === 6 ? 0.32 : 0.12})`;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    ctx.lineTo(bx, h);
    ctx.stroke();
  }
  // cross lines rushing toward the viewer
  for (let k = 0; k < 9; k++) {
    const p = (k + ((t * 0.22) % 1)) / 9;
    const y = vy + (h - vy) * p * p;
    const xl = vx + (left - vx) * p * p;
    const xr = vx + (right - vx) * p * p;
    ctx.strokeStyle = `rgba(${CYAN},${0.2 * p})`;
    ctx.beginPath();
    ctx.moveTo(xl, y);
    ctx.lineTo(xr, y);
    ctx.stroke();
  }

  // scan line sweeping down, with a pause off-screen between sweeps
  const scan = ((t * 0.3) % 1.35) * h;
  const g = ctx.createLinearGradient(0, scan - 40, 0, scan);
  g.addColorStop(0, `rgba(${CYAN},0)`);
  g.addColorStop(1, `rgba(${CYAN},0.18)`);
  ctx.fillStyle = g;
  ctx.fillRect(w * 0.3, scan - 40, w * 0.7, 40);
  ctx.strokeStyle = `rgba(${CYAN},0.55)`;
  ctx.beginPath();
  ctx.moveTo(w * 0.3, scan);
  ctx.lineTo(w, scan);
  ctx.stroke();

  // detection boxes: appear as the scan passes, then fade
  ctx.font = "600 10px 'JetBrains Mono', monospace";
  for (const b of BOXES) {
    const bx = b.x * w;
    const by = b.y * h;
    const bw = b.w * w;
    const bh = b.h * h;
    const a = scan >= by ? clamp(1 - (scan - by) / (h * 0.9)) : 0;
    if (a <= 0.01) continue;
    const c = b.label === "pothole" ? VIOLET : CYAN;
    const k = Math.min(bw, bh) * 0.3;
    ctx.strokeStyle = `rgba(${c},${0.9 * a})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // corner brackets
    ctx.moveTo(bx, by + k); ctx.lineTo(bx, by); ctx.lineTo(bx + k, by);
    ctx.moveTo(bx + bw - k, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + k);
    ctx.moveTo(bx + bw, by + bh - k); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw - k, by + bh);
    ctx.moveTo(bx + k, by + bh); ctx.lineTo(bx, by + bh); ctx.lineTo(bx, by + bh - k);
    ctx.stroke();
    ctx.fillStyle = `rgba(${c},${0.08 * a})`;
    ctx.fillRect(bx, by, bw, bh);
    const tw = ctx.measureText(b.label).width + 8;
    ctx.fillStyle = `rgba(${c},${0.85 * a})`;
    ctx.fillRect(bx, by - 14, tw, 13);
    ctx.fillStyle = `rgba(5,6,10,${a})`;
    ctx.fillText(b.label, bx + 4, by - 4);
  }
}

// ---------- data: table grid, bars rising and falling, a trend line and drifting data points ----------
function drawData(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, dots: number[]) {
  ctx.lineWidth = 1;
  ctx.strokeStyle = `rgba(${VIOLET},0.08)`;
  for (let y = 18; y < h; y += 22) {
    ctx.beginPath();
    ctx.moveTo(w * 0.35, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const n = 10;
  const x0 = w * 0.44;
  const x1 = w * 0.96;
  const base = h * 0.94;
  const slot = (x1 - x0) / n;
  const tops: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const trend = 0.18 + (0.42 * i) / (n - 1); // rising overall
    const wave = 0.09 * Math.sin(t * 0.9 + i * 0.8);
    const bh = h * (trend + wave);
    const x = x0 + i * slot + slot * 0.18;
    const bw = slot * 0.64;
    const g = ctx.createLinearGradient(0, base - bh, 0, base);
    g.addColorStop(0, `rgba(${VIOLET},0.45)`);
    g.addColorStop(1, `rgba(${VIOLET},0.04)`);
    ctx.fillStyle = g;
    ctx.fillRect(x, base - bh, bw, bh);
    ctx.fillStyle = `rgba(${CYAN},0.7)`;
    ctx.fillRect(x, base - bh, bw, 2);
    tops.push([x + bw / 2, base - bh - 10]);
  }

  // trend line through the bar tops
  ctx.strokeStyle = `rgba(${CYAN},0.55)`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  tops.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  ctx.fillStyle = `rgba(${CYAN},0.85)`;
  for (const [x, y] of tops) {
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // data points floating upward
  for (let i = 0; i < dots.length; i += 3) {
    const x = w * (0.38 + dots[i] * 0.6);
    const y = (((dots[i + 1] - t * 0.04 * (0.5 + dots[i + 2])) % 1) + 1) % 1;
    ctx.fillStyle = `rgba(${VIOLET},${0.15 + 0.35 * dots[i + 2]})`;
    ctx.beginPath();
    ctx.arc(x, y * h, 1.2 + dots[i + 2] * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---------- ml: two classes of points split by a decision line that keeps adjusting ----------
type Pt = { x: number; y: number; cls: 0 | 1; ph: number };

function makePoints(): Pt[] {
  const r = rng(11);
  const pts: Pt[] = [];
  for (let i = 0; i < 56; i++) {
    const x = 0.38 + r() * 0.6;
    const y = 0.06 + r() * 0.88;
    // true boundary: a gentle diagonal, with a few points on the "wrong" side
    let cls: 0 | 1 = y < 0.5 + (x - 0.68) * 0.9 ? 0 : 1;
    if (r() < 0.08) cls = cls ? 0 : 1;
    pts.push({ x, y, cls, ph: r() * Math.PI * 2 });
  }
  return pts;
}

function drawMl(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, pts: Pt[]) {
  const cx = w * 0.68;
  const cy = h * 0.5;
  const ang = Math.atan2(0.9 * h, w) + 0.22 * Math.sin(t * 0.45);
  const dx = Math.cos(ang);
  const dy = Math.sin(ang);
  const L = Math.max(w, h) * 1.5;

  // shade one side of the boundary
  ctx.fillStyle = `rgba(${BLUE},0.05)`;
  ctx.beginPath();
  ctx.moveTo(cx - dx * L, cy - dy * L);
  ctx.lineTo(cx + dx * L, cy + dy * L);
  ctx.lineTo(cx + dx * L - dy * L, cy + dy * L + dx * L);
  ctx.lineTo(cx - dx * L - dy * L, cy - dy * L + dx * L);
  ctx.closePath();
  ctx.fill();

  // the decision line
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = `rgba(${BLUE},0.6)`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - dx * L, cy - dy * L);
  ctx.lineTo(cx + dx * L, cy + dy * L);
  ctx.stroke();
  ctx.setLineDash([]);

  for (const p of pts) {
    const x = p.x * w + 3 * Math.sin(t * 0.8 + p.ph);
    const y = p.y * h + 3 * Math.cos(t * 0.7 + p.ph);
    const side = (x - cx) * dy - (y - cy) * dx; // which side of the line
    const pred = side > 0 ? 0 : 1;
    const c = pred ? VIOLET : CYAN;
    ctx.fillStyle = `rgba(${c},0.75)`;
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, Math.PI * 2);
    ctx.fill();
    if (pred !== p.cls) {
      // misclassified: ring it
      ctx.strokeStyle = `rgba(255,255,255,0.55)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

/** Faint animated picture of a job's kind of work, drawn behind an experience card. */
export default function JobBackdrop({ kind, className }: { kind: BackdropKind; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const r = rng(kind === "data" ? 5 : 3);
    const dots = Array.from({ length: 60 }, () => r());
    const pts = makePoints();
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    const start = performance.now();

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      if (kind === "vision") drawVision(ctx, w, h, t);
      else if (kind === "data") drawData(ctx, w, h, t, dots);
      else drawMl(ctx, w, h, t, pts);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (Math.round(rect.width) === w && Math.round(rect.height) === h) return;
      w = Math.round(rect.width);
      h = Math.round(rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(reduced ? 2.2 : (performance.now() - start) / 1000);
    };

    const loop = () => {
      draw((performance.now() - start) / 1000);
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [kind, reduced]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
