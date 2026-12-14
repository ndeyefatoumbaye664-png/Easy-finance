const numberFormatter = new Intl.NumberFormat("fr-FR");

export function formatNumber(amount) {
  return numberFormatter.format(Number(amount));
}

export function formatFCFA(amount) {
  return `${formatNumber(amount)} FCFA`;
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "XOF", maximumFractionDigits: 0 }).format(amount);
}
