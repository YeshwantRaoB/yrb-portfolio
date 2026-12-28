import { FiArrowUpRight } from 'react-icons/fi';
import { about, certifications, experience, recognition } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="border-t border-line bg-surface py-20 sm:py-28">
      <div className="mx-auto w-full max-w-shell px-6 sm:px-8">
        <Reveal>
          <SectionHeading index="04" label="About" title="The person behind the systems." />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal as="dl" className="rounded-2xl border border-line bg-paper p-6 sm:p-7">
              {about.facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className={index > 0 ? 'mt-4 border-t border-line pt-4' : undefined}
                >
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[15px] font-medium">{fact.value}</dd>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={`text-pretty text-lg leading-relaxed text-ink/85 ${
                    index > 0 ? 'mt-5' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal className="mt-14">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Experience
              </h3>
              <div className="mt-6 space-y-9 border-l border-ink/15 pl-6 sm:pl-8">
                {experience.map((item) => (
                  <div key={`${item.role}-${item.organization}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[32.5px] top-2 h-2 w-2 rounded-full bg-accent ring-1 ring-ink/40 sm:-left-[40.5px]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="text-lg font-medium tracking-tight">{item.role}</h4>
                      <span className="font-mono text-[11px] tracking-[0.08em] text-muted">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted">
                      {item.organization} <span aria-hidden="true">·</span> {item.location}
                    </p>
                    <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-ink/80">
                      {item.summary}
                    </p>
                    {item.tags?.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-muted">
                        {item.tags.map((tag) => (
                          <li key={tag} className="flex items-center gap-2">
                            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/40" />
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-12 border-t border-line pt-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Certifications
            </h3>
            <ul className="mt-5 border-t border-ink/15">
              {certifications.map((cert) => {
                const details = (
                  <>
                    <span>
                      <span className="block text-[15px] font-medium leading-snug">
                        {cert.title}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                        {cert.issuer}
                      </span>
                    </span>
                    {cert.href && (
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-lg text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      />
                    )}
                  </>
                );

                return (
                  <li key={cert.title} className="border-b border-line">
                    {cert.href ? (
                      <a
                        href={cert.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-4 py-4"
                      >
                        {details}
                      </a>
                    ) : (
                      <div className="flex items-start justify-between gap-4 py-4">{details}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80}>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Recognition
            </h3>
            <ul className="mt-5 grid gap-x-8 border-t border-ink/15 sm:grid-cols-2">
              {recognition.map((item) => (
                <li key={item.title} className="border-b border-line py-4">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {item.year && (
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                        {item.year}
                      </span>
                    )}
                    <h4 className="text-[15px] font-medium leading-snug">{item.title}</h4>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
