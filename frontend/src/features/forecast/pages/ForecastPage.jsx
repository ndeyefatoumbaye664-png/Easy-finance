
import { useState } from "react";
import {
  CalendarDays,
  TrendingUp,
  ChevronDown,
  Wallet,
} from "lucide-react";

import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";

const formatMoney = (value) =>
  `${new Intl.NumberFormat("fr-FR").format(value)} FCFA`;

const chartData = [
  { period: "J-15", actual: 16800000, forecast: null },
  { period: "J-7", actual: 17400000, forecast: null },
  { period: "Aujourd'hui", actual: 18450000, forecast: 18450000 },
  { period: "Semaine 1", actual: null, forecast: 17000000 },
  { period: "Semaine 2", actual: null, forecast: 17700000 },
  { period: "Semaine 3", actual: null, forecast: 21000000 },
  { period: "Semaine 4", actual: null, forecast: 20000000 },
];

const uncertainChartData = [
  { period: "J-15", actual: 16800000, forecast: null },
  { period: "J-7", actual: 17400000, forecast: null },
  { period: "Aujourd'hui", actual: 18450000, forecast: 18450000 },
  { period: "Semaine 1", actual: null, forecast: 19000000 },
  { period: "Semaine 2", actual: null, forecast: 19700000 },
  { period: "Semaine 3", actual: null, forecast: 21000000 },
  { period: "Semaine 4", actual: null, forecast: 20000000 },
];

const forecastRows = [
  {
    period: "Semaine 1",
    opening: 18450000,
    certain: 6265000,
    uncertain: 18600000,
    expenses: 7590000,
    closing: 17125000,
  },
  {
    period: "Semaine 2",
    opening: 17125000,
    certain: 4235000,
    uncertain: 0,
    expenses: 3575000,
    closing: 17785000,
  },
  {
    period: "Semaine 3",
    opening: 17785000,
    certain: 4500000,
    uncertain: 0,
    expenses: 1310000,
    closing: 20975000,
  },
  {
    period: "Semaine 4",
    opening: 20975000,
    certain: 0,
    uncertain: 0,
    expenses: 1050000,
    closing: 19925000,
  },
];

function StatCard({ title, amount, detail, positive = false }) {
  return (
    <div className="min-h-[104px] rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-[11px] font-medium text-slate-500">
        {title}
      </p>

      <p
        className={`mt-2 font-mono text-[21px] font-semibold tracking-tight ${
          positive ? "text-emerald-600" : "text-slate-900"
        }`}
      >
        {formatMoney(amount)}
      </p>

      {detail && (
        <p className="mt-1 text-[10px] text-slate-500">
          {detail}
        </p>
      )}
    </div>
  );
}

