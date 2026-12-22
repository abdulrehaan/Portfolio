import Reveal from "./Reveal";

type Props = { index: string; label: string; title: string; subtitle?: string };

export default function SectionHeading({ index, label, title, subtitle }: Props) {
  return (
    <Reveal className="mb-14">
      <p className="font-mono text-sm text-cyan-neon">
        <span className="text-slate-500">// {index}.</span> {label}
      </p>
      <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">{title}</h2>
      <div className="mt-4 h-px w-40 bg-gradient-to-r from-cyan-neon via-violet-neon to-transparent" />
      {subtitle && <p className="mt-5 max-w-2xl text-slate-400">{subtitle}</p>}
    </Reveal>
  );
}
