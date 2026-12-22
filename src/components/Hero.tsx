import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { profile } from "../data/portfolio";
import MagneticButton from "./MagneticButton";
import { GithubIcon, LinkedinIcon } from "./Icons";

const NeuralScene = lazy(() => import("./NeuralScene"));

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

/** Cycles through taglines with a "decoding" scramble effect. */
function DecodingText({ words }: { words: string[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2800);
    return () => clearInterval(id);
  }, [words.length]);

  useEffect(() => {
    const target = words[index];
    if (reduced) {
      setText(target);
      return;
    }
    let frame = 0;
    const total = 18;
    const id = setInterval(() => {
      frame++;
      const revealed = Math.floor((frame / total) * target.length);
      setText(
        target
          .split("")
          .map((ch, i) => (i < revealed || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (frame >= total) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [index, words, reduced]);

  return <span className="caret">{text}</span>;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Parallax: background drifts slower than content, content fades as you scroll away
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="top" ref={ref} className="relative flex min-h-screen items-center overflow-hidden">
      <motion.div style={{ y: sceneY }} className="absolute inset-0 -z-0">
        {!reduced && (
          <Suspense fallback={null}>
            <NeuralScene />
          </Suspense>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void/30 to-void" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity }}
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-24"
      >
        <motion.div
          variants={item}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-neon/30 bg-cyan-neon/5 px-4 py-1.5 font-mono text-xs text-cyan-neon"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          system.status = "open to opportunities"
        </motion.div>

        <motion.p variants={item} className="font-mono text-cyan-neon">
          &gt; Hello, world. I&apos;m
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-3 text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {profile.name.split(" ").slice(0, -1).join(" ")}{" "}
          <span className="text-gradient">{profile.name.split(" ").slice(-1)}</span>
        </motion.h1>

        <motion.h2 variants={item} className="mt-6 font-mono text-2xl text-slate-300 md:text-3xl">
          <DecodingText words={profile.taglines} />
        </motion.h2>

        <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          {profile.summary}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton href="#projects">
            View Projects <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href={profile.resume} variant="ghost" download>
            Download Resume <Download className="h-4 w-4" />
          </MagneticButton>
          <div className="ml-2 flex items-center gap-3">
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
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 font-mono text-xs text-slate-500"
      >
        scroll
        <ChevronDown className="h-4 w-4 text-cyan-neon" />
      </motion.a>
    </section>
  );
}
