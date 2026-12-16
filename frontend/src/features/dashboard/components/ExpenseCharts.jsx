import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatFCFA } from "../../../utils/formatCurrency";
import { cashFlowData, expensesData } from "../data/dashboardData";
import { DashboardSection } from "./DashboardSection";

const formatMillions = (value) =>
  `${(value / 1000000).toFixed(0)},00 M`;

export function ExpenseCharts() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <DashboardSection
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
      </DashboardSection>

      <DashboardSection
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
      </DashboardSection>
    </div>
  );
}
