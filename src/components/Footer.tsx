import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 font-mono text-xs text-slate-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Built with <span className="text-cyan-neon">React</span> · <span className="text-blue-neon">Tailwind</span> ·{" "}
          <span className="text-violet-neon">Motion</span>
        </p>
      </div>
    </footer>
  );
}
