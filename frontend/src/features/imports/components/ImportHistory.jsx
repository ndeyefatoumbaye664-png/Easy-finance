import { CheckCircle2, Clock3, Eye } from "lucide-react";
import { SectionCard } from "../../../components/ui/SectionCard";

function getHistoryStatus(status) {
  if (status === "Succès") {
    return { Icon: CheckCircle2, className: "text-green-600" };
  }

  if (status === "Partiel") {
    return { Icon: Clock3, className: "text-amber-600" };
  }

  return { Icon: Eye, className: "text-blue-600" };
}

export function ImportHistory({ items }) {
  return (
    <SectionCard title="Historique des imports (protection idempotence)">
      <div className="divide-y divide-slate-100">
        {items.map((item) => {
          const { Icon, className } = getHistoryStatus(item.status);

          return (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-slate-800">
                  {item.name}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {item.date} · Par {item.author} · {item.valid}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Icon size={15} className={className} />
                <span className={`text-xs font-medium ${className}`}>
                  {item.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
