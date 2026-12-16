

export function PageHeader({
  title,
  description,
  action,
  eyebrow = "ESPACE FINANCIER",
  compact = false,
}) {
  return (
    <div className={`page-header${compact ? " page-header-compact" : ""}`}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action && <div className="page-header-action">{action}</div>}
    </div>
  );
}
