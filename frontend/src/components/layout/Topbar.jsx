
import {
  Bell,
  Search,
  ChevronDown,
  Plus,
  Building2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Topbar() {
  const navigate = useNavigate();

  return (
    <header className="fixed left-[244px] right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6">

      {/* Sélection de l'entreprise et du groupe */}
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <button className="hidden shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 lg:flex">
          <Building2 size={15} className="text-teal-600" />
          Volkeno Group
        </button>

        <div className="hidden min-w-0 max-w-60 lg:block">
          <select
            aria-label="Sélectionner le groupe"
            className="w-full cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-teal-500"
            defaultValue="group"
          >
            <option value="group">Vue Groupe — Tout Volkeno Group</option>
            <option value="company">Entreprise principale</option>
          </select>
        </div>

        <div className="hidden sm:block">
          <select
            aria-label="Sélectionner le mois"
            className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-teal-500"
            defaultValue="november"
          >
            <option value="november">Novembre 2026</option>
            <option value="december">Décembre 2026</option>
          </select>
        </div>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2">

        {/* Recherche */}
        <button
          aria-label="Rechercher"
          className="hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 sm:flex"
        >
          <Search size={18} />
        </button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          title="Centre de notifications"
          onClick={() => navigate("/notifications")}
          className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
        >
          <Bell size={19} />

          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
            5
          </span>
        </button>

        {/* Profil */}
        <button className="hidden items-center gap-2 rounded-lg border border-slate-200 px-2 py-1.5 text-left transition hover:bg-slate-50 sm:flex">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
            NF
          </span>

          <span className="hidden min-w-0 lg:block">
            <span className="block max-w-36 truncate text-xs font-semibold text-slate-800">
              Administrateur
            </span>

            <span className="block text-[10px] text-slate-400">
              Directeur général
            </span>
          </span>

          <ChevronDown size={14} className="text-slate-400" />
        </button>

        {/* Nouvelle opération */}
        <button className="flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-teal-600 px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-700 sm:px-4">
          <Plus size={16} />
          <span className="hidden sm:inline">Nouvelle opération</span>
        </button>

      </div>
    </header>
  );
}
