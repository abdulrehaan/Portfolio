import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useNavigate } from "react-router";

type Props = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "ghost";
  download?: boolean;
  external?: boolean;
};

/** A link-button that is pulled toward the cursor while hovered. */
export default function MagneticButton({ children, href, variant = "primary", download, external }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const navigate = useNavigate();
  // A link to another page of the site ("/projects") changes page without reloading
  const internal = href.startsWith("/") && !download && !external;
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-cyan-neon to-violet-neon text-void font-semibold shadow-[0_0_30px_rgba(52,211,153,0.17)] hover:shadow-[0_0_45px_rgba(167,243,208,0.3)]"
      : "border border-cyan-neon/40 text-cyan-neon hover:bg-cyan-neon/10 hover:border-cyan-neon";

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onClick={
        internal
          ? (e: MouseEvent) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              navigate(href);
            }
          : undefined
      }
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x, y }}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm transition-[box-shadow,background-color,border-color] duration-300 ${styles}`}
    >
      {children}
    </motion.a>
  );
}
