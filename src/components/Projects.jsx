import { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '../data/portfolio';
import ProjectDialog from './ProjectDialog';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const coverTones = {
  paper: 'bg-paper',
  ink: 'bg-ink',
};

function ProjectCard({ project, onOpen, delay = 0 }) {
  const contained = project.coverMode === 'contain';
  const compact = project.size === 'sm';

  return (
    <Reveal
      as="article"
      delay={delay}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-ink/35 hover:shadow-[0_24px_48px_-32px_rgba(17,19,21,0.5)]"
    >
      <div
        className={`relative aspect-[16/10] overflow-hidden border-b border-line ${
          coverTones[project.coverTone] || 'bg-paper'
        }`}
      >
        <img
          src={project.cover}
          alt={project.coverAlt}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
            contained ? 'object-contain p-6 sm:p-8' : 'object-cover object-top'
          }`}
        />
        <span className="absolute left-4 top-4 rounded-full border border-ink/10 bg-surface/95 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
          {project.category}
        </span>
      </div>

      <div className={`flex flex-1 flex-col ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7'}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              className={`font-medium tracking-tight ${
                compact ? 'text-lg' : 'text-xl sm:text-2xl'
              }`}
            >
              <button
                type="button"
                onClick={() => onOpen(project)}
                className="text-left after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ink"
              >
                {project.title}
              </button>
            </h3>
            {project.subtitle && <p className="mt-1 text-sm text-muted">{project.subtitle}</p>}
          </div>
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-base text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-accent"
          >
            <FiArrowUpRight />
          </span>
        </div>

        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <div className="relative z-10 mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
              >
                {link.label} <FiArrowUpRight aria-hidden="true" className="text-xs" />
              </a>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  const large = projects.filter((project) => project.size === 'lg');
  const medium = projects.filter((project) => project.size === 'md');
  const compact = projects.filter((project) => project.size === 'sm');

  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-shell px-6 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            label="Selected work"
            title="Things I've built and shipped."
            description="Client portals, AI-powered tools and self-hosted infrastructure — designed, built and deployed end to end. Open any card for the full story."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {large.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setActiveProject}
              delay={index * 80}
            />
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {medium.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setActiveProject}
              delay={index * 80}
            />
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {compact.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setActiveProject}
              delay={index * 80}
            />
          ))}
        </div>
      </div>

      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
