
import { Inbox } from "lucide-react";

export function EmptyState({
  title = "Aucune donnée disponible",
  description = "Les éléments apparaîtront ici lorsqu'ils seront disponibles.",
}) {
  return (
    <div className="empty-state">
      <Inbox size={28} />
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  );
}