export function ForecastPage() {
  const [horizon, setHorizon] = useState(30);
  const [selectedAccount, setSelectedAccount] = useState("all");
  const [includeUncertain, setIncludeUncertain] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const displayedChart = includeUncertain
    ? uncertainChartData
    : chartData;

  const accounts = [
    { value: "all", label: "Tous les comptes du périmètre" },
    { value: "sgbs", label: "Volkeno — Banque principale SGBS" },
    { value: "cbao", label: "Volkeno — Banque projets CBAO" },
    { value: "wave", label: "Volkeno — Wave Business" },
    { value: "cash", label: "Caisses" },
  ];

  return (
    <div className="space-y-5 text-slate-800">

      {/* EN-TÊTE */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[25px] font-bold tracking-tight text-slate-900">
            Pilotage et prévisions de trésorerie
          </h1>

          <p className="text-xs text-slate-500">
            Distinction entre encaissements certains, encaissements incertains
            et décaissements engagés
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">

          {/* HORIZONS */}
          <div className="flex rounded-lg bg-slate-100 p-1">
            {[7, 30, 60, 90].map((days) => (
              <button
                key={days}
                onClick={() => setHorizon(days)}
                className={`rounded-md px-3 py-2 text-xs transition ${
                  horizon === days
                    ? "bg-white font-semibold text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {days} jours
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium hover:bg-slate-50"
          >
            <CalendarDays size={15} />
            Calendrier financier
          </button>
        </div>
      </div>

      {/* CALENDRIER FINANCIER */}
      {showCalendar && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold">
            Calendrier financier
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Échéances financières prévisionnelles.
          </p>

          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            <div className="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700">
              <p className="font-semibold">12/12/2026</p>
              <p className="mt-1">Encaissement client</p>
            </div>

            <div className="rounded-lg bg-red-50 p-3 text-xs text-red-700">
              <p className="font-semibold">15/12/2026</p>
              <p className="mt-1">Paiement fournisseur</p>
            </div>

            <div className="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700">
              <p className="font-semibold">18/12/2026</p>
              <p className="mt-1">Facture client</p>
            </div>
          </div>
        </div>
      )}

      {/* FILTRE DES COMPTES */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">

        <div className="relative w-full max-w-xs">
          <select
            value={selectedAccount}
            onChange={(e) => setSelectedAccount(e.target.value)}
            className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 pr-9 text-xs text-slate-800 outline-none focus:border-teal-500"
          >
            {accounts.map((account) => (
              <option key={account.value} value={account.value}>
                {account.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={15}
            className="pointer-events-none absolute right-3 top-3 text-slate-400"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={includeUncertain}
            onChange={(e) => setIncludeUncertain(e.target.checked)}
            className="h-4 w-4 accent-teal-600"
          />

          Inclure les encaissements probables / incertains dans la courbe
        </label>
      </div>

      {/* INDICATEURS FINANCIERS */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Trésorerie actuelle"
          amount={18450000}
        />

        <StatCard
          title="Trésorerie non affectée"
          amount={15450000}
          positive
        />

        <StatCard
          title="Fonds réservés"
          amount={3000000}
        />

        <StatCard
          title="Encaissements prévisionnels"
          amount={15000000}
          detail="+ 18 600 000 FCFA incertains"
          positive
        />

        <StatCard
          title="Décaissements prévisionnels"
          amount={13525000}
        />

        <StatCard
          title={`Trésorerie finale (${horizon}j)`}
          amount={19925000}
          positive
        />

        <StatCard
          title="Point bas de trésorerie"
          amount={17125000}
          detail="Prévu vers le 03/12/2026"
        />

        <StatCard
          title="Besoin de financement potentiel"
          amount={0}
          detail="Couverture suffisante"
          positive
        />

      </div>

      {/* COURBE HISTORIQUE ET PRÉVISIONNELLE */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">

        <div className="mb-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <TrendingUp size={17} className="text-teal-600" />
            Courbe de trésorerie historique et prévisionnelle ({horizon} jours)
          </h2>

          <p className="mt-1 text-[11px] text-slate-500">
            Ligne continue : trésorerie historique · Ligne en pointillés :
            projection basée sur les créances et engagements
          </p>
        </div>

        <div className="h-[285px] w-full">

          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={displayedChart}
              margin={{ top: 10, right: 20, left: 5, bottom: 5 }}
            >

              <defs>
                <linearGradient id="historicalFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#111827" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="#111827" stopOpacity={0.03} />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#e5e7eb"
                strokeDasharray="3 4"
                vertical={false}
              />

              <XAxis
                dataKey="period"
                tick={{ fontSize: 10, fill: "#64748b" }}
                axisLine={{ stroke: "#94a3b8" }}
                tickLine={false}
              />

              <YAxis
                domain={[0, 22000000]}
                ticks={[0, 5500000, 11000000, 16500000, 22000000]}
                tickFormatter={(value) =>
                  `${(value / 1000000).toFixed(2).replace(".", ",")} M`
                }
                tick={{ fontSize: 10, fill: "#64748b" }}
                axisLine={{ stroke: "#94a3b8" }}
                tickLine={false}
                width={65}
              />

              <Tooltip
                formatter={(value) =>
                  value == null ? "—" : formatMoney(value)
                }
                contentStyle={{
                  borderRadius: 9,
                  borderColor: "#e2e8f0",
                  fontSize: 11,
                }}
              />

              {/* SEUIL D'ALERTE */}
              <ReferenceLine
                y={5500000}
                stroke="#dc7777"
                strokeDasharray="4 4"
                label={{
                  value: "Seuil alerte",
                  position: "insideRight",
                  fill: "#c65b5b",
                  fontSize: 10,
                }}
              />

              {/* TRÉSORERIE HISTORIQUE */}
              <Area
                type="monotone"
                dataKey="actual"
                name="Trésorerie historique réelle"
                stroke="#111827"
                strokeWidth={2.5}
                fill="url(#historicalFill)"
                connectNulls={false}
                dot={false}
              />

              {/* TRÉSORERIE PRÉVISIONNELLE */}
              <Line
                type="monotone"
                dataKey="forecast"
                name="Trésorerie prévisionnelle"
                stroke="#0d9488"
                strokeWidth={2.5}
                strokeDasharray="6 4"
                dot={{
                  r: 4,
                  fill: "#0d9488",
                  strokeWidth: 0,
                }}
                connectNulls
              />

            </ComposedChart>
          </ResponsiveContainer>

        </div>

        {/* LÉGENDE */}
        <div className="mt-3 flex flex-wrap justify-center gap-6 text-[11px]">

          <span className="flex items-center gap-2 text-slate-700">
            <span className="h-[3px] w-4 rounded bg-slate-900" />
            Trésorerie historique réelle
          </span>

          <span className="flex items-center gap-2 text-teal-700">
            <span className="w-4 border-t-2 border-dashed border-teal-600" />
            Trésorerie prévisionnelle
          </span>

        </div>
      </section>

      {/* TABLEAU PRÉVISIONNEL */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Tableau prévisionnel détaillé
          </h2>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px] text-left text-xs">

            <thead className="bg-slate-50 text-[11px] text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Période</th>
                <th className="px-4 py-4 text-right font-medium">Solde initial</th>
                <th className="px-4 py-4 text-right font-medium">Entrées certaines</th>
                <th className="px-4 py-4 text-right font-medium">Entrées incertaines</th>
                <th className="px-4 py-4 text-right font-medium">Sorties prévues</th>
                <th className="px-5 py-4 text-right font-medium">Solde final</th>
              </tr>
            </thead>

            <tbody>
              {forecastRows.map((row) => (
                <tr
                  key={row.period}
                  className="border-t border-slate-100 transition hover:bg-slate-50"
                >

                  <td className="px-5 py-4 font-medium text-slate-900">
                    {row.period}
                  </td>

                  <td className="px-4 py-4 text-right font-mono text-slate-600 whitespace-nowrap">
                    {formatMoney(row.opening)}
                  </td>

                  <td className="px-4 py-4 text-right font-mono font-medium text-emerald-600 whitespace-nowrap">
                    +{formatMoney(row.certain)}
                  </td>

                  <td className="px-4 py-4 text-right font-mono text-slate-500 whitespace-nowrap">
                    +{formatMoney(row.uncertain)}
                  </td>

                  <td className="px-4 py-4 text-right font-mono font-medium text-red-600 whitespace-nowrap">
                    -{formatMoney(row.expenses)}
                  </td>

                  <td className="px-5 py-4 text-right font-mono font-semibold text-slate-900 whitespace-nowrap">
                    {formatMoney(row.closing)}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </section>

    </div>
  );
}
