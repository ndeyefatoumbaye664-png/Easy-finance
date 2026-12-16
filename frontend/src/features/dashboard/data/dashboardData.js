export const monthlyData = [
  { month: "Juin", encaissements: 15, decaissements: 10 },
  { month: "Juil", encaissements: 13, decaissements: 13 },
  { month: "Août", encaissements: 16, decaissements: 9 },
  { month: "Sept", encaissements: 14, decaissements: 12 },
  { month: "Oct", encaissements: 18, decaissements: 12 },
  { month: "Nov", encaissements: 22, decaissements: 12 },
];

export const liquidityData = [
  { name: "Compte bancaire", value: 12250000 },
  { name: "Compte Wave", value: 3750000 },
  { name: "Orange Money", value: 1120000 },
  { name: "Caisse physique", value: 845000 },
  { name: "Carte professionnelle", value: 215000 },
  { name: "Autre compte", value: 270000 },
];

export const cashFlowData = [
  { month: "Juin", solde: -7500000 },
  { month: "Juil", solde: -7300000 },
  { month: "Août", solde: -800000 },
  { month: "Sept", solde: 2000000 },
  { month: "Oct", solde: 8000000 },
  { month: "Nov", solde: 18500000 },
];

export const expensesData = [
  { name: "Salaires", amount: 5360000 },
  { name: "Loyers", amount: 2290000 },
  { name: "Impôts et taxes", amount: 1705000 },
  { name: "Hébergement", amount: 760000 },
  { name: "Fournitures", amount: 675000 },
  { name: "Prestataires", amount: 400000 },
];

export const transactions = [
  {
    name: "Paiement client - Projet digital",
    category: "Prestation",
    date: "25/11/2026",
    amount: "+ 850 000 FCFA",
    type: "in",
    status: "Validée",
  },
  {
    name: "Paiement fournisseur",
    category: "Fournisseur",
    date: "24/11/2026",
    amount: "- 125 000 FCFA",
    type: "out",
    status: "En attente",
  },
  {
    name: "Abonnement logiciel",
    category: "Abonnement",
    date: "23/11/2026",
    amount: "- 45 000 FCFA",
    type: "out",
    status: "Validée",
  },
];

export const stats = [
  {
    title: "Encaissements période",
    value: "22 585 000 FCFA",
    note: "Hors transferts internes",
    color: "text-emerald-600",
  },
  {
    title: "Décaissements période",
    value: "11 875 000 FCFA",
    note: "Hors transferts internes",
    color: "text-slate-800",
  },
  {
    title: "Flux net de trésorerie",
    value: "+10 710 000 FCFA",
    note: "Variation opérationnelle",
    color: "text-emerald-600",
  },
  {
    title: "Créances clients",
    value: "33 600 000 FCFA",
    note: "Reste à encaisser",
    color: "text-slate-800",
  },
  {
    title: "Dettes et engagements",
    value: "13 525 000 FCFA",
    note: "Reste à payer",
    color: "text-slate-800",
  },
  {
    title: "Créances en retard",
    value: "18 600 000 FCFA",
    note: "À relancer en priorité",
    color: "text-red-600",
  },
  {
    title: "Décaissements prévus",
    value: "7 590 000 FCFA",
    note: "Échéances imminentes",
    color: "text-amber-600",
  },
];

export const chartColors = [
  "#009688",
  "#3267D5",
  "#E58B24",
  "#465568",
  "#168477",
  "#778397",
];
