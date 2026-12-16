import { BusinessStatus } from "../components/BusinessStatus";
import { CashFlowCharts } from "../components/CashFlowCharts";
import { CashSummary } from "../components/CashSummary";
import { DashboardHeader } from "../components/DashboardHeader";
import { ExpenseCharts } from "../components/ExpenseCharts";
import { RecentTransactions } from "../components/RecentTransactions";

export function DashboardPage() {
  return (
    <div className="w-full space-y-5">
      <DashboardHeader />
      <CashSummary />
      <CashFlowCharts />
      <ExpenseCharts />
      <BusinessStatus />
      <RecentTransactions />

      <div className="pb-3 text-right text-xs text-slate-400">
        Easy Finance · Prototype V1 · Données fictives
      </div>
    </div>
  );
}
