import { GraduationCap, Cpu } from "lucide-react";
import { education, profile, stats } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Counter from "./Counter";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="01" label="about" title="Who I am" />

      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-3" x={-40} y={0}>
          <div className="space-y-5 text-lg leading-relaxed text-slate-400">
            <p>
              I&apos;m <span className="text-white">{profile.name}</span>, an AI engineer finishing my B.Tech in
              Artificial Intelligence. I like the whole lifecycle of an ML system: cleaning messy data, training and
              tuning models, and wrapping them in something people can use.
            </p>
            <p>
              My work spans <span className="text-cyan-neon">computer vision</span> (YOLO, VGG16, CNNs),{" "}
              <span className="text-violet-neon">generative AI</span> (LLM APIs and prompt engineering) and{" "}
              <span className="text-pink-neon">data analytics</span> (Pandas, Power BI). Today I&apos;m an{" "}
              <span className="text-white">AI Intern at Altaric Consulting</span>, building computer-vision and
              product features, after internships at Shadowfox and CodSoft where I shipped models with 90%+ accuracy.
            </p>
          </div>

          <div className="glass hud mt-8 flex items-start gap-4 rounded-2xl p-6">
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

        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div
                data-cursor="hover"
                className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition duration-500 hover:-translate-y-1 hover:border-cyan-neon/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
              >
                <Cpu className="absolute -right-3 -top-3 h-16 w-16 text-white/[0.03] transition duration-500 group-hover:rotate-45 group-hover:text-cyan-neon/10" />
                <p className="text-gradient text-3xl font-bold md:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-2 text-sm text-slate-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
