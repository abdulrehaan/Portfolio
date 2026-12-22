import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/*
 * An animated "how it works" diagram for the Driver Drowsiness project. It is an illustration,
 * not a recording of the original model, and it shows no made-up numbers.
 *
 * One loop of LOOP seconds:
 *   - eyes open, then a quick blink: the closed-eye timer starts and resets, so no alert
 *   - eyes close and stay closed: the timer fills to the threshold and the alert fires
 *   - eyes open again and the loop restarts
 */
const LOOP = 7;
// Shared key times (fractions of the loop) that every animated element follows.
const K = [0, 0.15, 0.16, 0.19, 0.2, 0.45, 0.47, 0.8, 0.82, 0.95, 0.97, 1];

const CYAN = "#edf1f5";
const BLUE = "#b0bac5";
const VIOLET = "#7a8998";
const MUTED = "#64748b";
const MID = 74; // vertical centre line the connectors and model blocks sit on

export default function DrowsinessFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { margin: "-40px" });
  const run = inView && !reduced;
  // Narrow cards (phones) stack the output under the camera and model, so the text stays readable.
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCompact(el.offsetWidth < 380));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Keyframes that follow K, or a single still value (the "alert" moment) when not running.
  const timed = (prop: string, frames: (number | string)[], still: number | string) =>
    run
      ? { animate: { [prop]: frames }, transition: { duration: LOOP, times: K, repeat: Infinity, ease: "linear" as const } }
      : { animate: { [prop]: still }, transition: { duration: 0 } };

  const eyeRy = timed("ry", [3, 3, 0.5, 0.5, 3, 3, 0.5, 0.5, 0.5, 0.5, 3, 3], 0.5);
  const boxStroke = timed("stroke", [CYAN, CYAN, VIOLET, VIOLET, CYAN, CYAN, VIOLET, VIOLET, VIOLET, VIOLET, CYAN, CYAN], VIOLET);
  const openOpacity = timed("opacity", [1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1], 0);
  const closedOpacity = timed("opacity", [0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0], 1);
  const timerScale = timed("scaleX", [0, 0, 0.02, 0.1, 0, 0, 0.02, 1, 1, 1, 0, 0], 1);
  const alertOpacity = timed("opacity", [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0], 1);

  // Small helper for the data pulses that travel along the connectors.
  const pulse = (x1: number, x2: number, delay: number) =>
    run ? (
      <motion.circle
        cy={MID}
        r={2.6}
        fill={CYAN}
        initial={{ cx: x1, opacity: 0 }}
        animate={{ cx: [x1, x2], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 0.9, delay, repeat: Infinity, repeatDelay: 0.3, ease: "easeInOut" }}
      />
    ) : null;

  const label = "fill-slate-500 font-mono text-[9px] uppercase tracking-wider";
  const small = "fill-slate-500 font-mono text-[8.5px]";

  return (
    <div ref={ref} className="mt-5">
      <svg
        viewBox={compact ? "0 0 250 272" : "0 0 440 132"}
        className="h-auto w-full"
        role="img"
        aria-label="How it works: a camera watches the driver's eyes, a VGG16 model classifies each eye as open or closed, a quick blink is ignored, and eyes that stay closed past a threshold trigger an alert."
      >
        {/* ---------- 1. camera frame with the driver's face ---------- */}
        <text x="0" y="10" className={label}>
          camera
        </text>
        <rect x="0.5" y="18.5" width="117" height="112" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" />
        {/* viewfinder corners */}
        {["M9 33 V27 H15", "M103 27 H109 V33", "M9 116 V122 H15", "M103 122 H109 V116"].map((d) => (
          <path key={d} d={d} fill="none" stroke={MUTED} strokeWidth="1.5" strokeLinecap="round" />
        ))}
        {/* head, hair and mouth */}
        <ellipse cx="59" cy="76" rx="27" ry="33" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
        <path d="M33 68 Q35 42 59 42 Q83 42 85 68" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
        <path d="M52 95 Q59 99 66 95" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
        {/* eyes: small ellipses that close to thin lines, each tracked by a detection box */}
        {[48, 70].map((cx) => (
          <g key={cx}>
            <motion.ellipse cx={cx} cy={74} rx={3.6} initial={{ ry: 3 }} {...eyeRy} fill="#e2e8f0" />
            <motion.rect
              x={cx - 7.5}
              y={67.5}
              width={15}
              height={13}
              rx={2}
              fill="none"
              strokeWidth={1.2}
              strokeDasharray="3 2"
              initial={{ stroke: CYAN }}
              {...boxStroke}
            />
          </g>
        ))}

        {/* ---------- connector: camera -> model ---------- */}
        <line x1="120" y1={MID} x2="150" y2={MID} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        {pulse(120, 150, 0)}

        {/* ---------- 2. VGG16: conv blocks that light up as frames pass through ---------- */}
        <text x="156" y="10" className={label}>
          vgg16
        </text>
        {[62, 52, 42, 32, 24].map((h, i) => (
          <motion.rect
            key={i}
            x={156 + i * 18}
            y={MID - h / 2}
            width={12}
            height={h}
            rx={3}
            fill={i < 3 ? CYAN : BLUE}
            initial={{ opacity: run ? 0.15 : 0.5 }}
            animate={run ? { opacity: [0.15, 0.85, 0.15] } : { opacity: 0.5 }}
            transition={run ? { duration: 1.2, delay: i * 0.14, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
          />
        ))}
        <text x="156" y="124" className={small}>
          {compact ? "→ open / closed" : "eye crop → open / closed"}
        </text>

        {/* ---------- connector: model -> output (side by side only) ---------- */}
        {!compact && (
          <>
            <line x1="250" y1={MID} x2="280" y2={MID} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            {pulse(250, 280, 0.5)}
          </>
        )}

        {/* ---------- 3. output: eye state, closed-eye timer, alert ---------- */}
        <g transform={compact ? "translate(-288 142)" : undefined}>
        <text x="288" y="10" className={label}>
          eye state
        </text>
        <motion.text x="288" y="36" className="font-mono text-[15px] font-bold" fill={CYAN} initial={{ opacity: 1 }} {...openOpacity}>
          OPEN
        </motion.text>
        <motion.text x="288" y="36" className="font-mono text-[15px] font-bold" fill={VIOLET} initial={{ opacity: 0 }} {...closedOpacity}>
          CLOSED
        </motion.text>

        <text x="288" y="58" className={small}>
          closed-eye timer
        </text>
        <rect x="288" y="64" width="148" height="7" rx="3.5" fill="rgba(255,255,255,0.06)" />
        <motion.rect
          x="288"
          y="64"
          width="148"
          height="7"
          rx="3.5"
          fill="url(#df-timer)"
          style={{ originX: 0 }}
          initial={{ scaleX: 0 }}
          {...timerScale}
        />
        {/* threshold tick */}
        <line x1="436" y1="60" x2="436" y2="75" stroke="#e2e8f0" strokeWidth="1.2" />
        <text x="288" y="86" className="fill-slate-500 font-mono text-[8.5px]">
          a blink resets it
        </text>
        <text x="436" y="86" textAnchor="end" className={small}>
          threshold
        </text>

        {/* alert badge */}
        <motion.g initial={{ opacity: 0 }} {...alertOpacity}>
          <rect x="288" y="98" width="148" height="30" rx="8" fill="rgba(122,137,152,0.18)" stroke={VIOLET} strokeWidth="1.2" />
          {/* bell */}
          <path
            d="M299 120 h13 M301.5 120 v-6 a4 4 0 0 1 8 0 v6 M304.5 122.5 a1.6 1.6 0 0 0 2.2 0"
            fill="none"
            stroke="#e4e8ec"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <text x="320" y="117" className="font-mono text-[11px] font-bold" fill="#f4f6f8">
            DROWSY · ALERT
          </text>
        </motion.g>

        </g>

        <defs>
          <linearGradient id="df-timer" x1="0" x2="1">
            <stop offset="0%" stopColor={CYAN} />
            <stop offset="100%" stopColor={VIOLET} />
          </linearGradient>
        </defs>
      </svg>
      <p className="mt-2 font-mono text-[10px] text-slate-600">↳ how it works · illustration, not a recording</p>
    </div>
  );
}
