import Reveal from "./Reveal";

type Props = { title: string; subtitle?: string };

export default function SectionHeading({ title, subtitle }: Props) {
  return (
    <Reveal className="mb-14">
      <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">{title}</h2>
      <div className="mt-4 h-px w-40 bg-gradient-to-r from-cyan-neon via-violet-neon to-transparent" />
      {subtitle && <p className="mt-5 max-w-2xl text-slate-400">{subtitle}</p>}
    </Reveal>
  );
}
