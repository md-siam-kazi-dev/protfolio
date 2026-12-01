interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-14 flex flex-col gap-4 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <p className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
          <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:pb-1 lg:text-right">
          {description}
        </p>
      )}
    </div>
  );
}
