import { GraduationCap } from "lucide-react";
import { education, profile, stats } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Counter from "./Counter";
import StatViz from "./StatViz";
import AttentionBio, { type Link, type Seg } from "./AttentionBio";
import AboutMore from "./AboutMore";

// The bio, with key phrases marked so they light up and can be linked.
const BIO: Seg[][] = [
  [
    "I'm ",
    { id: "name", text: profile.name, tone: "white" },
    ", an ",
    { id: "ai", text: "AI engineer", tone: "soft" },
    " with a B.Tech in Artificial Intelligence. I like the whole lifecycle of an ML system: cleaning messy data, training and tuning models, and wrapping them in something people can use.",
  ],
  [
    "My work spans ",
    { id: "cv", text: "computer vision", tone: "cyan" },
    " (",
    { id: "cvTools", text: "YOLO, VGG16, CNNs", tone: "soft" },
    "), ",
    { id: "gen", text: "generative AI", tone: "violet" },
    " (",
    { id: "genTools", text: "LLM APIs and prompt engineering", tone: "soft" },
    ") and ",
    { id: "data", text: "data analytics", tone: "blue" },
    " (",
    { id: "dataTools", text: "Pandas, Power BI", tone: "soft" },
    "). Today I'm an ",
    { id: "role", text: "AI Intern at Altaric Consulting", tone: "white" },
    ", working on ",
    { id: "cv2", text: "computer vision and applied AI", tone: "cyan" },
    ", after internships at Shadowfox and CodSoft where I shipped models with ",
    { id: "acc", text: "90%+ accuracy", tone: "white" },
    ".",
  ],
];

// Which phrases "attend" to which.
const LINKS: Link[] = [
  { from: "name", to: "ai", tone: "cyan" },
  { from: "cv", to: "cvTools", tone: "cyan" },
  { from: "gen", to: "genTools", tone: "violet" },
  { from: "data", to: "dataTools", tone: "blue" },
  { from: "role", to: "cv2", tone: "cyan" },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading title="Who I am" />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <Reveal x={-40} y={0}>
          <AttentionBio paragraphs={BIO} links={LINKS} />

          <div className="glass mt-8 flex items-start gap-4 rounded-2xl p-6">
            <div className="rounded-xl bg-cyan-neon/10 p-3 text-cyan-neon">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-white">{education.degree}</p>
              <p className="text-slate-400">{education.school}</p>
              <p className="mt-1 font-mono text-sm text-cyan-neon">
                {education.period} · CGPA {education.cgpa}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div
                className="glass group @container relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl p-5 transition duration-500 hover:-translate-y-1 hover:border-cyan-neon/40 hover:shadow-[0_0_30px_rgba(52,211,153,0.07)]"
              >
                <p className="whitespace-nowrap text-2xl font-bold text-white @[9.5rem]:text-3xl @[13rem]:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-2 text-sm text-slate-400">{s.label}</p>
                <div className="mt-auto pt-6">
                  <StatViz kind={s.viz} value={s.value} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AboutMore />
    </section>
  );
}
