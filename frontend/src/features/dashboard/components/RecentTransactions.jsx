import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { DashboardSection } from "./DashboardSection";
import { transactions } from "../data/dashboardData";

export function RecentTransactions() {
  return (
    <DashboardSection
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
    </DashboardSection>
  );
}
