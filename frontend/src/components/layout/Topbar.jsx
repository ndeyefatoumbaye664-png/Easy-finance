
import {
  Bell,
  Search,
  ChevronDown,
  Plus,
  Building2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";

export function Topbar() {
  const navigate = useNavigate();

  return (
    <header className={
      "fixed left-[244px] right-0 top-0 z-40 flex h-16 items-center justify-between border-b " +
      "border-slate-200 bg-white px-4 md:px-6"
    }>

      {/* Sélection de l'entreprise et du groupe */}
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <div className="hidden lg:block">
          <Button variant="soft" size="auto" className="shrink-0 px-3 py-2 text-xs font-medium">
            <Building2 size={15} className="text-teal-600" />
            Volkeno Group
          </Button>
        </div>

        <div className="hidden min-w-0 max-w-60 lg:block">
          <select
            aria-label="Sélectionner le groupe"
            className={
              "w-full cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium " +
              "text-slate-700 outline-none focus:border-teal-500"
            }
            defaultValue="group"
          >
            <option value="group">Vue Groupe — Tout Volkeno Group</option>
            <option value="company">Entreprise principale</option>
          </select>
        </div>

        <div className="hidden sm:block">
          <select
            aria-label="Sélectionner le mois"
            className={
              "cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 " +
              "outline-none focus:border-teal-500"
            }
            defaultValue="november"
          >
            <option value="november">Novembre 2026</option>
            <option value="december">Décembre 2026</option>
          </select>
        </div>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2">

        <div className="hidden sm:block">
          <Button variant="iconOutline" size="iconLg" aria-label="Rechercher">
            <Search size={18} />
          </Button>
        </div>

        <Button
          variant="iconOutline"
          size="iconLg"
          aria-label="Notifications"
          title="Centre de notifications"
          onClick={() => navigate("/notifications")}
          className="relative"
        >
          <Bell size={19} />

          <span className={
            "absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 " +
            "px-1 text-[10px] font-bold text-white"
          }>
            5
          </span>
        </Button>

        {/* Profil */}
        <div className="hidden sm:block">
          <Button variant="secondary" size="auto" className="gap-2 px-2 py-1.5 text-left">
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
          </Button>
        </div>

        {/* Nouvelle opération */}
        <Button variant="primary" size="toolbar" className="whitespace-nowrap shadow-sm sm:px-4">
          <Plus size={16} />
          <span className="hidden sm:inline">Nouvelle opération</span>
        </Button>

      </div>
    </header>
  );
}
