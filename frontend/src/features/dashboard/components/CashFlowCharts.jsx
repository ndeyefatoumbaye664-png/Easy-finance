import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatFCFA } from "../../../utils/formatCurrency";
import { chartColors, liquidityData, monthlyData } from "../data/dashboardData";
import { DashboardSection } from "./DashboardSection";

export function CashFlowCharts() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div className="xl:col-span-2">
        <DashboardSection
          title="Analyse des flux et prévisions"
          description="Données consolidées du périmètre Volk﻿eno Group"
          action={
            <select
              className="max-w-40 rounded-lg border border-slate-200 bg-white
                px-3 py-2 text-xs text-slate-600 outline-none"
            >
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
        </DashboardSection>
      </div>

      <DashboardSection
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
      </DashboardSection>
    </div>
  );
}
