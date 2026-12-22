import { Download, Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail className="h-5 w-5" /> },
    {
      label: "LinkedIn",
      value: "in/mohammed-abdul-rehaan",
      href: profile.linkedin,
      icon: <LinkedinIcon />,
    },
    { label: "GitHub", value: "github.com/abdulrehaan", href: profile.github, icon: <GithubIcon /> },
  ];

  return (
    <section id="contact" className="relative mx-auto max-w-4xl px-6 py-32 text-center">
      <Reveal>
        <p className="font-mono text-sm text-cyan-neon">
          <span className="text-slate-500">// 06.</span> contact
        </p>
        <h2 className="mt-4 text-5xl font-bold tracking-tight text-white md:text-6xl">
          Let&apos;s build something <span className="text-gradient">intelligent</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400">
          I&apos;m looking for AI / ML engineering roles and interesting projects. My inbox is always open, whether
          it&apos;s an opportunity, a collaboration or just to say hi.
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="glass hud group flex flex-col items-center gap-3 rounded-2xl p-6 transition duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(34,211,238,0.2)]"
            >
              <span className="rounded-full border border-cyan-neon/30 p-3 text-cyan-neon transition duration-500 group-hover:scale-110 group-hover:border-violet-neon group-hover:text-violet-neon">
                {l.icon}
              </span>
              <span className="font-semibold text-white">{l.label}</span>
              <span className="break-all font-mono text-xs text-slate-400">{l.value}</span>
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.3} className="mt-12 flex flex-wrap justify-center gap-4">
        <MagneticButton href={`mailto:${profile.email}`}>
          Say hello <Mail className="h-4 w-4" />
        </MagneticButton>
        <MagneticButton href={profile.resume} variant="ghost" download>
          Resume <Download className="h-4 w-4" />
        </MagneticButton>
      </Reveal>
    </section>
  );
}
