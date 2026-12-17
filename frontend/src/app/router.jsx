import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { ResetPasswordPage } from "../features/auth/pages/ResetPasswordPage";
import { useAuth } from "../context/AuthContext";
import { LoadingState } from "../components/ui/LoadingState";
import { DashboardPage } from "../features/dashboard/pages/DashboardPage";
import { AccountsPage } from "../features/accounts/pages/AccountsPage";
import { AccountDetailPage } from "../features/accounts/pages/AccountDetailPage";
import { TransactionsPage } from "../features/transactions/pages/TransactionsPage";
import { TransfersPage } from "../features/transfers/pages/TransfersPage";
import { ReconciliationPage } from "../features/reconciliation/pages/ReconciliationPage";
import { ReceivablesPage } from "../features/receivables/pages/ReceivablesPage";
import { PayablesPage } from "../features/payables/pages/PayablesPage";
import { ForecastPage } from "../features/forecast/pages/ForecastPage";
import { ReportsPage } from "../features/reports/pages/ReportsPage";
import { ImportsPage } from "../features/imports/pages/ImportsPage";
import { JustificationsPage } from "../features/justifications/JustificationsPage";
import { UsersPage } from "../features/administration/pages/UsersPage";
import { SettingsPage } from "../features/settings/pages/SettingsPage";
import { NotFoundPage } from "../features/misc/pages/NotFoundPage";
import NotificationsPage from "../features/notifications/pages/NotificationsPage";

function RequireAuth() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingState />;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
      <Route element={<RequireAuth />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/accounts" element={<AccountsPage />} />
          <Route path="/accounts/:accountId" element={<AccountDetailPage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/transfers" element={<TransfersPage />} />
          <Route path="/reconciliation" element={<ReconciliationPage />} />
          <Route path="/receivables" element={<ReceivablesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/payables" element={<PayablesPage />} />
          <Route path="/forecast" element={<ForecastPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/imports" element={<ImportsPage />} />
          <Route path="/justificatifs" element={<JustificationsPage />} />
          <Route path="/administration/users" element={<UsersPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
