export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  as = "h2",
}) {
  const HeadingTag = as;
  const alignmentClass = align === "center" ? "text-center mx-auto" : "text-start";

  return (
    <div className={`mb-4 mb-lg-5 ${alignmentClass}`}>
      {eyebrow && <span className="section-eyebrow mb-2">{eyebrow}</span>}
      <HeadingTag className="section-title mb-2">{title}</HeadingTag>
      {subtitle && (
        <p className={`section-subtitle mb-0 ${align === "center" ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
