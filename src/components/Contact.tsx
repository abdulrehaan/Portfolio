import { useContext, useEffect, useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import { PageHeadingContext } from "./SectionHeading";
import MagneticButton from "./MagneticButton";
import { GithubIcon, LinkedinIcon } from "./Icons";

const cardClass =
  "glass group relative flex flex-col items-center gap-3 rounded-2xl p-6 transition duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(34,211,238,0.1)]";
const iconClass =
  "rounded-full border border-cyan-neon/30 p-3 text-cyan-neon transition duration-500 group-hover:scale-110 group-hover:border-violet-neon group-hover:text-violet-neon";

/** Email card: the whole card opens the mail app, and a small button copies the address. */
function EmailCard() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      // Clipboard blocked (e.g. insecure context): fall back to the mail link.
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className={cardClass}>
      {/* stretched link: covers the card, but sits under the copy button */}
      <a href={`mailto:${profile.email}`} className="absolute inset-0 rounded-2xl" aria-label={`Email ${profile.email}`} />
      <span className={iconClass}>
        <Mail className="h-5 w-5" />
      </span>
      <span className="font-semibold text-white">Email</span>
      <span className="break-all font-mono text-xs text-slate-400">{profile.email}</span>
      <button
        type="button"
        onClick={copy}
        className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-slate-400 transition hover:border-cyan-neon hover:text-cyan-neon"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied!" : "Copy email"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}

export default function Contact() {
  const links = [
    {
      label: "LinkedIn",
      value: "in/mohammed-abdul-rehaan",
      href: profile.linkedin,
      icon: <LinkedinIcon />,
    },
    { label: "GitHub", value: "github.com/abdulrehaan", href: profile.github, icon: <GithubIcon /> },
  ];

  // On the Contact page this is the page's main heading
  const Heading = useContext(PageHeadingContext) ? "h1" : "h2";

  return (
    <section id="contact" className="relative mx-auto max-w-4xl px-6 py-32 text-center">
      <Reveal>
        <Heading className="font-display text-6xl font-normal tracking-[-0.01em] text-white md:text-7xl">
          Let&apos;s build something <span className="text-gradient pr-2 italic">intelligent</span>
        </Heading>
        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400">
          I&apos;m looking for AI / ML engineering roles and interesting projects. My inbox is always open, whether
          it&apos;s an opportunity, a collaboration or just to say hi.
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <EmailCard />
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={cardClass}>
              <span className={iconClass}>{l.icon}</span>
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
