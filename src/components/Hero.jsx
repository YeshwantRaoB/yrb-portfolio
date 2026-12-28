import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { coreStack, heroFacts, profile } from '../data/portfolio';
import Reveal from './Reveal';

const focusAreas = [
  'software development',
  'IT infrastructure & system administration',
  'ERP solutions & implementation',
  'cybersecurity & automation',
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dotgrid opacity-60 [mask-image:linear-gradient(to_bottom,black_30%,transparent_92%)]"
      />

      <div className="relative mx-auto grid w-full max-w-shell items-center gap-12 px-6 pb-16 pt-28 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-36">
        <div className="lg:col-span-7">
          <Reveal className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent ring-1 ring-ink/40" />
            </span>
            {profile.availability}
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Software developer · IT consultant
            </p>
            <h1 className="mt-4 text-balance text-[2.5rem] font-medium leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[4.35rem]">
              I build fast web apps and the{' '}
              <span className="relative inline-block">
                <span aria-hidden="true" className="absolute inset-x-0 bottom-[0.14em] h-[0.3em] bg-accent" />
                <span className="relative">infrastructure</span>
              </span>{' '}
              behind them.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m Yeshwant Rao B — a software developer and IT consultant in Mangaluru with 5+
              years of hands-on experience across software development, IT infrastructure, ERP
              solutions and cybersecurity.
            </p>
          </Reveal>

          <Reveal delay={220} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
            >
              Explore services
              <FiArrowRight
                aria-hidden="true"
                className="text-base transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
            >
              Start a project
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-3 text-sm font-medium text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              Résumé <FiArrowUpRight aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal
            as="dl"
            delay={280}
            className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7 sm:grid-cols-3"
          >
            {heroFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={140} className="lg:col-span-5">
          <figure
            aria-label="Terminal summary of Yeshwant Rao B's role and focus areas"
            className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-0"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[28px] border border-line"
            />
            <div className="overflow-hidden rounded-2xl border border-ink/15 bg-ink shadow-[0_30px_60px_-30px_rgba(17,19,21,0.5)]">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5 sm:px-6">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
                </span>
                <p className="ml-2 font-mono text-[11px] tracking-[0.06em] text-ondarkmuted">
                  yeshwant@mangaluru:~
                </p>
                <span
                  aria-hidden="true"
                  className="ml-auto font-mono text-[10px] uppercase tracking-[0.16em] text-ondarkmuted"
                >
                  zsh
                </span>
              </div>

              <div className="space-y-5 px-5 py-6 font-mono text-[12px] leading-relaxed text-ondark sm:px-6 sm:text-[12.5px]">
                <div>
                  <p className="text-ondarkmuted">
                    <span aria-hidden="true" className="mr-2 text-accent">
                      $
                    </span>
                    whoami
                  </p>
                  <p className="mt-1.5">
                    Yeshwant Rao B — software developer &amp; IT consultant
                  </p>
                </div>

                <div>
                  <p className="text-ondarkmuted">
                    <span aria-hidden="true" className="mr-2 text-accent">
                      $
                    </span>
                    cat focus.txt
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {focusAreas.map((area) => (
                      <li key={area} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-accent">
                          ▸
                        </span>
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <p aria-hidden="true" className="flex items-center gap-2 text-ondarkmuted">
                  <span className="text-accent">$</span>
                  <span className="inline-block h-3.5 w-[7px] animate-pulse bg-accent" />
                </p>
              </div>
            </div>
          </figure>
        </Reveal>
      </div>

      <div className="relative border-t border-line bg-surface/70">
        <div className="mx-auto flex w-full max-w-shell flex-wrap items-center gap-x-7 gap-y-2 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:px-8">
          <span className="text-ink">Core stack</span>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {coreStack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
