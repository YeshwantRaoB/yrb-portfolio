import {
  FaAws,
  FaBrain,
  FaChalkboardTeacher,
  FaCogs,
  FaDatabase,
  FaJava,
  FaNetworkWired,
  FaTerminal,
  FaTools,
} from 'react-icons/fa';
import {
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGithub,
  SiHtml5,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import { skillGroups } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const icons = {
  linux: SiLinux,
  virtualization: SiDocker,
  network: FaNetworkWired,
  terminal: FaTerminal,
  hardware: FaTools,
  aws: FaAws,
  react: SiReact,
  next: SiNextdotjs,
  tailwind: SiTailwindcss,
  html: SiHtml5,
  express: SiExpress,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  python: SiPython,
  java: FaJava,
  sql: FaDatabase,
  cogs: FaCogs,
  brain: FaBrain,
  opensource: SiGithub,
  speaking: FaChalkboardTeacher,
};

export default function Skills() {
  return (
    <section id="stack" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-shell px-6 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            label="Stack"
            title="Tools I reach for."
            description="A working toolkit rather than a checklist — grouped by where each piece gets used."
          />
        </Reveal>

        <div className="mt-12 grid gap-x-12 gap-y-12 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.label} delay={groupIndex * 80}>
              <h3 className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <span aria-hidden="true" className="h-2 w-2 rounded-sm bg-accent ring-1 ring-ink/30" />
                {group.label}
              </h3>
              <ul className="mt-5 border-t border-ink/15">
                {group.items.map((skill) => {
                  const Icon = icons[skill.icon];
                  return (
                    <li key={skill.name} className="flex items-start gap-4 border-b border-line py-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-[15px] text-ink"
                      >
                        <Icon />
                      </span>
                      <div>
                        <p className="text-[15px] font-medium leading-snug">{skill.name}</p>
                        <p className="mt-0.5 text-[13.5px] leading-snug text-muted">
                          {skill.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
