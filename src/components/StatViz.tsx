import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Mail } from "lucide-react";

export type VizKind = "ring" | "grid" | "bars" | "arc";

const CYAN = "#34d399";
const VIOLET = "#a7f3d0";
const GREY = "#475569";
const AMBER = "#fbbf24"; // "messy" records, so they read apart from the clean green ones
const EASE = [0.22, 1, 0.36, 1] as const;

/** Seeded random numbers, so the scattered dots look the same on every visit. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

type VizProps = { on: boolean; reduced: boolean };

// ---------- 90%+ accuracy: a ring that fills, with 25 ticks (each 4%): correct in cyan, wrong in grey ----------
const ACCURACY = 0.9;
function Ring({ on, reduced }: VizProps) {
  const ticks = 25;
  const r = 30;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <svg viewBox="0 0 84 84" className="h-14 w-14 shrink-0 @[12rem]:h-16 @[12rem]:w-16 transition-[filter] duration-500 group-hover:drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]">
        <defs>
          <linearGradient id="sv-ring" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor={CYAN} />
            <stop offset="100%" stopColor={VIOLET} />
          </linearGradient>
        </defs>
        {Array.from({ length: ticks }, (_, i) => {
          const a = (i / ticks) * Math.PI * 2 - Math.PI / 2;
          const correct = (i + 1) / ticks <= ACCURACY;
          const [c, s] = [Math.cos(a), Math.sin(a)];
          return (
            <motion.line
              key={i}
              x1={42 + c * 37}
              y1={42 + s * 37}
              x2={42 + c * 40.5}
              y2={42 + s * 40.5}
              stroke={correct ? CYAN : GREY}
              strokeWidth="2"
              strokeLinecap="round"
              initial={reduced ? false : { opacity: 0.12 }}
              animate={on || reduced ? { opacity: correct ? 0.9 : 1 } : undefined}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
            />
          );
        })}
        <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
        <motion.circle
          cx="42"
          cy="42"
          r={r}
          fill="none"
          stroke="url(#sv-ring)"
          strokeWidth="5"
          strokeLinecap="round"
          transform="rotate(-90 42 42)"
          initial={reduced ? false : { pathLength: 0 }}
          animate={on || reduced ? { pathLength: ACCURACY } : undefined}
          transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
        />
      </svg>
      <div className="space-y-1.5 whitespace-nowrap font-mono text-[10px] text-slate-500">
        <p className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-neon" /> correct
        </p>
        <p className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-600" /> wrong
        </p>
        <p className="flex items-center gap-1.5 text-slate-600">
          <Mail className="h-3 w-3" /> spam · fraud
        </p>
      </div>
    </div>
  );
}

// ---------- 10,000+ records: scattered dots, ~30% of them "dirty", swept into clean rows ----------
const COLS = 20;
const ROWS = 5;
const DOTS = (() => {
  const r = rng(29);
  return Array.from({ length: COLS * ROWS }, (_, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    return {
      col,
      gx: 5 + col * 10,
      gy: 6 + row * 11,
      sx: 5 + col * 10 + (r() - 0.5) * 26,
      sy: 6 + row * 11 + (r() - 0.5) * 22,
      dirty: r() < 0.3,
      tone: r() < 0.25 ? VIOLET : CYAN,
    };
  });
})();

function Grid({ on, reduced }: VizProps) {
  return (
    <div>
      <svg viewBox="0 0 200 56" className="h-14 w-full overflow-visible">
        {/* the cleaning pass sweeping left to right */}
        {!reduced && (
          <motion.rect
            y="-2"
            width="2"
            height="58"
            rx="1"
            fill={CYAN}
            initial={{ x: -4, opacity: 0 }}
            animate={on || reduced ? { x: [-4, 202], opacity: [0, 0.8, 0.8, 0] } : undefined}
            transition={{ duration: 1.8, ease: "easeInOut", delay: 0.3, times: [0, 0.1, 0.9, 1] }}
          />
        )}
        {DOTS.map((d, i) => (
          <motion.circle
            key={i}
            r="2.2"
            initial={reduced ? false : { cx: d.sx, cy: d.sy, fill: d.dirty ? AMBER : "#64748b", opacity: 0.55 }}
            animate={on || reduced ? { cx: d.gx, cy: d.gy, fill: d.tone, opacity: 0.9 } : undefined}
            // each column is cleaned as the sweep passes it
            transition={{ delay: 0.3 + (d.col / COLS) * 1.6, duration: 0.5, ease: EASE }}
          />
        ))}
      </svg>
      <p className="mt-2 font-mono text-[10px] text-slate-500">
        <span className="text-amber-400">●</span> messy → <span className="text-cyan-neon">●</span> clean
        <span className="block text-slate-400">−30% inconsistencies</span>
      </p>
    </div>
  );
}

