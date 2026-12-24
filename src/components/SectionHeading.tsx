import { createContext, useContext } from "react";
import Reveal from "./Reveal";

/** On a section's own page its heading is the page's main heading (h1); elsewhere it is an h2. */
export const PageHeadingContext = createContext(false);

type Props = { title: string; subtitle?: string };

export default function SectionHeading({ title, subtitle }: Props) {
  const Tag = useContext(PageHeadingContext) ? "h1" : "h2";
  return (
    <Reveal className="mb-14">
      <Tag className="font-display text-5xl font-normal tracking-[-0.01em] text-white md:text-6xl">{title}</Tag>
      <div className="mt-4 h-px w-40 bg-gradient-to-r from-cyan-neon via-violet-neon to-transparent" />
      {subtitle && <p className="mt-5 max-w-2xl text-slate-400">{subtitle}</p>}
    </Reveal>
  );
}
