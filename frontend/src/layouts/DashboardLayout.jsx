

import { Outlet } from "react-router-dom";
import { Sidebar } from "../components/layout/Sidebar";
import { Topbar } from "../components/layout/Topbar";

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <div className="ml-[244px] min-h-screen">
        <Topbar />

        <main className="px-5 pb-8 pt-20 md:px-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
