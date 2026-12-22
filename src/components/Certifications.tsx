import { useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const TURN = Math.PI * 2;

/** A two-armed Archimedean spiral (r grows evenly with the angle), as SVG path data centred on 0,0. */
function spiralArm(phase: number, turns = 2.3, rMax = 470) {
  const steps = 260;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = phase + t * turns * TURN;
    const r = 14 + t * (rMax - 14);
    pts.push(`${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}
const ARMS = [spiralArm(0), spiralArm(Math.PI)];

/**
 * Keyframes that carry a card out from the grid's centre to its own slot along a spiral:
 * its distance from the centre grows from 0 to its final distance while its angle sweeps
 * the last 270° up to its final angle. Values are offsets from the slot (0,0 = settled).
 */
function spiralKeyframes(dx: number, dy: number) {
  const r1 = Math.hypot(dx, dy);
  const a1 = Math.atan2(dy, dx);
  const sweep = TURN * 0.75;
  const N = 28;
  const x: number[] = [];
  const y: number[] = [];
  for (let i = 0; i <= N; i++) {
    const t = 1 - Math.pow(1 - i / N, 2.4); // ease out: fast launch, gentle landing
    const r = r1 * t;
    const a = a1 - (1 - t) * sweep;
    x.push(r * Math.cos(a) - dx);
    y.push(r * Math.sin(a) - dy);
  }
  x[N] = 0; // land exactly on the slot, with no floating-point remainder
  y[N] = 0;
  return { x, y };
}

export default function Certifications() {
  const reduced = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inView = useInView(gridRef, { once: true, margin: "-120px" });
  // Each card's centre, relative to the grid's centre (measured, so it works at every breakpoint).
  const [offsets, setOffsets] = useState<{ dx: number; dy: number }[] | null>(null);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const measure = () => {
      const gw = grid.offsetWidth;
      const gh = grid.offsetHeight;
      setOffsets(
        cardRefs.current.map((el) =>
          el
            ? { dx: el.offsetLeft + el.offsetWidth / 2 - gw / 2, dy: el.offsetTop + el.offsetHeight / 2 - gh / 2 }
            : { dx: 0, dy: 0 },
        ),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(grid);
    return () => ro.disconnect();
  }, []);

  const play = inView && offsets !== null;

  return (
    <section id="certifications" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="05" label="certifications" title="Credentials" />

      <div className="relative">
        {/* The spiral: draws itself in, then turns slowly behind the cards. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 -inset-y-24 overflow-hidden"
          // Fades the spiral out before the box edges, so it never shows a cut-off line.
          style={{
            maskImage: "radial-gradient(ellipse 50% 50% at center, #000 45%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 50% 50% at center, #000 45%, transparent 100%)",
          }}
        >
          <div className="absolute left-1/2 top-1/2 h-[940px] w-[940px] -translate-x-1/2 -translate-y-1/2">
            <svg
              viewBox="-480 -480 960 960"
              className={`h-full w-full opacity-40 ${reduced ? "" : "animate-[spin_90s_linear_infinite]"}`}
            >
              <defs>
                <linearGradient id="cert-spiral" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="50%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
                <radialGradient id="cert-core">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle r="60" fill="url(#cert-core)" opacity="0.5" />
              {ARMS.map((d, i) => (
                <g key={i}>
                  <motion.path
                    id={`cert-arm-${i}`}
                    d={d}
                    fill="none"
                    stroke="url(#cert-spiral)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={reduced ? false : { pathLength: 0 }}
                    animate={inView || reduced ? { pathLength: 1 } : undefined}
                    transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* A spark travelling outwards along each arm. */}
                  {!reduced && inView && (
                    <circle r="3.5" fill={i ? "#a855f7" : "#22d3ee"}>
                      <animateMotion dur="7s" begin={`${1.2 + i * 3.5}s`} repeatCount="indefinite">
                        <mpath href={`#cert-arm-${i}`} />
                      </animateMotion>
                    </circle>
                  )}
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div ref={gridRef} className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => {
            const content = (
              <>
                <div className="rounded-lg bg-violet-neon/10 p-2.5 text-violet-neon transition duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:bg-cyan-neon/10 group-hover:text-cyan-neon">
                  <Award className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs text-cyan-neon">{c.issuer}</p>
                  <p className="mt-1 font-medium text-white">{c.name}</p>
                </div>
                {c.link && (
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-neon" />
                )}
              </>
            );
            const cls =
              "glass group flex h-full items-start gap-4 rounded-2xl p-5 transition duration-500 hover:-translate-y-1 hover:border-cyan-neon/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]";
            const o = offsets?.[i];
            const path = o ? spiralKeyframes(o.dx, o.dy) : null;
            return (
              <motion.div
                key={c.name}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                initial={reduced ? false : { opacity: 0, scale: 0.35, rotate: -90 }}
                animate={
                  reduced
                    ? undefined
                    : play && path
                      ? {
                          x: path.x,
                          y: path.y,
                          rotate: path.x.map((_, k, arr) => -90 * Math.pow(1 - k / (arr.length - 1), 2)),
                          scale: path.x.map((_, k, arr) => 0.35 + 0.65 * (1 - Math.pow(1 - k / (arr.length - 1), 2))),
                          opacity: path.x.map((_, k) => (k === 0 ? 0 : k < 5 ? k / 5 : 1)),
                        }
                      : undefined
                }
                transition={{ duration: 1.5, ease: "linear", delay: 0.35 + i * 0.16 }}
                className="relative"
              >
                {c.link ? (
                  <a href={c.link} target="_blank" rel="noreferrer" className={cls} aria-label={`${c.issuer} ${c.name} certificate`}>
                    {content}
                  </a>
                ) : (
                  <div className={cls}>{content}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
