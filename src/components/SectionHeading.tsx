type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ description, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-cocoa">{description}</p> : null}
    </div>
  );
}