// ---------- 40% time saved: manual vs GenCopy bars ----------
function Bars({ on, reduced }: VizProps) {
  const rows = [
    { label: "manual", w: 1, fill: "bg-slate-500/60", note: "" },
    { label: "GenCopy", w: 0.6, fill: "bg-gradient-to-r from-cyan-neon to-violet-neon", note: "−40%" },
  ];
  return (
    <div className="space-y-2.5">
      {rows.map((r, i) => (
        <div key={r.label} className="grid grid-cols-[3.2rem_1fr] items-center gap-2 font-mono text-[10px]">
          <span className="text-slate-500">{r.label}</span>
          <div className="relative h-2.5 rounded-full bg-white/5">
            <motion.div
              className={`absolute inset-y-0 left-0 origin-left rounded-full ${r.fill} transition-[filter] duration-500 group-hover:brightness-125`}
              style={{ width: `${r.w * 100}%` }}
              initial={reduced ? false : { scaleX: 0 }}
              animate={on || reduced ? { scaleX: 1 } : undefined}
              transition={{ duration: 1.2, ease: EASE, delay: 0.3 + i * 0.35 }}
            />
            {r.note && (
              <motion.span
                className="absolute top-1/2 -translate-y-1/2 pl-1.5 text-violet-neon"
                style={{ left: `${r.w * 100}%` }}
                initial={reduced ? false : { opacity: 0 }}
                animate={on || reduced ? { opacity: 1 } : undefined}
                transition={{ delay: 1.6 }}
              >
                {r.note}
              </motion.span>
            )}
          </div>
        </div>
      ))}
      <p className="pt-1 font-mono text-[10px] text-slate-600">time to write a campaign</p>
    </div>
  );
}

// ---------- CGPA: a half-circle gauge from 0 to 10 ----------
function Arc({ on, reduced, value }: VizProps & { value: number }) {
  const f = value / 10;
  const a = Math.PI * (1 - f);
  const end = [60 + 46 * Math.cos(a), 56 - 46 * Math.sin(a)];
  return (
    <div className="flex justify-center">
      <svg viewBox="0 0 120 64" className="h-16 w-[120px] shrink-0 overflow-visible transition-[filter] duration-500 group-hover:drop-shadow-[0_0_8px_rgba(167,243,208,0.5)]">
        <defs>
          <linearGradient id="sv-arc" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor={CYAN} />
            <stop offset="100%" stopColor={VIOLET} />
          </linearGradient>
        </defs>
        {/* 0, 5, 10 ticks */}
        {[0, 0.5, 1].map((t) => {
          const ta = Math.PI * (1 - t);
          return (
            <line
              key={t}
              x1={60 + 53 * Math.cos(ta)}
              y1={56 - 53 * Math.sin(ta)}
              x2={60 + 57 * Math.cos(ta)}
              y2={56 - 57 * Math.sin(ta)}
              stroke="rgba(148,163,184,0.4)"
              strokeWidth="1.5"
            />
          );
        })}
        <path d="M14 56 A46 46 0 0 1 106 56" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round" />
        {/* Drawn only up to the value, so no leftover dash cap shows at the far end. */}
        <motion.path
          d={`M14 56 A46 46 0 0 1 ${end[0].toFixed(2)} ${end[1].toFixed(2)}`}
          fill="none"
          stroke="url(#sv-arc)"
          strokeWidth="6"
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0 }}
          animate={on || reduced ? { pathLength: 1 } : undefined}
          transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
        />
        <motion.circle
          cx={end[0]}
          cy={end[1]}
          r="4"
          fill="#08090a"
          stroke={VIOLET}
          strokeWidth="2"
          initial={reduced ? false : { opacity: 0 }}
          animate={on || reduced ? { opacity: 1 } : undefined}
          transition={{ delay: 1.6 }}
        />
        <text x="14" y="66" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">
          0
        </text>
        <text x="106" y="66" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">
          10
        </text>
      </svg>
    </div>
  );
}

/** A small animated chart for a stat card; plays once when it scrolls into view. */
export default function StatViz({ kind, value }: { kind: VizKind; value: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "-60px" });
  const reduced = !!useReducedMotion();
  const props = { on, reduced };
  return (
    <div ref={ref} aria-hidden>
      {kind === "ring" && <Ring {...props} />}
      {kind === "grid" && <Grid {...props} />}
      {kind === "bars" && <Bars {...props} />}
      {kind === "arc" && <Arc {...props} value={value} />}
    </div>
  );
}
