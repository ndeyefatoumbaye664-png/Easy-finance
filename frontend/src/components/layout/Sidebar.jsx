import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Wallet, ArrowLeftRight, ReceiptText, RefreshCw,
  HandCoins, CalendarClock, ChartNoAxesCombined, FileUp, Users, Settings,
  Landmark
} from "lucide-react";

const sections = [
  { title: "ESPACE FINANCIER", links: [
    { to: "/dashboard", label: "Vue d'ensemble", icon: LayoutDashboard },
    { to: "/accounts", label: "Comptes", icon: Wallet },
    { to: "/transactions", label: "Transactions", icon: ReceiptText },
    { to: "/transfers", label: "Transferts", icon: ArrowLeftRight },
    { to: "/reconciliation", label: "Rapprochements", icon: RefreshCw },
  ]},
  { title: "PILOTAGE", links: [
    { to: "/receivables", label: "Créances", icon: HandCoins },
    { to: "/payables", label: "Engagements", icon: CalendarClock },
    { to: "/forecast", label: "Prévisions", icon: ChartNoAxesCombined },
    { to: "/reports", label: "Rapports", icon: ChartNoAxesCombined },
  ]},
  { title: "GESTION", links: [
    { to: "/imports", label: "Imports de données", icon: FileUp },
    { to: "/administration/users", label: "Utilisateurs", icon: Users },
    { to: "/settings", label: "Paramètres", icon: Settings },
  ]}
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Landmark size={21} /></div>
        <div><strong>easy finance</strong><span>VOLKENO GROUP</span></div>
      </div>
      <div className="workspace-switch">
        <span className="workspace-dot" />
        <div><small>ESPACE DE TRAVAIL</small><strong>Volkeno Group</strong></div>
      </div>
      <nav className="side-nav">
        {sections.map((section) => (
          <div className="nav-section" key={section.title}>
            <p>{section.title}</p>
            {section.links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="user-avatar">NF</div>
        <div><strong>Utilisateur</strong><span>Administrateur</span></div>
      </div>
    </aside>
  );
}
