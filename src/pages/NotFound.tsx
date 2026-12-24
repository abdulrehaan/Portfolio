import { Link } from "react-router";
import { usePageTitle } from "./Page";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="text-gradient font-mono text-6xl font-bold">404</p>
      <h1 className="mt-4 font-display text-5xl font-normal text-white">This page doesn't exist</h1>
      <p className="mt-3 text-slate-400">The link may be old or mistyped.</p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-gradient-to-r from-cyan-neon to-violet-neon px-6 py-3 font-semibold text-void shadow-[0_0_30px_rgba(34,211,238,0.17)]"
      >
        Back to home
      </Link>
    </section>
  );
}
