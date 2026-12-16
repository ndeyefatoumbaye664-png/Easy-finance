const variants = {
  receivables: {
    card: "min-w-0 rounded-xl border border-slate-200 bg-white p-4",
    title: "text-[11px] font-medium text-slate-500",
    value: "mt-2 font-mono text-[20px] font-semibold leading-tight",
    detail: "mt-2 text-[10px] text-slate-500",
  },
  payables: {
    card: "min-w-0 rounded-xl border border-slate-200 bg-white p-4",
    title: "mb-2 text-xs text-slate-500",
    value: "font-mono text-xl font-semibold leading-7",
    detail: "mt-1 text-[11px] text-slate-400",
  },
  forecast: {
    card: "min-h-[104px] rounded-xl border border-slate-200 bg-white p-4",
    title: "text-[11px] font-medium text-slate-500",
    value: "mt-2 font-mono text-[21px] font-semibold tracking-tight",
    detail: "mt-1 text-[10px] text-slate-500",
  },
  account: {
    card: "min-w-0 rounded-xl border border-slate-200 bg-white p-4",
    title: "text-[11px] text-slate-500",
    value: "mt-2 font-mono text-lg font-semibold leading-7",
    detail: "mt-1 text-[11px] text-slate-500",
  },
  transactions: {
    card: "min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3",
    title: "text-[11px] text-slate-500",
    value: "mt-1 font-mono text-xl font-semibold",
    detail: "mt-1 text-[10px] text-slate-500",
  },
};

const toneClasses = {
  default: "text-slate-900",
  danger: "text-red-600",
  warning: "text-amber-600",
  positive: "text-emerald-600",
  muted: "text-slate-600",
};

export function MetricCard({
  title,
  value,
  detail,
  variant = "receivables",
  tone = "default",
}) {
  const styles = variants[variant] ?? variants.receivables;

  return (
    <article className={styles.card}>
      <p className={styles.title}>{title}</p>
      <p className={`${styles.value} ${toneClasses[tone] ?? toneClasses.default}`}>
        {value}
      </p>
      {detail && <p className={styles.detail}>{detail}</p>}
    </article>
  );
}
