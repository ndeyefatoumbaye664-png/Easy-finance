export function StatusIndicator({
  status,
  icon: Icon,
  colorClassName = "text-slate-600",
  textClassName = "",
  iconSize = 14,
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap font-medium ${colorClassName} ${textClassName}`}
    >
      {Icon && <Icon size={iconSize} />}
      {status}
    </span>
  );
}
