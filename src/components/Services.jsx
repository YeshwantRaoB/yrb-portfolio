import { FiArrowRight } from 'react-icons/fi';
import { FaCode, FaCogs, FaHandshake, FaServer, FaShieldAlt, FaSitemap } from 'react-icons/fa';
import { engagementNote, processSteps, services } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const icons = {
  code: FaCode,
  server: FaServer,
  erp: FaSitemap,
  shield: FaShieldAlt,
  automation: FaCogs,
  support: FaHandshake,
};

export default function Services() {
  return (
    <section id="services" className="border-y border-line bg-surface py-20 sm:py-28">
      <div className="mx-auto w-full max-w-shell px-6 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            label="Services"
            title="What I can do for your team."
            description="Six areas where I help businesses ship faster and run more reliable systems — as a freelancer or alongside your existing team."
          />
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <Reveal
                key={service.title}
                delay={(index % 3) * 70}
                className="flex h-full flex-col bg-surface p-7 transition-colors duration-300 hover:bg-paper"
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-lg text-accent"
                >
                  <Icon />
                </span>
                <h3 className="mt-6 text-lg font-medium tracking-tight">{service.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">
                  {service.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                  {service.tags.map((tag) => (
                    <li key={tag} className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/40" />
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14 rounded-2xl border border-line bg-paper p-6 sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div className="max-w-xs">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                How we work
              </p>
              <h3 className="mt-2 text-xl font-medium tracking-tight">
                A simple, predictable process.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{engagementNote}</p>
            </div>

            <ol className="grid flex-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="font-mono text-[11px] tracking-[0.12em] text-muted">
                    0{index + 1}
                  </span>
                  <h4 className="mt-2 text-[15px] font-medium">{step.title}</h4>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="text-sm text-muted">
              Need something that isn&apos;t listed here? Tell me what you&apos;re trying to solve.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
            >
              Start a project <FiArrowRight aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
