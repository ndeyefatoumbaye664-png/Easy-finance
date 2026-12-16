import { useState } from "react";
import {
  Bell,
  Building2,
  Check,
  ChevronDown,
  LogOut,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";

const users = [
  { name: "Abdoulaye Khouma Diop", role: "Directeur", initials: "AK" },
  { name: "Aminata Ndiaye", role: "Super utilisateur", initials: "AN" },
  { name: "Samba Thiam", role: "Responsable", initials: "ST" },
  { name: "Ndeye Fatou Seck", role: "Assistant", initials: "NF" },
  { name: "Binta Camara", role: "Assistant", initials: "BC" },
  { name: "Mariama Ba", role: "Responsable", initials: "MB" },
  { name: "Mamadou Lamine Sy", role: "Associé", initials: "MS" },
];

export function Topbar() {
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(users[0]);

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    setProfileOpen(false);
    navigate("/login");
  };

  return (
    <header
      className={
        "fixed left-[244px] right-0 top-0 z-40 flex h-16 items-center " +
        "justify-between border-b border-slate-200 bg-white px-4 md:px-6"
      }
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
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

        <div className="hidden sm:block">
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
              {selectedUser.initials}
            </span>

            <span className="hidden min-w-0 text-left lg:block">
              <span className="block max-w-36 truncate text-xs font-semibold text-slate-800">
                {selectedUser.name}
              </span>
              <span className="block text-[10px] text-slate-400">
                {selectedUser.role}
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
                    {selectedUser.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    akd@volkeno.sn
                  </p>
                </div>

                <div className="px-3 py-3">
                  <div
                    className="mb-2 flex items-center gap-2 px-2 text-xs
                      font-semibold text-slate-500"
                  >
                    <Users size={14} />
                    Tester un profil utilisateur (RBAC)
                  </div>

                  <div className="max-h-60 space-y-1 overflow-y-auto">
                    {users.map((user) => (
                      <button
                        key={user.name}
                        type="button"
                        onClick={() => handleSelectUser(user)}
                        className={`flex w-full items-center justify-between
                          rounded-lg px-3 py-2.5 text-left transition ${
                          selectedUser.name === user.name
                            ? "bg-teal-50 text-teal-700"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="flex h-7 w-7 items-center justify-center
                              rounded-full bg-slate-100 text-[10px] font-semibold
                              text-slate-600"
                          >
                            {user.initials}
                          </span>
                          <span className="text-xs font-medium">
                            {user.name}
                          </span>
                        </span>

                        <span className="flex items-center gap-1">
                          <span className="text-[10px] text-slate-400">
                            {user.role}
                          </span>
                          {selectedUser.name === user.name && (
                            <Check size={13} className="text-teal-600" />
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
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
          className="whitespace-nowrap shadow-sm sm:px-4"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Nouvelle opération</span>
        </Button>
      </div>
    </header>
  );
}
