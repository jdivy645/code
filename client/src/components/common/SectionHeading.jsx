export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      {eyebrow && (
        <div className="inline-block pill-green mb-3 uppercase tracking-wide">{eyebrow}</div>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-textMuted max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
