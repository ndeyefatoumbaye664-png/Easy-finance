import { Bell, Search, ChevronDown, Menu } from "lucide-react";

export function Topbar() {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" aria-label="Ouvrir le menu"><Menu size={20} /></button>
      <div className="breadcrumb"><span>Easy Finance</span><span>/</span><strong>Espace de gestion</strong></div>
      <div className="topbar-actions">
        <label className="search-box"><Search size={17} /><input placeholder="Rechercher..." aria-label="Rechercher" /></label>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
        <button className="profile-button"><span className="user-avatar small">NF</span><span>Mon compte</span><ChevronDown size={15} /></button>
      </div>
    </header>
  );
}
