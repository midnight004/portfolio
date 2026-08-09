interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export default function SectionHeader({ label, title, description, centered }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <p className="section-label">{label}</p>
      <h2 className="section-heading">{title}</h2>
      {description && (
        <p
          className="section-subheading mt-3"
          style={{ margin: centered ? "0.75rem auto 0" : undefined }}
        >
          {description}
        </p>
      )}
      <div className={`divider-line mt-3 ${centered ? "mx-auto" : ""}`} />
    </div>
  );
}
