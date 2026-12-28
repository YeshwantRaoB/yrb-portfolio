import { FiArrowUp, FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiMail, FiYoutube } from 'react-icons/fi';
import { profile, socials } from '../data/portfolio';
import Reveal from './Reveal';

const icons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
  youtube: FiYoutube,
};

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="section-dark bg-ink text-ondark">
      <div className="mx-auto w-full max-w-shell px-6 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ondarkmuted">
            <span className="text-accent">05</span>
            <span aria-hidden="true" className="h-px w-8 bg-ondarkmuted/50" />
            <span>Contact</span>
          </p>
          <h2 className="mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            Have a project in mind? Let&apos;s build something reliable.
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ondarkmuted sm:text-lg">
            I&apos;m currently taking on freelance projects — web apps, infrastructure and security
            work. Tell me what you&apos;re building and I&apos;ll get back to you.
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-accent/90"
          >
            <FiMail aria-hidden="true" className="text-base" /> {profile.email}
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ondark/25 px-6 py-3.5 text-sm font-medium text-ondark transition-colors hover:border-ondark hover:bg-ondark hover:text-ink"
          >
            View résumé <FiArrowUpRight aria-hidden="true" className="text-base" />
          </a>
        </Reveal>

        <Reveal delay={140} className="mt-14 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ondarkmuted">
              Elsewhere
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {socials.map((social) => {
                const Icon = icons[social.icon];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-ondark transition-colors hover:text-accent"
                    >
                      <Icon aria-hidden="true" className="text-base" /> {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="sm:text-right">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ondarkmuted">
              Based in
            </p>
            <p className="mt-4 text-sm font-medium">{profile.location}</p>
            <p className="mt-1 font-mono text-[11px] text-ondarkmuted">
              Open to remote work worldwide
            </p>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-ondarkmuted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 self-start transition-colors hover:text-ondark sm:self-auto"
          >
            Back to top <FiArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
