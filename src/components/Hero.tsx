import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { education, profile, projects } from "../data/portfolio";
import MagneticButton from "./MagneticButton";
import { GithubIcon, LinkedinIcon } from "./Icons";

const EASE = [0.22, 1, 0.36, 1] as const;

// The fade sits on a full-width wrapper, not on the photo. On desktop the photo fills the left 52%
// and the fade is fully transparent from 50% onwards, so the photo's own edge (which browsers can
// draw a pixel past its box) lands where nothing shows: no line, no band. Two gradients are
// intersected: one across, one down.
const fadeAcross =
  "linear-gradient(to right, #000 0%, #000 18%, rgba(0,0,0,0.9) 23%, rgba(0,0,0,0.72) 28%, rgba(0,0,0,0.5) 33%, rgba(0,0,0,0.3) 38.5%, rgba(0,0,0,0.14) 42.5%, rgba(0,0,0,0.04) 46.5%, transparent 50%, transparent 100%)";
const fadeAcrossPhone = "linear-gradient(to right, #000, #000)";
const fadeDown =
  "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.85) 10%, #000 20%, #000 58%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,0.45) 81%, rgba(0,0,0,0.15) 89%, transparent 95%, transparent 100%)";
const maskFor = (across: string) => ({
  maskImage: `${across}, ${fadeDown}`,
  WebkitMaskImage: `${across}, ${fadeDown}`,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
});

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Parallax: the photo drifts slower than the text, and everything fades as you scroll away.
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const firstName = profile.name.split(" ").slice(-1)[0];
  // The main project gets a direct link to its live app
  const featured = projects.find((p) => p.featured);
  const featuredLive = featured?.links?.find((l) => l.kind === "live")?.href;
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen flex-col overflow-hidden lg:flex-row lg:items-center"
    >
      {/* Portrait: top of the page on phones, left half on desktop, fading into the background. */}
      <motion.div
        style={{ y: photoY, ...(isDesktop ? maskFor(fadeAcross) : maskFor(fadeAcrossPhone)) }}
        className="pointer-events-none relative h-[62svh] w-full shrink-0 lg:absolute lg:inset-0 lg:h-auto"
      >
        <motion.img
          src="/portrait.webp"
          alt={`Portrait of ${profile.name}`}
          width={912}
          height={1140}
          fetchPriority="high"
          initial={reduced ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
          className="h-full w-full object-cover object-[50%_18%] lg:w-[52%]"
        />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity }}
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto -mt-24 w-full max-w-6xl px-6 pb-20 lg:mt-0 lg:pb-0"
      >
        <div className="lg:ml-auto lg:w-[46%]">
          <motion.h1
            variants={item}
            className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m <span className="text-gradient">{firstName}.</span>
          </motion.h1>

          <motion.div variants={item} className="mt-6 flex items-center gap-3">
            <span className="h-px w-5 shrink-0 bg-white/15 sm:w-8" />
            <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:text-[11px] sm:tracking-[0.25em]">
              {education.degree}
            </span>
            <span className="h-px w-5 shrink-0 bg-white/15 sm:w-8" />
          </motion.div>

          <motion.p variants={item} className="mt-4 text-2xl font-semibold text-slate-200 md:text-3xl">
            {profile.role}
          </motion.p>

          <motion.p variants={item} className="mt-3 max-w-md text-base leading-relaxed text-slate-400 md:text-lg">
            {profile.punchline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton href="#projects">
              View Projects <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={profile.resume} variant="ghost" download>
              Resume <Download className="h-4 w-4" />
            </MagneticButton>
            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:-translate-y-1 hover:border-cyan-neon hover:text-cyan-neon hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
              >
                <GithubIcon />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:-translate-y-1 hover:border-violet-neon hover:text-violet-neon hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              >
                <LinkedinIcon />
              </a>
            </div>
          </motion.div>

          {featured && featuredLive && (
            <motion.a
              variants={item}
              href={featuredLive}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-400 transition hover:border-cyan-neon/50 hover:text-slate-200"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
              <span className="truncate">
                Featured: <span className="text-cyan-neon">{featured.title}</span>
                <span className="text-slate-600"> · </span>
                {featured.tagline.split(":")[0]}, live now
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>
          )}
        </div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-xs text-slate-500 md:flex"
      >
        scroll
        <ChevronDown className="h-4 w-4 text-cyan-neon" />
      </motion.a>
    </section>
  );
}
