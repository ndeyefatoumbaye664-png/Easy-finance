const variants = {
  primary: "rounded-lg bg-teal-600 font-semibold text-white hover:bg-teal-700",
  secondary: "rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50",
  soft: "rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100",
  icon: "rounded-md text-slate-500 hover:bg-slate-100",
  iconOutline: "rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50",
  text: "rounded-none text-xs font-semibold text-teal-600 hover:text-teal-700",
  filter: "rounded-lg border text-xs font-medium",
  tab: "shrink-0 rounded-none border-b-2 px-4 py-3 text-xs font-medium",
  segment: "rounded-md px-3 py-2 text-xs",
  choice: "w-full rounded-xl border px-4 text-sm font-semibold",
};

const sizes = {
  xs: "h-8 px-3 text-xs",
  sm: "h-9 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  wide: "h-10 px-5 text-sm",
  toolbar: "h-10 px-3 text-xs",
  icon: "h-9 w-9 p-2",
  iconLg: "h-10 w-10 p-2",
  auto: "",
};

function getStateClasses(variant, active, tone) {
  if (variant === "tab") {
    return active
      ? "border-teal-600 text-teal-700"
      : "border-transparent text-slate-500 hover:text-slate-800";
  }

  if (variant === "segment") {
    return active
      ? "bg-white font-semibold text-slate-900 shadow-sm"
      : "text-slate-500 hover:text-slate-800";
  }

  if (variant === "filter") {
    return active
      ? "border-teal-200 bg-teal-50 text-teal-700"
      : "border-slate-200 text-slate-600 hover:bg-slate-50";
  }

  if (variant === "choice") {
    if (!active) return "border-slate-200 text-slate-600 hover:bg-slate-50";
    if (tone === "success") return "border-emerald-500 bg-emerald-50 text-emerald-600";
    if (tone === "danger") return "border-rose-400 bg-rose-50 text-rose-600";
    return "border-teal-500 bg-teal-50 text-teal-700";
  }

  return "";
}

export function Button({
  variant = "secondary",
  size = "md",
  active = false,
  tone,
  type = "button",
  className = "",
  children,
  ...props
}) {
  const classes = [
    ("inline-flex items-center justify-center gap-2 transition focus-visible:outline-none " +
      "focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 " +
      "disabled:cursor-not-allowed disabled:opacity-50"),
    variants[variant] ?? variants.secondary,
    sizes[size] ?? sizes.md,
    getStateClasses(variant, active, tone),
    className,
  ].filter(Boolean).join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
