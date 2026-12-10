import {
  Plus,
  Download,
  RefreshCw,
  ArrowDownLeft,
  ArrowUpRight,
  AlertTriangle,
  Clock,
  Building2,
  Landmark,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

/* =========================
   DONNÉES DE DÉMONSTRATION
========================= */

const monthlyData = [
  { month: "Juin", encaissements: 15, decaissements: 10 },
  { month: "Juil", encaissements: 13, decaissements: 13 },
  { month: "Août", encaissements: 16, decaissements: 9 },
  { month: "Sept", encaissements: 14, decaissements: 12 },
  { month: "Oct", encaissements: 18, decaissements: 12 },
  { month: "Nov", encaissements: 22, decaissements: 12 },
];

const liquidityData = [
  { name: "Compte bancaire", value: 12250000 },
  { name: "Compte Wave", value: 3750000 },
  { name: "Orange Money", value: 1120000 },
  { name: "Caisse physique", value: 845000 },
  { name: "Carte professionnelle", value: 215000 },
  { name: "Autre compte", value: 270000 },
];

const cashFlowData = [
  { month: "Juin", solde: -7500000 },
  { month: "Juil", solde: -7300000 },
  { month: "Août", solde: -800000 },
  { month: "Sept", solde: 2000000 },
  { month: "Oct", solde: 8000000 },
  { month: "Nov", solde: 18500000 },
];

const expensesData = [
  { name: "Salaires", amount: 5360000 },
  { name: "Loyers", amount: 2290000 },
  { name: "Impôts et taxes", amount: 1705000 },
  { name: "Hébergement", amount: 760000 },
  { name: "Fournitures", amount: 675000 },
  { name: "Prestataires", amount: 400000 },
];

const transactions = [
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

const stats = [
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

const chartColors = [
  "#009688",
  "#3267D5",
  "#E58B24",
  "#465568",
  "#168477",
  "#778397",
];

/* =========================
   FONCTIONS UTILITAIRES
========================= */

const formatFCFA = (value) =>
  `${Number(value).toLocaleString("fr-FR")} FCFA`;

const formatMillions = (value) =>
  `${(value / 1000000).toFixed(0)},00 M`;

/* =========================
   COMPOSANT SECTION
========================= */

function Section({ title, description, action, children }) {
  return (
    <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-800">
            {title}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

/* =========================
   COMPOSANT DASHBOARD
========================= */

export function DashboardPage() {
  return (
    <div className="w-full space-y-5">

      {/* ================= HEADER ================= */}

      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
            Vue d'ensemble
          </p>

          <h1 className="mt-8 text-2xl font-bold text-slate-800">
            Bonjour, Abdoulaye
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Situation financière de Volk﻿eno Group · Actualisé le 25/11/2026 à 09:14
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-8">
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50">
            <RefreshCw size={15} />
            Actualiser
          </button>

          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50">
            <Download size={15} />
            Exporter
          </button>

          <button className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-700">
            <Plus size={16} />
            Nouvelle opération
          </button>
        </div>
      </div>

      {/* ================= TRESORERIE ================= */}

      <section className="grid gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-2">

        <div className="border-b border-slate-100 pb-5 lg:border-b-0 lg:border-r lg:pb-0">
          <p className="mb-3 text-sm text-slate-500">
            Trésorerie totale enregistrée
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-800 md:text-4xl">
            18 450 000 FCFA
          </h2>

          <p className="mt-3 flex items-center gap-2 text-xs text-amber-600">
            <Clock size={14} />
            Partiellement rapprochés (9/15 comptes)
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:pl-5">
          <div>
            <p className="text-xs text-slate-500">
              Trésorerie non affectée (disponible)
            </p>

            <p className="mt-2 text-xl font-bold text-emerald-600">
              15 450 000 FCFA
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Utilisable immédiatement
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Fonds réservés ou affectés
            </p>

            <p className="mt-2 text-xl font-bold text-slate-800">
              3 000 000 FCFA
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Provisions salaires et impôts
            </p>
          </div>
        </div>
      </section>

      {/* ================= STATISTIQUES ================= */}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
          >
            <p className="text-xs text-slate-500">
              {stat.title}
            </p>

            <h3 className={`mt-3 break-words text-xl font-bold ${stat.color}`}>
              {stat.value}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              {stat.note}
            </p>
          </div>
        ))}
      </div>

      {/* ================= PREMIERE RANGEÉE ================= */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* ANALYSE DES FLUX */}

        <div className="xl:col-span-2">
          <Section
            title="Analyse des flux et prévisions"
            description="Données consolidées du périmètre Volk﻿eno Group"
            action={
              <select className="max-w-40 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none">
                <option>Évolution 6 mois</option>
                <option>Évolution 12 mois</option>
                <option>Prévision 30 jours</option>
              </select>
            }
          >
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e8edf2"
                  />

                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "#84909f" }}
                  />

                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "#84909f" }}
                  />

                  <Tooltip />

                  <Legend />

                  <Bar
                    dataKey="encaissements"
                    name="Encaissements"
                    fill="#009688"
                    radius={[4, 4, 0, 0]}
                  />

                  <Bar
                    dataKey="decaissements"
                    name="Décaissements"
                    fill="#64748b"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Section>
        </div>

        {/* REPARTITION DES LIQUIDITES */}

        <Section
          title="Répartition des liquidités"
          description="Où se trouve l'argent par canal"
        >
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={liquidityData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {liquidityData.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={chartColors[index]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => formatFCFA(value)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 space-y-3 border-t border-slate-100 pt-4">
            {liquidityData.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <span className="flex items-center gap-2 text-slate-500">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: chartColors[index],
                    }}
                  />

                  {item.name}
                </span>

                <strong className="whitespace-nowrap text-slate-700">
                  {formatFCFA(item.value)}
                </strong>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* ================= DEUXIEME RANGEÉE ================= */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* COURBE DE TRESORERIE */}

        <Section
          title="Courbe de trésorerie (6 mois)"
          description="Progression du solde consolidé"
        >
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cashFlowData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e8edf2"
                />

                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: "#84909f" }}
                />

                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: "#84909f" }}
                  tickFormatter={formatMillions}
                />

                <Tooltip
                  formatter={(value) => formatFCFA(value)}
                />

                <Line
                  type="monotone"
                  dataKey="solde"
                  name="Solde de trésorerie"
                  stroke="#07998c"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: "#07998c",
                    strokeWidth: 0,
                  }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Section>

        {/* DEPENSES PAR CATEGORIE */}

        <Section
          title="Dépenses par catégorie"
          description="Principaux postes consommateurs de trésorerie"
        >
          <div className="space-y-5">
            {expensesData.map((expense) => (
              <div key={expense.name}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-700">
                    {expense.name}
                  </span>

                  <span className="whitespace-nowrap font-mono text-xs text-slate-500">
                    {formatFCFA(expense.amount)}
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-teal-600 transition-all"
                    style={{
                      width: `${
                        (expense.amount / expensesData[0].amount) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* ================= SITUATION ET ALERTES ================= */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        <Section
          title="Situation par entreprise"
          description="Synthèse calculée à partir des comptes et opérations validées"
          action={
            <button className="text-xs font-semibold text-teal-600 hover:text-teal-700">
              Rapport complet
            </button>
          }
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 py-4">
            <div className="flex items-center gap-3">
              <Building2 className="text-teal-600" size={20} />

              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Volkeno Group
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Entreprise principale
                </p>
              </div>
            </div>

            <strong className="text-sm text-slate-700">
              18 450 000 FCFA
            </strong>
          </div>

          <div className="flex items-center justify-between gap-3 py-4">
            <div className="flex items-center gap-3">
              <Landmark className="text-teal-600" size={20} />

              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Volkeno Services
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Filiale opérationnelle
                </p>
              </div>
            </div>

            <strong className="text-sm text-slate-700">
              8 250 000 FCFA
            </strong>
          </div>
        </Section>

        <Section
          title="Alertes financières"
          description="Éléments nécessitant votre attention"
          action={
            <button className="text-xs font-semibold text-teal-600 hover:text-teal-700">
              Tout voir
            </button>
          }
        >
          <div className="flex items-start gap-3 border-b border-slate-100 py-4">
            <AlertTriangle
              className="shrink-0 text-amber-500"
              size={19}
            />

            <div>
              <p className="text-sm font-semibold text-slate-700">
                Créances en retard
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Plusieurs factures nécessitent un suivi.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 py-4">
            <Clock
              className="shrink-0 text-amber-500"
              size={19}
            />

            <div>
              <p className="text-sm font-semibold text-slate-700">
                Rapprochements à terminer
              </p>

              <p className="mt-1 text-xs text-slate-400">
                6 comptes restent à vérifier.
              </p>
            </div>
          </div>
        </Section>
      </div>

      {/* ================= TRANSACTIONS RECENTES ================= */}

      <Section
        title="Transactions récentes"
        description="Dernières opérations enregistrées"
        action={
          <a
            href="/transactions"
            className="text-xs font-semibold text-teal-600 hover:text-teal-700"
          >
            Voir toutes les transactions
          </a>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase text-slate-400">
                <th className="pb-4 font-medium">Opération</th>
                <th className="pb-4 font-medium">Catégorie</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Montant</th>
                <th className="pb-4 font-medium">Statut</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr
                  key={transaction.name}
                  className="border-b border-slate-50 last:border-0 hover:bg-slate-50/70"
                >
                  <td className="py-4 font-medium text-slate-700">
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-lg p-2 ${
                          transaction.type === "in"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {transaction.type === "in" ? (
                          <ArrowDownLeft size={16} />
                        ) : (
                          <ArrowUpRight size={16} />
                        )}
                      </span>

                      {transaction.name}
                    </div>
                  </td>

                  <td className="py-4 text-slate-500">
                    {transaction.category}
                  </td>

                  <td className="py-4 text-slate-500">
                    {transaction.date}
                  </td>

                  <td
                    className={`whitespace-nowrap py-4 font-semibold ${
                      transaction.type === "in"
                        ? "text-emerald-600"
                        : "text-slate-700"
                    }`}
                  >
                    {transaction.amount}
                  </td>

                  <td className="py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        transaction.status === "Validée"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ================= FOOTER ================= */}

      <div className="pb-3 text-right text-xs text-slate-400">
        Easy Finance · Prototype V1 · Données fictives
      </div>

    </div>
  );
}