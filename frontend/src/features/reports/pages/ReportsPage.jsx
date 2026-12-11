
import {
  FileSpreadsheet,
  FileText,
  Printer,
  Info,
  TrendingUp,
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  AlertTriangle,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const indicators = [
  {
    label: "Trésorerie consolidée",
    value: "18 450 000 FCFA",
    color: "text-slate-900",
  },
  {
    label: "Encaissements période",
    value: "22 585 000 FCFA",
    color: "text-green-600",
  },
  {
    label: "Décaissements période",
    value: "11 875 000 FCFA",
    color: "text-slate-900",
  },
  {
    label: "Flux net opérationnel",
    value: "+10 710 000 FCFA",
    color: "text-green-600",
  },
];

const companyData = [
  {
    name: "Volkeno",
    balance: "8 700 000",
    income: "11 200 000",
    expense: "5 000 000",
    net: "+6 200 000",
  },
  {
    name: "Bakeli",
    balance: "6 500 000",
    income: "8 630 000",
    expense: "2 635 000",
    net: "+5 995 000",
  },
  {
    name: "Fashion Art Design",
    balance: "2 500 000",
    income: "1 135 000",
    expense: "430 000",
    net: "+705 000",
  },
  {
    name: "Autres activités",
    balance: "1 250 000",
    income: "1 985 000",
    expense: "0",
    net: "+1 985 000",
  },
];

const expenses = [
  { name: "Salaires", montant: 5800000 },
  { name: "Loyers", montant: 2500000 },
  { name: "Impôts et taxes", montant: 1850000 },
  { name: "Hébergement", montant: 800000 },
  { name: "Fournitures", montant: 700000 },
];

const formatFCFA = (value) =>
  `${new Intl.NumberFormat("fr-FR").format(value)} FCFA`;

export function ReportsPage() {
  const exportExcel = () => {
    const rows = [
      ["Entreprise", "Trésorerie", "Encaissements", "Décaissements", "Flux net"],
      ...companyData.map((item) => [
        item.name,
        item.balance,
        item.income,
        item.expense,
        item.net,
      ]),
    ];

    const csv = rows.map((row) => row.join(";")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rapport-financier-volkeno.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5 pb-8">
      {/* EN-TÊTE */}
      <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
        <div>
          <h1 className="text-[25px] font-bold tracking-tight text-slate-900">
            Rapports financiers
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Pilotage opérationnel de trésorerie · Export Excel et mise en page
            PDF pour les associés
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            className="h-10 min-w-[260px] rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-teal-500"
            defaultValue="mensuel"
          >
            <option value="mensuel">
              Rapport mensuel Associés (Synthèse Groupe)
            </option>
            <option value="tresorerie">Rapport de trésorerie</option>
            <option value="entreprise">Rapport par entreprise</option>
          </select>

          <button
            onClick={exportExcel}
            className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <FileSpreadsheet size={16} />
            Export Excel
          </button>

          <button
            onClick={() => window.print()}
            className="flex h-10 items-center gap-2 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white hover:bg-teal-700"
          >
            <Printer size={16} />
            Export PDF
          </button>
        </div>
      </div>

      {/* AVERTISSEMENT */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <Info size={17} className="mt-0.5 shrink-0 text-teal-600" />
        <p className="text-xs leading-5 text-slate-600">
          <strong className="text-slate-700">
            Avertissement méthodologique :
          </strong>{" "}
          Ce rapport présente les flux de trésorerie opérationnels et
          engagements suivis dans Easy Finance. Il ne constitue pas un compte
          de résultat comptable ni une liasse fiscale.
        </p>
      </div>

      {/* DOCUMENT DU RAPPORT */}
      <section className="rounded-xl border border-slate-200 bg-white px-5 py-6 shadow-sm md:px-8">
        {/* TITRE DU DOCUMENT */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-teal-600">
              EASY FINANCE · RAPPORT EXÉCUTIF ASSOCIÉS
            </p>

            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Situation financière consolidée — Volkeno Group
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Arrêté au 25/11/2026 · Devise : Franc CFA (XOF)
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <FileText size={16} className="text-teal-600" />
            Document confidentiel de pilotage
          </div>
        </div>

        {/* 1. INDICATEURS */}
        <div className="mt-7">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">
            1. Synthèse exécutive &amp; Indicateurs clés
          </h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {indicators.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <p className="text-xs text-slate-500">{item.label}</p>
                <p
                  className={`mt-2 font-mono text-lg font-bold ${item.color}`}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. SYNTHÈSE PAR ENTREPRISE */}
        <div className="mt-8">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">
            2. Performance financière par entreprise
          </h3>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Entreprise</th>
                  <th className="px-4 py-3 text-right font-medium">
                    Trésorerie
                  </th>
                  <th className="px-4 py-3 text-right font-medium">
                    Encaissements
                  </th>
                  <th className="px-4 py-3 text-right font-medium">
                    Décaissements
                  </th>
                  <th className="px-4 py-3 text-right font-medium">
                    Flux net
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {companyData.map((item) => (
                  <tr key={item.name} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {item.name}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-slate-700">
                      {item.balance} FCFA
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-green-600">
                      {item.income} FCFA
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-slate-700">
                      {item.expense} FCFA
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-green-600">
                      {item.net} FCFA
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3 ET 4. DEPENSES ET RISQUES */}
        <div className="mt-8 grid grid-cols-1 gap-5 xl:grid-cols-2">
          {/* GRAPHIQUE */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-slate-900">
              3. Principales dépenses de la période
            </h3>

            <div className="h-[270px] rounded-xl border border-slate-200 p-3 pt-5">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={expenses}
                  layout="vertical"
                  margin={{ top: 0, right: 15, left: 55, bottom: 5 }}
                >
                  <CartesianGrid
                    stroke="#e2e8f0"
                    strokeDasharray="3 3"
                    horizontal={false}
                  />

                  <XAxis
                    type="number"
                    tick={{ fontSize: 10, fill: "#64748b" }}
                    tickFormatter={(value) =>
                      `${(value / 1000000).toFixed(2).replace(".", ",")} M`
                    }
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    type="category"
                    dataKey="name"
                    width={105}
                    tick={{ fontSize: 10, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    formatter={(value) => formatFCFA(value)}
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid #e2e8f0",
                      fontSize: 11,
                    }}
                  />

                  <Bar
                    dataKey="montant"
                    fill="#079989"
                    radius={[0, 4, 4, 0]}
                    barSize={26}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RISQUES */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-slate-900">
              4. Créances, dettes &amp; risques à surveiller
            </h3>

            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Créances clients restant à encaisser
                </span>
                <strong className="font-mono text-xs text-slate-900">
                  33 600 000 FCFA
                </strong>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Dettes &amp; engagements à honorer
                </span>
                <strong className="font-mono text-xs text-slate-900">
                  13 525 000 FCFA
                </strong>
              </div>

              <div className="my-4 border-t border-slate-200" />

              <div className="flex items-center gap-2">
                <AlertTriangle size={15} className="text-amber-500" />
                <p className="text-xs font-semibold text-slate-800">
                  Points d’attention prioritaires :
                </p>
              </div>

              <ul className="mt-3 space-y-3 text-xs leading-5 text-slate-600">
                <li>
                  • Échéances salaires fin de mois (30/11/2026) couvertes par
                  les liquidités actuelles.
                </li>
                <li>
                  • Relance active des factures clients échues à plus de 30
                  jours.
                </li>
                <li>
                  • Finalisation du rapprochement Orange Money Volkeno
                  (écart de 25 000 FCFA).
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
