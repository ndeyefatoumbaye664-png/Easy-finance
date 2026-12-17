import { useState } from "react";
import {
  Bell,
  Building2,
  ChevronDown,
  LogOut,
  Menu,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";
import { useAuth } from "../../context/AuthContext";

export function Topbar({
  onNewOperation,
  onToggleSidebar,
  isSidebarOpen = false,
}) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  const initials = [user?.firstName?.[0], user?.lastName?.[0]]
    .filter(Boolean)
    .join("")
    .toUpperCase();
  const roleLabels = {
    admin: "Administrateur",
    manager: "Responsable",
    accountant: "Comptable",
    user: "Utilisateur",
  };

  const handleLogout = async () => {
    setProfileOpen(false);

    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      navigate("/login", {
        replace: true,
        state: {
          logoutError:
            error.response?.data?.message ??
            "La session locale est fermée, mais le serveur n'a pas confirmé la déconnexion.",
        },
      });
    }
  };

  return (
    <header
      className={
        "fixed left-0 right-0 top-0 z-40 flex h-16 min-w-0 items-center " +
        "justify-between gap-2 border-b border-slate-200 bg-white px-3 sm:px-4 md:px-6 lg:left-[244px]"
      }
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Button
          variant="iconOutline"
          size="icon"
          aria-label={isSidebarOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isSidebarOpen}
          onClick={onToggleSidebar}
          className="shrink-0 lg:hidden"
        >
          {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </Button>

        <div className="hidden lg:block">
          <Button
            variant="soft"
            size="auto"
            className="shrink-0 px-3 py-2 text-xs font-medium"
          >
            <Building2 size={15} className="text-teal-600" />
            Volkeno Group
          </Button>
        </div>

        <div className="hidden min-w-0 max-w-60 lg:block">
          <select
            aria-label="Sélectionner le groupe"
            className={
              "w-full cursor-pointer rounded-lg border border-slate-200 " +
              "bg-white px-3 py-2 text-xs font-medium text-slate-700 " +
              "outline-none focus:border-teal-500"
            }
            defaultValue="group"
          >
            <option value="group">Vue Groupe — Tout Volkeno Group</option>
            <option value="company">Entreprise principale</option>
          </select>
        </div>

        <div className="hidden shrink-0 sm:block">
          <select
            aria-label="Sélectionner le mois"
            className={
              "cursor-pointer rounded-lg border border-slate-200 bg-white " +
              "px-3 py-2 text-xs text-slate-700 outline-none " +
              "focus:border-teal-500"
            }
            defaultValue="november"
          >
            <option value="november">Novembre 2026</option>
            <option value="december">Décembre 2026</option>
          </select>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Button
          variant="iconOutline"
          size="icon"
          aria-label="Se déconnecter"
          title="Se déconnecter"
          onClick={handleLogout}
          className="shrink-0 sm:hidden"
        >
          <LogOut size={17} />
        </Button>

        <div className="hidden sm:block">
          <Button
            variant="iconOutline"
            size="iconLg"
            aria-label="Rechercher"
          >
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
          <span
            className={
              "absolute -right-1 -top-1 flex h-5 min-w-5 items-center " +
              "justify-center rounded-full bg-red-600 px-1 text-[10px] " +
              "font-bold text-white"
            }
          >
            5
          </span>
        </Button>

        <div className="relative hidden sm:block">
          <Button
            variant="secondary"
            size="auto"
            aria-expanded={profileOpen}
            aria-label="Ouvrir le menu du profil"
            onClick={() => setProfileOpen(!profileOpen)}
            className="gap-2 px-2 py-1.5 text-left"
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center
                rounded-full bg-teal-100 text-xs font-bold text-teal-700"
            >
              {initials || "U"}
            </span>

            <span className="hidden min-w-0 text-left lg:block">
              <span className="block max-w-36 truncate text-xs font-semibold text-slate-800">
                {name || user?.email}
              </span>
              <span className="block text-[10px] text-slate-400">
                {roleLabels[user?.role] ?? user?.role}
              </span>
            </span>

            <ChevronDown
              size={14}
              className={`text-slate-400 transition-transform ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </Button>

          {profileOpen && (
            <>
              <button
                type="button"
                aria-label="Fermer le menu du profil"
                className="fixed inset-0 z-40 cursor-default"
                onClick={() => setProfileOpen(false)}
              />

              <div
                className="absolute right-0 top-12 z-50 w-[280px] overflow-hidden
                  rounded-xl border border-slate-200 bg-white shadow-xl"
              >
                <div className="border-b border-slate-200 px-4 py-4">
                  <p className="text-sm font-semibold text-slate-800">
                    {name || user?.email}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {user?.email}
                  </p>
                </div>

                <div className="border-t border-slate-200 p-3">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className={
                      "flex w-full items-center gap-2 rounded-lg px-3 py-2.5 " +
                      "text-xs font-medium text-red-600 transition " +
                      "hover:bg-red-50"
                    }
                  >
                    <LogOut size={15} />
                    Déconnexion / Écran de connexion
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <Button
          variant="primary"
          size="toolbar"
          className="shrink-0 whitespace-nowrap shadow-sm"
          onClick={onNewOperation}
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Nouvelle opération</span>
        </Button>
      </div>
    </header>
  );
}
