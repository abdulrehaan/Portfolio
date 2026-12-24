import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";

// Chart geometry, in SVG units
const W = 480;
const H = 300;
const X0 = 44;
const X1 = 464;
const Y0 = 34;
const Y1 = 256;
const SAMPLES = 160;

/** A made-up but realistic-looking training loss: fast drop, then a slow tail, with noise that settles. */
function loss(t: number) {
  const smooth = 0.1 + 0.82 * Math.exp(-3.4 * t);
  const noise =
    0.5 * Math.sin(37 * t + 1.3) + 0.3 * Math.sin(83 * t + 0.4) + 0.2 * Math.sin(151 * t + 2.1);
  return { smooth, value: smooth + 0.035 * (1 - 0.7 * t) * noise };
}

const toX = (t: number) => X0 + t * (X1 - X0);
const toY = (v: number) => Y1 - 6 - v * (Y1 - Y0 - 12);

export type CurveGeometry = {
  pts: [number, number][];
  cum: number[]; // cumulative length at each sample, as a fraction of the total
  trainD: string;
  valD: string;
  checkpointFracs: number[];
  checkpointPts: [number, number][];
};

/** Build the curve, and work out how far along it (by length) each checkpoint sits. */
export function buildCurve(checkpointTs: number[]): CurveGeometry {
  const pts: [number, number][] = [];
  const val: string[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const t = i / SAMPLES;
    const { smooth, value } = loss(t);
    pts.push([toX(t), toY(value)]);
    val.push(`${i ? "L" : "M"}${toX(t).toFixed(1)} ${toY(smooth + 0.06).toFixed(1)}`);
  }
  const lens = [0];
  for (let i = 1; i < pts.length; i++) {
    lens.push(lens[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const total = lens[lens.length - 1];
  const cum = lens.map((l) => l / total);
  const idx = (t: number) => Math.round(Math.min(1, Math.max(0, t)) * SAMPLES);
  return {
    pts,
    cum,
    trainD: pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(""),
    valD: val.join(""),
    checkpointFracs: checkpointTs.map((t) => cum[idx(t)]),
    checkpointPts: checkpointTs.map((t) => pts[idx(t)]),
  };
}

/** The point on the curve at a given fraction of its length. */
function pointAt(g: CurveGeometry, f: number): [number, number] {
  if (f <= 0) return g.pts[0];
  if (f >= 1) return g.pts[g.pts.length - 1];
  let lo = 0;
  let hi = g.cum.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (g.cum[mid] < f) lo = mid;
    else hi = mid;
  }
  const k = (f - g.cum[lo]) / (g.cum[hi] - g.cum[lo] || 1);
  return [
    g.pts[lo][0] + (g.pts[hi][0] - g.pts[lo][0]) * k,
    g.pts[lo][1] + (g.pts[hi][1] - g.pts[lo][1]) * k,
  ];
}

export type Checkpoint = { label: string; company: string; current?: boolean; color: string };

type Props = {
  geometry: CurveGeometry;
  checkpoints: Checkpoint[];
  ticks: { t: number; label: string }[];
  drawn: MotionValue<number>; // 0–1: how much of the curve is drawn
  reached: number; // how many checkpoints the drawn curve has passed
  active: number; // the checkpoint whose card is being read
  compact?: boolean; // small screens: bigger text, epoch labels only
};

/** Career drawn as a training-loss curve, with one checkpoint per job. */
export default function TrainingCurve({ geometry: g, checkpoints, ticks, drawn, reached, active, compact }: Props) {
  const textSize = compact ? "text-[14px]" : "text-[10px]";
  const reduced = useReducedMotion();
  const headX = useTransform(drawn, (f) => pointAt(g, f)[0]);
  const headY = useTransform(drawn, (f) => pointAt(g, f)[1]);
  const headOpacity = useTransform(drawn, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Career shown as a training curve">
      <defs>
        <linearGradient id="tc-stroke" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="50%" stopColor="#a7f3d0" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
        <filter id="tc-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* grid */}
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={X0} x2={X1} y1={Y0 + f * (Y1 - Y0)} y2={Y0 + f * (Y1 - Y0)} stroke="rgba(148,163,184,0.08)" />
      ))}
      {ticks.map((tk) => (
        <g key={tk.label}>
          <line x1={toX(tk.t)} x2={toX(tk.t)} y1={Y0} y2={Y1} stroke="rgba(148,163,184,0.06)" />
          <text x={toX(tk.t)} y={Y1 + 18} textAnchor="middle" className={`fill-slate-500 font-mono ${textSize}`}>
            {tk.label}
          </text>
        </g>
      ))}

      {/* axes */}
      <path d={`M${X0} ${Y0 - 6}V${Y1}H${X1 + 6}`} fill="none" stroke="rgba(148,163,184,0.35)" />
      <text x={X0 - 10} y={Y0 - 14} className={`fill-slate-500 font-mono ${textSize}`}>
        loss
      </text>
      <text x={X1 + 6} y={Y1 + 34} textAnchor="end" className={`fill-slate-500 font-mono ${textSize}`}>
        time →
      </text>

      {/* validation curve, faint and dashed */}
      <path d={g.valD} fill="none" stroke="rgba(167,243,208,0.25)" strokeWidth="1.2" strokeDasharray="4 5" />

      {/* training curve: glow underneath, then the line, both drawn by scroll */}
      <motion.path
        d={g.trainD}
        fill="none"
        stroke="url(#tc-stroke)"
        strokeWidth="6"
        opacity="0.45"
        filter="url(#tc-glow)"
        style={{ pathLength: drawn }}
      />
      <motion.path
        d={g.trainD}
        fill="none"
        stroke="url(#tc-stroke)"
        strokeWidth="2.2"
        strokeLinecap="round"
        style={{ pathLength: drawn }}
      />

      {/* glowing head riding the tip of the curve */}
      <motion.circle cx={headX} cy={headY} r="4" fill="#fff" style={{ opacity: headOpacity }} />
      <motion.circle cx={headX} cy={headY} r="10" fill="#34d399" opacity="0.25" style={{ opacity: headOpacity }} />

      {/* checkpoints */}
      {checkpoints.map((c, i) => {
        const [x, y] = g.checkpointPts[i];
        const on = i < reached;
        const isActive = on && i === active;
        const anchorEnd = x > W * 0.72;
        const tx = anchorEnd ? x + 4 : x - 4;
        return (
          <g key={c.company} style={{ transition: "opacity 0.5s" }} opacity={on ? 1 : 0.25}>
            {c.current && on && !reduced && (
              <motion.circle
                cx={x}
                cy={y}
                fill="none"
                stroke={c.color}
                strokeWidth="1.5"
                initial={{ r: 6, opacity: 0.8 }}
                animate={{ r: 20, opacity: 0 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <circle cx={x} cy={y} r={isActive ? 12 : 9} fill={c.color} opacity={isActive ? 0.25 : 0.12} />
            <circle
              cx={x}
              cy={y}
              r={isActive ? 6 : 4.5}
              fill="#08090a"
              stroke={c.color}
              strokeWidth={isActive ? 3 : 2}
              style={{ transition: "r 0.3s, stroke-width 0.3s" }}
            />
            <line
              x1={x}
              x2={x}
              y1={y + 8}
              y2={Y1}
              stroke={c.color}
              strokeOpacity={isActive ? 0.45 : 0.15}
              strokeDasharray="2 4"
            />
            {/* label sits well above the dot, clear of both curves, joined to it by a short leader */}
            <line x1={x} x2={x} y1={y - 8} y2={y - 26} stroke={c.color} strokeOpacity="0.5" />
            <text
              x={tx}
              y={compact ? y - 30 : y - 42}
              textAnchor={anchorEnd ? "end" : "start"}
              className={`font-mono ${textSize}`}
              fill={c.color}
              stroke="#0f1112"
              strokeWidth="4"
              paintOrder="stroke"
            >
              {c.label}
              {c.current ? " · now" : ""}
            </text>
            {!compact && (
              <text
                x={tx}
                y={y - 28}
                textAnchor={anchorEnd ? "end" : "start"}
                className={`font-sans text-[12px] font-semibold ${isActive ? "fill-white" : "fill-slate-400"}`}
                stroke="#0f1112"
                strokeWidth="4"
                paintOrder="stroke"
              >
                {c.company}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
