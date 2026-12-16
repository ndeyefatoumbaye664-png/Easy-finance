const styles = {
  "Validée": "success",
  "En attente": "warning",
  "Brouillon": "neutral",
  "Rejetée": "danger",
  "Rapprochée": "info",
};

export function StatusBadge({ status }) {
  return (
    <span className={`status-badge ${styles[status] || "neutral"}`}>
      {status}
    </span>
  );
}
