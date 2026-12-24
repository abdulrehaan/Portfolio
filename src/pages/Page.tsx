import { useEffect, type ReactNode } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";
import { PageHeadingContext } from "../components/SectionHeading";

const SITE_TITLE = `${profile.name} · ${profile.role}`;

/** Sets the browser tab title while a page is open. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${profile.name}` : SITE_TITLE;
  }, [title]);
}

/** One section shown as its own page, with links to the previous and next pages at the bottom. */
export default function Page({ id, children }: { id: string; children: ReactNode }) {
  const i = navLinks.findIndex((l) => l.id === id);
  const prev = i > 0 ? navLinks[i - 1] : undefined;
  const next = i < navLinks.length - 1 ? navLinks[i + 1] : undefined;
  usePageTitle(navLinks[i]?.title);

  return (
    <PageHeadingContext.Provider value={true}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pt-16"
      >
        {children}
      </motion.div>

      <nav aria-label="More pages" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 pb-16">
        <Link
          to={prev ? `/${prev.id}` : "/"}
          className="group inline-flex items-center gap-2 font-mono text-sm text-slate-400 transition hover:text-cyan-neon"
        >
          <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" />
          {prev ? prev.title : "Home"}
        </Link>
        {next && (
          <Link
            to={`/${next.id}`}
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm text-slate-200 transition hover:border-cyan-neon hover:text-cyan-neon hover:shadow-[0_0_20px_rgba(52,211,153,0.13)]"
          >
            Next: {next.title}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        )}
      </nav>
    </PageHeadingContext.Provider>
  );
}
