export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  veil = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  veil?: boolean;
}) {
  return (
    <div className={veil ? "text-veil" : undefined}>
      <p className={light ? "section-kicker text-slateblue" : "section-kicker"}>{eyebrow}</p>
      <h2 className={`mt-4 ${light ? "section-title-light" : "section-title"}`}>{title}</h2>
      {description ? (
        <p className={`mt-5 ${light ? "section-copy-light" : "section-copy"}`}>{description}</p>
      ) : null}
    </div>
  );
}
