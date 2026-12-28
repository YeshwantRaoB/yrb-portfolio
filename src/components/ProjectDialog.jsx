import { useEffect, useRef } from 'react';
import { FiExternalLink, FiX } from 'react-icons/fi';

export default function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (project && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }

    if (!project) {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="m-auto w-full max-w-3xl rounded-2xl border border-line bg-surface p-6 text-ink shadow-2xl sm:p-9">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
              {project.category}
            </p>
            <h2
              id="project-dialog-title"
              className="mt-2 text-balance text-2xl font-medium leading-tight tracking-tight sm:text-3xl"
            >
              {project.title}
            </h2>
            {project.subtitle && (
              <p className="mt-1.5 text-sm text-muted sm:text-base">{project.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            <FiX aria-hidden="true" className="text-lg" />
          </button>
        </div>

        <div className="mt-7 grid gap-8 sm:grid-cols-5">
          <div className="sm:col-span-3">
            <p className="text-pretty text-[15px] leading-relaxed text-muted">{project.overview}</p>
            <h3 className="mt-7 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink">
              What I built
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {project.highlights.map((point) => (
                <li key={point} className="flex gap-3 text-[14.5px] leading-relaxed text-ink/85">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-accent ring-1 ring-ink/25"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="sm:col-span-2">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">Stack</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {project.links.length > 0 && (
              <>
                <h3 className="mt-7 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                  Links
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-3 rounded-lg border border-ink/15 px-3.5 py-2.5 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      {link.label}
                      <FiExternalLink aria-hidden="true" className="text-sm" />
                    </a>
                  ))}
                </div>
              </>
            )}
          </aside>
        </div>

        {project.images.length > 0 && (
          <div className="mt-9">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
              Gallery
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {project.images.map((image) => (
                <figure
                  key={image.src}
                  className={`overflow-hidden rounded-xl border border-line ${
                    image.tone === 'ink' ? 'bg-ink' : 'bg-paper'
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-48 w-full sm:h-56 ${
                      image.fit === 'contain' ? 'object-contain p-4' : 'object-cover'
                    }`}
                  />
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
