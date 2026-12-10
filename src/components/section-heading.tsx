export function SectionHeading({
  index,
  kicker,
  title,
  subtitle,
  id,
}: {
  index: string;
  kicker: string;
  title: string;
  subtitle?: string;
  id: string;
}) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span aria-hidden="true">{index} / </span>
        {kicker}
      </p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 text-lg text-pretty text-muted">{subtitle}</p> : null}
    </div>
  );
}
