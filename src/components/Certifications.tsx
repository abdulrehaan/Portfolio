import { motion } from "motion/react";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="05" label="certifications" title="Credentials" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => {
          const content = (
            <>
              <div className="rounded-lg bg-violet-neon/10 p-2.5 text-violet-neon transition duration-500 group-hover:scale-110 group-hover:bg-cyan-neon/10 group-hover:text-cyan-neon">
                <Award className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs text-cyan-neon">{c.issuer}</p>
                <p className="mt-1 font-medium text-white">{c.name}</p>
              </div>
              {c.link && (
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-neon" />
              )}
            </>
          );
          const cls =
            "glass group flex h-full items-start gap-4 rounded-2xl p-5 transition duration-500 hover:-translate-y-1 hover:border-cyan-neon/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]";
          return (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
            >
              {c.link ? (
                <a href={c.link} target="_blank" rel="noreferrer" className={cls} aria-label={`${c.issuer} ${c.name} certificate`}>
                  {content}
                </a>
              ) : (
                <div className={cls}>{content}</div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
