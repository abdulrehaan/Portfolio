import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { skillGroups } from "../data/portfolio";

// One colour per skill group, sampled from the site's cyan -> blue -> violet theme.
const GROUP_COLORS: [number, number, number][] = [
  [237, 241, 245],
  [208, 215, 222],
  [176, 186, 197],
  [150, 163, 176],
  [122, 137, 152],
  [108, 122, 137],
];
const rgba = (c: number[], a: number) => `rgb(${c[0]} ${c[1]} ${c[2]} / ${a})`;

const SANS = '"Space Grotesk", system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';
const STEP_MS = 1000 / 60;
const OPEN_SECONDS = 1.6; // how long the web takes to fully spread out
const MOBILE_BELOW = 700; // panel width (px) under which the phone layout is used
// Open the web on its own shortly after it scrolls into view, so every visitor sees the
// skills without clicking. The short delay lets them watch the burst. 0 = click only.
const AUTO_OPEN_MS = 700;

type Pt = { x: number; y: number };
type Hub = Pt & { title: string; lx: number; ly: number; align: CanvasTextAlign };
type SkillNode = Pt & {
  group: number;
  index: number; // position within its group
  order: number; // position across all skills, for the stagger
  label: string;
  lx: number;
  ly: number;
  align: CanvasTextAlign;
  width: number;
  seed: number;
};
type Layout = { mobile: boolean; core: Pt & { r: number }; hubs: Hub[]; skills: SkillNode[]; listTop: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: number[] };
type Pulse = { skill: number; t: number; speed: number };
type Orbiter = { angle: number; radius: number; speed: number; color: number[] };

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Ease-out with a small overshoot, so threads "snap" into place like a fired web. */
const easeOutBack = (x: number) => {
  const c1 = 1.1;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

function computeLayout(ctx: CanvasRenderingContext2D, w: number, h: number): Layout {
  const mobile = w < MOBILE_BELOW;
  ctx.font = `500 13px ${SANS}`;
  const hubs: Hub[] = [];
  const skills: SkillNode[] = [];
  let order = 0;

  if (!mobile) {
    // Desktop: three groups on each side of the core, skills fanning outward in arcs
    const core = { x: w / 2, y: h / 2, r: 30 };
    const rowGap = Math.min(h * 0.31, 175);
    const spacing = 26;
    const pad = 16;
    skillGroups.forEach((group, g) => {
      const side = g % 2 === 0 ? -1 : 1;
      const row = Math.floor(g / 2);
      const hubX = core.x + side * w * 0.17 * (row === 1 ? 1.12 : 1);
      const hubY = core.y + (row - 1) * rowGap;
      hubs.push({ x: hubX, y: hubY, title: group.title.toUpperCase(), lx: hubX, ly: hubY - 17, align: "center" });

      const widths = group.skills.map((s) => ctx.measureText(s).width);
      const labelW = Math.max(...widths);
      const reach = Math.min(w * 0.17, 190);
      const baseX =
        side > 0 ? Math.min(hubX + reach, w - pad - labelW - 12) : Math.max(hubX - reach, pad + labelW + 12);
      const n = group.skills.length;
      group.skills.forEach((label, i) => {
        const dy = (i - (n - 1) / 2) * spacing;
        const x = baseX - (side * dy * dy) / 350; // bend the column into an arc
        const y = hubY + dy;
        skills.push({
          x,
          y,
          group: g,
          index: i,
          order: order++,
          label,
          lx: x + side * 10,
          ly: y,
          align: side > 0 ? "left" : "right",
          width: widths[i],
          seed: Math.random() * Math.PI * 2,
        });
      });
    });
    return { mobile, core, hubs, skills, listTop: 0 };
  }

  // Phone: the six groups ring the core; the chosen group's skills drop into a list below
  const core = { x: w / 2, y: 150, r: 26 };
  const ring = Math.min(118, w * 0.31);
  skillGroups.forEach((group, g) => {
    const a = -Math.PI / 2 + (g * Math.PI) / 3;
    const x = core.x + Math.cos(a) * ring;
    const y = core.y + Math.sin(a) * ring;
    const cos = Math.cos(a);
    hubs.push({
      x,
      y,
      title: group.short,
      lx: x + cos * 16,
      ly: y + Math.sin(a) * 18,
      align: cos > 0.3 ? "left" : cos < -0.3 ? "right" : "center",
    });
  });
  const listTop = core.y + ring + 64;
  const cols = [w * 0.27, w * 0.73];
  skillGroups.forEach((group, g) => {
    group.skills.forEach((label, i) => {
      const x = cols[i % 2];
      const y = listTop + Math.floor(i / 2) * 50;
      skills.push({
        x,
        y,
        group: g,
        index: i,
        order: order++,
        label,
        lx: x,
        ly: y + 17,
        align: "center",
        width: ctx.measureText(label).width,
        seed: Math.random() * Math.PI * 2,
      });
    });
  });
  return { mobile, core, hubs, skills, listTop };
}

/** Point on a quadratic curve from a to b that sags sideways by `sag` px. */
function curvePoint(a: Pt, b: Pt, sag: number, t: number): Pt {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const cx = mx + (-(b.y - a.y) / len) * sag;
  const cy = my + ((b.x - a.x) / len) * sag;
  const u = 1 - t;
  return { x: u * u * a.x + 2 * u * t * cx + t * t * b.x, y: u * u * a.y + 2 * u * t * cy + t * t * b.y };
}

type Props = { className?: string };

/**
 * The Skills "neural web": a glowing core that, when clicked, fires threads out to
 * every skill group and then to each skill, with sparks and data pulses along the web.
 */
export default function SkillWeb({ className }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const toggleRef = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [core, setCore] = useState({ x: 0, y: 0, r: 0 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d")!;

    let width = 0;
    let height = 0;
    let layout: Layout = { mobile: false, core: { x: 0, y: 0, r: 0 }, hubs: [], skills: [], listTop: 0 };
    let isOpen = false;
    let p = 0; // 0 = collapsed, 1 = fully open
    let selected: number | null = null; // phone layout: the group whose skills are shown
    let q = 0; // phone layout: how far the selected group's skills have spread
    let hovered: { kind: "skill" | "hub" | "core"; index: number } | null = null;
    let sparks: Spark[] = [];
    let pulses: Pulse[] = [];
    let orbiters: Orbiter[] = [];
    let time = 0;
    let visible = false;
    let frame = 0;
    let interacted = false;
    let autoTimer = 0;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout = computeLayout(ctx, width, height);
      setCore({ ...layout.core });
      orbiters = Array.from({ length: layout.mobile ? 60 : 100 }, (_, i) => ({
        angle: Math.random() * Math.PI * 2,
        radius: layout.core.r + 8 + Math.random() * (layout.mobile ? 22 : 34),
        speed: (0.004 + Math.random() * 0.01) * (i % 2 ? 1 : -1),
        color: GROUP_COLORS[i % GROUP_COLORS.length],
      }));
    };

    // ---- progress of each piece of the web ----
    const hubProgress = (g: number) => easeOutBack(clamp01((p - g * 0.03) / 0.4));
    const skillProgress = (s: SkillNode) => {
      if (layout.mobile) {
        if (s.group !== selected) return 0;
        return easeOutBack(clamp01((q - s.index * 0.06) / 0.5)) * clamp01(p * 2 - 1);
      }
      const delay = 0.3 + (s.order / layout.skills.length) * 0.25;
      return easeOutBack(clamp01((p - delay) / 0.4));
    };
    const wobble = (seed: number) => ({
      x: Math.sin(time * 0.8 + seed) * 2,
      y: Math.cos(time * 0.7 + seed) * 2,
    });
    const hubPos = (g: number): Pt => {
      const h = layout.hubs[g];
      const t = hubProgress(g);
      const w = wobble(g * 1.7);
      return { x: lerp(layout.core.x, h.x, t) + w.x * t, y: lerp(layout.core.y, h.y, t) + w.y * t };
    };
    const skillPos = (s: SkillNode): Pt => {
      const from = hubPos(s.group);
      const t = skillProgress(s);
      const w = wobble(s.seed);
      return { x: lerp(from.x, s.x, t) + w.x * t, y: lerp(from.y, s.y, t) + w.y * t };
    };
    const sagFor = (seed: number, len: number) => (reduced ? len * 0.05 : len * 0.07 * Math.sin(time * 0.9 + seed));

    // ---- actions ----
    const burst = (x: number, y: number, count: number, aimAtHubs: boolean) => {
      if (reduced) return;
      for (let i = 0; i < count; i++) {
        const g = Math.floor(Math.random() * GROUP_COLORS.length);
        let angle = Math.random() * Math.PI * 2;
        if (aimAtHubs) {
          const hub = layout.hubs[g];
          angle = Math.atan2(hub.y - y, hub.x - x) + (Math.random() - 0.5) * 0.6;
        }
        const speed = 3 + Math.random() * 9;
        const max = 40 + Math.random() * 50;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: max,
          max,
          color: GROUP_COLORS[g],
        });
      }
    };
    const setOpenState = (next: boolean) => {
      isOpen = next;
      setOpen(next);
      if (next) burst(layout.core.x, layout.core.y, layout.mobile ? 160 : 280, true);
      else selected = null;
      if (reduced) {
        p = next ? 1 : 0;
        q = 1;
      }
      kick();
    };
    const select = (g: number) => {
      if (selected === g) return;
      selected = g;
      q = reduced ? 1 : 0;
      const h = hubPos(g);
      burst(h.x, h.y, 50, false);
      kick();
    };
    toggleRef.current = () => {
      interacted = true;
      setOpenState(!isOpen);
    };

    // ---- simulation ----
    const step = () => {
      time += STEP_MS / 1000;
      const rate = STEP_MS / 1000 / OPEN_SECONDS;
      if (isOpen) p = Math.min(1, p + rate);
      else p = Math.max(0, p - rate * 1.6); // collapsing is a little quicker
      if (selected !== null) q = Math.min(1, q + rate * 1.8);

      for (const o of orbiters) o.angle += o.speed;
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.95;
        s.vy *= 0.95;
        s.life--;
      }
      sparks = sparks.filter((s) => s.life > 0);

      // Data pulses travel core -> group -> skill once the web is open
      if (p > 0.95) {
        const visibleSkills = layout.skills.filter((s) => skillProgress(s) > 0.95);
        if (visibleSkills.length && Math.random() < (layout.mobile ? 0.18 : 0.35)) {
          const s = visibleSkills[Math.floor(Math.random() * visibleSkills.length)];
          pulses.push({ skill: layout.skills.indexOf(s), t: 0, speed: 0.018 + Math.random() * 0.014 });
        }
      }
      for (const pl of pulses) pl.t += pl.speed;
      pulses = pulses.filter((pl) => pl.t < 2 && p > 0.5);
    };

    // ---- drawing ----
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const { core: c, hubs, skills, mobile } = layout;
      const hv = hovered;
      const isLit = (group: number, skillIndex: number | null) => {
        if (!hv || hv.kind === "core") return null; // nothing focused
        if (hv.kind === "hub") return hv.index === group;
        return skillIndex !== null ? hv.index === skillIndex : skills[hv.index].group === group;
      };

      ctx.lineCap = "round";
      // Threads: core -> hubs
      hubs.forEach((_, g) => {
        const t = hubProgress(g);
        if (t <= 0.001) return;
        const lit = isLit(g, null);
        const a = { x: c.x, y: c.y };
        const b = hubPos(g);
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        ctx.strokeStyle = rgba(GROUP_COLORS[g], lit ? 0.9 : lit === false ? 0.15 : 0.45);
        ctx.lineWidth = lit ? 2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        const sag = sagFor(g, len);
        const mid = curvePoint(a, b, sag, 0.5);
        // Control point that makes the curve pass through `mid`
        ctx.quadraticCurveTo(2 * mid.x - (a.x + b.x) / 2, 2 * mid.y - (a.y + b.y) / 2, b.x, b.y);
        ctx.stroke();
      });
      // Threads: hubs -> skills
      skills.forEach((s, i) => {
        const t = skillProgress(s);
        if (t <= 0.001) return;
        const lit = isLit(s.group, i);
        const a = hubPos(s.group);
        const b = skillPos(s);
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        ctx.strokeStyle = rgba(GROUP_COLORS[s.group], lit ? 0.85 : lit === false ? 0.1 : 0.3);
        ctx.lineWidth = lit ? 1.6 : 1;
        const mid = curvePoint(a, b, sagFor(s.seed, len) * 0.6, 0.5);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(2 * mid.x - (a.x + b.x) / 2, 2 * mid.y - (a.y + b.y) / 2, b.x, b.y);
        ctx.stroke();
      });

      // Glowing bits: orbiters, sparks and pulses, drawn additively
      ctx.globalCompositeOperation = "lighter";
      for (const o of orbiters) {
        ctx.fillStyle = rgba(o.color, 0.7);
        const x = c.x + Math.cos(o.angle) * o.radius;
        const y = c.y + Math.sin(o.angle) * o.radius * 0.9;
        ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8);
      }
      for (const s of sparks) {
        ctx.fillStyle = rgba(s.color, s.life / s.max);
        ctx.fillRect(s.x - 1.2, s.y - 1.2, 2.4, 2.4);
      }
      for (const pl of pulses) {
        const s = skills[pl.skill];
        const hub = hubPos(s.group);
        const pt =
          pl.t < 1
            ? curvePoint({ x: c.x, y: c.y }, hub, sagFor(s.group, Math.hypot(hub.x - c.x, hub.y - c.y)), pl.t)
            : curvePoint(hub, skillPos(s), sagFor(s.seed, Math.hypot(s.x - hub.x, s.y - hub.y)) * 0.6, pl.t - 1);
        const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 6);
        g.addColorStop(0, rgba(GROUP_COLORS[s.group], 0.9));
        g.addColorStop(1, rgba(GROUP_COLORS[s.group], 0));
        ctx.fillStyle = g;
        ctx.fillRect(pt.x - 6, pt.y - 6, 12, 12);
      }
      ctx.globalCompositeOperation = "source-over";

      // Skill nodes and labels
      ctx.textBaseline = "middle";
      ctx.font = `500 13px ${SANS}`;
      skills.forEach((s, i) => {
        const t = skillProgress(s);
        if (t <= 0.001) return;
        const lit = isLit(s.group, i);
        const pos = skillPos(s);
        const color = GROUP_COLORS[s.group];
        ctx.fillStyle = rgba(color, lit === false ? 0.35 : 1);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, lit ? 4 : 3, 0, Math.PI * 2);
        ctx.fill();
        if (lit) {
          ctx.strokeStyle = rgba(color, 0.5);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
          ctx.stroke();
        }
        const alpha = clamp01((t - 0.6) / 0.4);
        if (alpha <= 0) return;
        ctx.textAlign = s.align;
        ctx.fillStyle = lit
          ? `rgb(255 255 255 / ${alpha})`
          : lit === false
            ? `rgb(148 163 184 / ${alpha * 0.45})`
            : `rgb(203 213 225 / ${alpha})`;
        ctx.fillText(s.label, pos.x + (s.lx - s.x), pos.y + (s.ly - s.y));
      });

      // Group hubs and their titles
      hubs.forEach((h, g) => {
        const t = hubProgress(g);
        if (t <= 0.001) return;
        const lit = isLit(g, null) || (mobile && selected === g);
        const pos = hubPos(g);
        const color = GROUP_COLORS[g];
        const glow = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 22);
        glow.addColorStop(0, rgba(color, lit ? 0.45 : 0.25));
        glow.addColorStop(1, rgba(color, 0));
        ctx.fillStyle = glow;
        ctx.fillRect(pos.x - 22, pos.y - 22, 44, 44);
        ctx.fillStyle = "#0d0e10";
        ctx.strokeStyle = rgba(color, 1);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, mobile ? 8 : 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = rgba(color, 1);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, mobile ? 3 : 2.2, 0, Math.PI * 2);
        ctx.fill();

        const alpha = clamp01((t - 0.5) / 0.5);
        if (alpha <= 0) return;
        ctx.font = `600 ${mobile ? 12 : 11}px ${MONO}`;
        ctx.textAlign = h.align;
        const tx = pos.x + (h.lx - h.x);
        const ty = pos.y + (h.ly - h.y);
        const tw = ctx.measureText(h.title).width;
        const x0 = h.align === "left" ? tx : h.align === "right" ? tx - tw : tx - tw / 2;
        // Dark backing so threads passing behind don't cut through the title
        ctx.fillStyle = `rgb(12 13 15 / ${0.85 * alpha})`;
        ctx.beginPath();
        ctx.roundRect(x0 - 6, ty - 9, tw + 12, 18, 4);
        ctx.fill();
        const light = color.map((v) => Math.round(v + (255 - v) * 0.35));
        ctx.fillStyle = rgba(light, alpha * (lit === false ? 0.45 : 1));
        ctx.fillText(h.title, tx, ty);
      });

      // The core
      const coreHover = hv?.kind === "core";
      const pulse = 1 + Math.sin(time * 2.4) * (isOpen ? 0.03 : 0.07);
      const r = c.r * pulse;
      const glow = ctx.createRadialGradient(c.x, c.y, r * 0.4, c.x, c.y, r * 3.2);
      glow.addColorStop(0, `rgb(237 241 245 / ${coreHover ? 0.45 : 0.3})`);
      glow.addColorStop(0.5, `rgb(122 137 152 / ${coreHover ? 0.18 : 0.1})`);
      glow.addColorStop(1, "rgb(122 137 152 / 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * 3.2, 0, Math.PI * 2);
      ctx.fill();
      const ring = ctx.createLinearGradient(c.x - r, c.y - r, c.x + r, c.y + r);
      ring.addColorStop(0, "#edf1f5");
      ring.addColorStop(1, "#7a8998");
      ctx.fillStyle = "#0d0e10";
      ctx.strokeStyle = ring;
      ctx.lineWidth = coreHover ? 2.2 : 1.6;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = "#e2e8f0";
      ctx.font = `600 ${mobile ? 9 : 10}px ${MONO}`;
      ctx.fillText("SKILLS", c.x, c.y + 0.5);
      ctx.font = `400 11px ${MONO}`;
      ctx.fillStyle = isOpen ? "rgb(100 116 139 / 0.7)" : "rgb(148 163 184 / 0.9)";
      const hint = isOpen ? (mobile ? "" : "click to collapse") : mobile ? "tap to expand" : "click to expand";
      if (hint) ctx.fillText(hint, c.x, c.y + c.r * 3.2 + (mobile ? -8 : 6));

      // Phone: prompt to pick a group
      if (mobile && isOpen && p > 0.9 && selected === null) {
        ctx.fillStyle = "rgb(148 163 184 / 0.8)";
        ctx.fillText("tap a group to see its skills", c.x, layout.listTop + 40);
      }
    };

    // ---- loop: fixed 60 Hz steps, catching up on slow devices ----
    let last = 0;
    let carry = 0;
    const loop = (now: number) => {
      if (!reduced) {
        carry += last ? Math.min(now - last, STEP_MS * 8) : STEP_MS;
        last = now;
        while (carry >= STEP_MS) {
          step();
          carry -= STEP_MS;
        }
      }
      draw();
      if (visible && !reduced) {
        frame = requestAnimationFrame(loop);
      } else {
        frame = 0;
        last = 0;
      }
    };
    /** Make sure a frame is coming (in reduced motion, draw just once). */
    function kick() {
      if (!frame) frame = requestAnimationFrame(loop);
    }

    // ---- pointer ----
    const toLocal = (e: PointerEvent): Pt => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const hitTest = (pt: Pt): typeof hovered => {
      const c = layout.core;
      if (Math.hypot(pt.x - c.x, pt.y - c.y) < c.r * 1.5) return { kind: "core", index: 0 };
      if (p < 0.5) return null;
      for (let i = 0; i < layout.skills.length; i++) {
        const s = layout.skills[i];
        if (skillProgress(s) < 0.8) continue;
        const pos = skillPos(s);
        const lx = pos.x + (s.lx - s.x);
        const ly = pos.y + (s.ly - s.y);
        const x0 = s.align === "left" ? lx : s.align === "right" ? lx - s.width : lx - s.width / 2;
        const inLabel = pt.x >= x0 - 4 && pt.x <= x0 + s.width + 4 && Math.abs(pt.y - ly) < 11;
        if (inLabel || Math.hypot(pt.x - pos.x, pt.y - pos.y) < 12) return { kind: "skill", index: i };
      }
      for (let g = 0; g < layout.hubs.length; g++) {
        const pos = hubPos(g);
        if (Math.hypot(pt.x - pos.x, pt.y - pos.y) < (layout.mobile ? 34 : 18)) return { kind: "hub", index: g };
      }
      return null;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const next = hitTest(toLocal(e));
      if (next?.kind !== hovered?.kind || next?.index !== hovered?.index) {
        hovered = next;
        kick();
      }
    };
    const onLeave = () => {
      hovered = null;
      kick();
    };
    const onDown = (e: PointerEvent) => {
      interacted = true;
      const pt = toLocal(e);
      const hit = hitTest(pt);
      if (!isOpen) {
        setOpenState(true); // any click on the collapsed panel fires the web
        return;
      }
      if (hit?.kind === "core") {
        setOpenState(false);
        return;
      }
      if (layout.mobile && hit?.kind === "hub") {
        select(hit.index);
        return;
      }
      burst(pt.x, pt.y, 40, false); // a little spark wherever you click
      kick();
    };

    // ---- setup ----
    resize();
    kick();
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      resize(); // re-measure labels with the real font
      kick();
    });

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        visible = entry.isIntersecting;
        if (visible) kick();
        if (AUTO_OPEN_MS && !autoTimer && entry.intersectionRatio >= 0.4) {
          autoTimer = window.setTimeout(() => {
            if (!interacted && !isOpen) setOpenState(true);
          }, AUTO_OPEN_MS);
        }
      },
      { threshold: [0, 0.4] },
    );
    io.observe(wrap);

    let lastW = width;
    let lastH = height;
    const ro = new ResizeObserver(() => {
      const r = wrap.getBoundingClientRect();
      if (Math.round(r.width) === lastW && Math.round(r.height) === lastH) return;
      lastW = Math.round(r.width);
      lastH = Math.round(r.height);
      resize();
      kick();
    });
    ro.observe(wrap);

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(autoTimer);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, [reduced]);

  return (
    <div ref={wrapRef} className={`relative ${className ?? ""}`} data-cursor="hover">
      <canvas ref={canvasRef} className="block h-full w-full touch-manipulation" aria-hidden="true" />
      {/* Keyboard control for the core. Mouse and touch go to the canvas underneath. */}
      <button
        type="button"
        onClick={() => toggleRef.current()}
        aria-expanded={open}
        aria-label={open ? "Collapse the skills web" : "Expand the skills web"}
        className="pointer-events-none absolute rounded-full outline-none focus-visible:ring-2 focus-visible:ring-cyan-neon"
        style={{ left: core.x - core.r, top: core.y - core.r, width: core.r * 2, height: core.r * 2 }}
      />
    </div>
  );
}
