interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
}

function SectionHeader({ label, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="section__header">
      {label && <span className="section__label">{label}</span>}
      <h2 className="section__title">{title}</h2>
      {subtitle && <p className="section__subtitle">{subtitle}</p>}
    </div>
  );
}

export default SectionHeader;
