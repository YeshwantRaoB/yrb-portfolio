export default function SectionHeading({ index, label, title, description, className = '' }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span className="text-ink">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-ink/30" />
        <span>{label}</span>
      </p>
      <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.9rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
