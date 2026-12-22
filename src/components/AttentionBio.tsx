import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

export type Tone = "cyan" | "violet" | "blue" | "white" | "soft";
/** A plain run of text, or a key phrase that lights up and can be linked to other phrases. */
export type Seg = string | { id: string; text: string; tone: Tone };
export type Link = { from: string; to: string; tone: Tone };

const TONE_CLASS: Record<Tone, string> = {
  cyan: "text-cyan-neon [text-shadow:0_0_14px_rgba(237,241,245,0.45)]",
  violet: "text-violet-neon [text-shadow:0_0_14px_rgba(122,137,152,0.45)]",
  blue: "text-blue-neon [text-shadow:0_0_14px_rgba(176,186,197,0.45)]",
  white: "text-white",
  soft: "text-slate-200",
};
const TONE_RGB: Record<Tone, string> = {
  cyan: "237,241,245",
  violet: "122,137,152",
  blue: "176,186,197",
  white: "226,232,240",
  soft: "148,163,184",
};

type Part = { space: string } | { word: string; i: number };
type Arc = { key: string; d: string; a: [number, number]; b: [number, number]; link: Link };

/**
 * Bio text that is "read" like a transformer reads it: words light up as you scroll,
 * key phrases glow, and faint attention arcs link related phrases. Hover a phrase to see its links.
 */
export default function AttentionBio({ paragraphs, links }: { paragraphs: Seg[][]; links: Link[] }) {
  const reduced = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const anchors = useRef<Record<string, HTMLSpanElement | null>>({});

  // Split everything into words, numbered in reading order.
  const { blocks, total, anchorEnd } = useMemo(() => {
    let idx = 0;
    const anchorEnd: Record<string, number> = {};
    const blocks = paragraphs.map((p) =>
      p.map((seg) => {
        const text = typeof seg === "string" ? seg : seg.text;
        const parts: Part[] = text
          .split(/(\s+)/)
          .filter(Boolean)
          .map((t) => (/^\s+$/.test(t) ? { space: t } : { word: t, i: idx++ }));
        if (typeof seg !== "string") anchorEnd[seg.id] = idx - 1;
        return { seg, parts };
      }),
    );
    return { blocks, total: idx, anchorEnd };
  }, [paragraphs]);

  // Scroll → how many words have been read.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const [read, setRead] = useState(reduced ? total : 0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!reduced) setRead(Math.round(Math.min(1, Math.max(0, p)) * total));
  });
  useEffect(() => {
    setRead(reduced ? total : Math.round(scrollYProgress.get() * total));
  }, [reduced, total, scrollYProgress]);

  const [hover, setHover] = useState<string | null>(null);
  const reached = (id: string) => read > anchorEnd[id];

  // Measure where each linked phrase starts, and build the arcs above the text.
  const [arcs, setArcs] = useState<Arc[]>([]);
  useLayoutEffect(() => {
    const box = ref.current!;
    const measure = () => {
      const base = box.getBoundingClientRect();
      const top = (id: string): [number, number] | null => {
        const r = anchors.current[id]?.getClientRects()[0];
        return r ? [r.left - base.left + r.width / 2, r.top - base.top + 3] : null;
      };
      setArcs(
        links.flatMap((link) => {
          const a = top(link.from);
          const b = top(link.to);
          if (!a || !b) return [];
          const lift = 14 + Math.min(34, Math.abs(b[0] - a[0]) * 0.08);
          const d = `M${a[0]} ${a[1]} C${a[0]} ${a[1] - lift} ${b[0]} ${b[1] - lift} ${b[0]} ${b[1]}`;
          return [{ key: `${link.from}-${link.to}`, d, a, b, link }];
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [links]);

  const partnerOf = (id: string) =>
    hover !== null && links.some((l) => (l.from === hover && l.to === id) || (l.to === hover && l.from === id));

  return (
    <div ref={ref} className="relative">
      {/* attention arcs */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        {arcs.map(({ key, d, a, b, link }) => {
          const on = reached(link.from) && reached(link.to);
          const lit = hover !== null && (hover === link.from || hover === link.to);
          const dim = hover !== null && !lit;
          const rgb = TONE_RGB[link.tone];
          return (
            <g key={key} style={{ transition: "opacity 0.3s", opacity: on ? (dim ? 0.15 : 1) : 0 }}>
              <motion.path
                d={d}
                fill="none"
                stroke={`rgba(${rgb},${lit ? 0.95 : 0.4})`}
                strokeWidth={lit ? 1.6 : 1}
                strokeDasharray={lit ? undefined : "3 4"}
                initial={reduced ? false : { pathLength: 0 }}
                animate={on ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
              <circle cx={a[0]} cy={a[1]} r={lit ? 2.6 : 1.8} fill={`rgb(${rgb})`} />
              <circle cx={b[0]} cy={b[1]} r={lit ? 2.6 : 1.8} fill={`rgb(${rgb})`} />
            </g>
          );
        })}
      </svg>

      <div className="relative space-y-5 text-lg leading-[1.95] text-slate-400">
        {blocks.map((block, pi) => (
          <p key={pi}>
            {block.map(({ seg, parts }, si) => {
              const words = parts.map((p, k) => {
                if ("space" in p) return p.space;
                const isRead = p.i < read;
                const isHead = !reduced && p.i === read - 1 && read < total;
                return (
                  <span
                    key={k}
                    className={`transition-colors duration-500 ${isRead ? "" : "text-slate-600"} ${
                      isHead ? "rounded-sm bg-cyan-neon/15 text-white" : ""
                    }`}
                  >
                    {p.word}
                  </span>
                );
              });
              if (typeof seg === "string") return <span key={si}>{words}</span>;
              const lit = reached(seg.id);
              const linked = links.some((l) => l.from === seg.id || l.to === seg.id);
              return (
                <span
                  key={si}
                  ref={(el) => {
                    anchors.current[seg.id] = el;
                  }}
                  onMouseEnter={linked ? () => setHover(seg.id) : undefined}
                  onMouseLeave={linked ? () => setHover(null) : undefined}
                  onClick={linked ? () => setHover((h) => (h === seg.id ? null : seg.id)) : undefined}
                  data-cursor={linked ? "hover" : undefined}
                  className={`rounded transition-[color,background-color,text-shadow] duration-500 ${
                    lit ? TONE_CLASS[seg.tone] : ""
                  } ${hover === seg.id || partnerOf(seg.id) ? "bg-white/[0.06]" : ""}`}
                >
                  {words}
                </span>
              );
            })}
          </p>
        ))}
      </div>

      <p className="relative mt-4 font-mono text-[11px] text-slate-600">
        <span className="text-cyan-neon">↳</span> self-attention over my bio · hover or tap a highlighted phrase to see what it
        attends to
      </p>
    </div>
  );
}
