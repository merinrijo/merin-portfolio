// Reusable heading block used at the top of every section.
// The mono "// NN — Title" eyebrow is the site's recurring signature detail.
function SectionHeading({ number, title, subtitle, center = false }) {
  return (
    <div className={center ? 'text-center' : ''}>
      <span className="section-eyebrow">{`// ${number} — ${title}`}</span>
      <h2 className="section-heading">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

export default SectionHeading;
