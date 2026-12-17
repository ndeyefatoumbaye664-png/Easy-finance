import { NavLink } from "react-router-dom";
import { Button } from "../ui/Button";

import {
  LayoutDashboard,
  Landmark,
  ArrowLeftRight,
  TrendingUp,
  HandCoins,
  CalendarClock,
  ChartNoAxesCombined,
  FileText,
  FileUp,
  Settings,
  RefreshCw,
  ChevronLeft,
  X,
} from "lucide-react";

const sections = [
  {
    links: [
      {
        to: "/dashboard",
        label: "Vue d'ensemble",
        icon: LayoutDashboard,
      },
      {
        to: "/accounts",
        label: "Comptes financiers",
        icon: Landmark,
      },
      {
        to: "/transactions",
        label: "Transactions",
        icon: ArrowLeftRight,
      },
      {
  to: "/forecast",
  label: "Trésorerie",
  icon: TrendingUp,
},
      {
        to: "/receivables",
        label: "Créances clients",
        icon: HandCoins,
      },
      {
        to: "/payables",
        label: "Dettes et engagements",
        icon: CalendarClock,
      },
      {
        to: "/reports",
        label: "Rapports",
        icon: ChartNoAxesCombined,
      },
      {
        to: "/justificatifs",
        label: "Justificatifs",
        icon: FileText,
      },
      {
        to: "/imports",
        label: "Imports",
        icon: FileUp,
      },
    ],
  },
  {
    title: "ADMINISTRATION",
    links: [
      {
        to: "/settings",
        label: "Paramètres",
        icon: Settings,
      },
    ],
  },
];

export function Sidebar({ isOpen = false, onClose = () => {} }) {
  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-[100dvh] w-[244px] max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-200 ease-out lg:shadow-none ${
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      {/* LOGO */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-3">

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-sm font-bold text-white">
            EF
          </div>

          <div>
            <h1 className="text-sm font-bold text-slate-800">
              Easy Finance
            </h1>

            <p className="mt-0.5 text-[10px] text-slate-400">
              Easy Suite · Volkeno Group
            </p>
          </div>
        </div>

        <div className="hidden lg:block">
          <Button variant="icon" size="icon" aria-label="Réduire le menu">
            <ChevronLeft size={17} />
          </Button>
        </div>
        <Button
          variant="icon"
          size="icon"
          aria-label="Fermer le menu"
          onClick={onClose}
          className="lg:hidden"
        >
          <X size={18} />
        </Button>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 space-y-4 overflow-y-auto px-2 py-4">

        {sections.map((section, index) => (
          <div key={section.title || index}>

            {section.title && (
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {section.title}
              </p>
            )}

            <div className="space-y-1">
              {section.links.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-all duration-200 ${
                      isActive
                        ? "bg-teal-50 font-semibold text-teal-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-teal-700"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={18}
                        strokeWidth={1.8}
                        className={
                          isActive
                            ? "shrink-0 text-teal-600"
                            : "shrink-0 text-slate-500 group-hover:text-teal-600"
                        }
                      />

                      <span className="truncate">
                        {label}
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}

      </nav>

      <div className="shrink-0 border-t border-slate-200 px-2 pt-3">
        <NavLink
          to="/reconciliation"
          onClick={onClose}
          className={({ isActive }) =>
            `group flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-all duration-200 ${
              isActive
                ? "bg-teal-50 font-semibold text-teal-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-teal-700"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <RefreshCw
                size={18}
                strokeWidth={1.8}
                className={
                  isActive
                    ? "shrink-0 text-teal-600"
                    : "shrink-0 text-slate-500 group-hover:text-teal-600"
                }
              />
              <span className="truncate">Rapprochement bancaire</span>
            </>
          )}
        </NavLink>
        <p className="px-2 py-3 text-[10px] text-slate-400">
          Prototype V1 · Données fictives
        </p>
      </div>

    </aside>
  );
}