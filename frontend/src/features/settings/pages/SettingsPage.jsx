
import { useState } from "react";
import {
  Building2,
  Layers3,
  Users,
  Shield,
  SlidersHorizontal,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Network,
  Table2,
  Plus,
  Folder,
} from "lucide-react";

const tabs = [
  { id: "companies", label: "Entreprises & activités", icon: Building2 },
  { id: "categories", label: "Catégories financières", icon: Layers3 },
  { id: "users", label: "Utilisateurs & permissions", icon: Users },
  { id: "audit", label: "Journal d’audit", icon: Shield },
  { id: "prototype", label: "Prototype & États UX", icon: SlidersHorizontal },
];

const companies = [
  {
    name: "Volkeno",
    legal: "SAS",
    ninea: "NINEA 006548219 2G3",
    centers: "CC-TECH (Ingénierie & Cloud) · CC-ADM-V (Administration & Siège)",
    activities: [
      {
        name: "Level Up",
        responsible: "Moussa Diop",
        details: ["Projet (PRJ-LUP-02) : Incubation Startups Dakar"],
      },
      {
        name: "RED Team",
        responsible: "Cheikh Ndiaye",
        details: ["Projet (PRJ-RED-04) : Audit Cybersécurité BOA"],
      },
      {
        name: "Volkeno Studio",
        responsible: "Awa Fall",
        details: ["Projet (PRJ-VLK-01) : Portail Client Teranga Telecom"],
      },
      {
        name: "Easy Suite",
        responsible: "Abdoulaye Kane",
        details: [
          "Produit : Easy Finance SaaS",
          "Produit : Easy Facture",
          "Projet (PRJ-ESY-01) : Déploiement Easy Suite V1",
        ],
      },
    ],
  },
  {
    name: "Bakeli",
    legal: "SARL",
    ninea: "NINEA 007891340 2A1",
    centers: "CC-PED (Pédagogie & Campus)",
    activities: [
      {
        name: "Bakeli School",
        responsible: "Mariama Ba",
        details: [
          "Produit : Bootcamp Développement Full-Stack",
          "Projet (PRJ-BKL-11) : Cohorte Novembre 2026",
        ],
      },
      {
        name: "Bakeli Learning",
        responsible: "Ibrahima Sarr",
        details: ["Produit : Plateforme E-Learning B2B"],
      },
      {
        name: "Bakeli Work",
        responsible: "Khady Gueye",
        details: [],
      },
      {
        name: "Bakeli Entreprise",
        responsible: "Ousmane Faye",
        details: ["Projet (PRJ-BKE-07) : Formation Cadres Port Autonome"],
      },
    ],
  },
  {
    name: "Fashion Art Design",
    legal: "SARL",
    ninea: "NINEA 008412055 2C4",
    centers: "CC-ATEL (Production Atelier)",
    activities: [
      {
        name: "Atelier Couture Dakar",
        responsible: "Fatou Sow",
        details: [
          "Produit : Collection Prêt-à-Porter",
          "Projet (PRJ-FAD-03) : Collection Tabaski & Fin d’année",
        ],
      },
    ],
  },
  {
    name: "Autres activités",
    legal: "Pôle Holding",
    ninea: "NINEA 009102488 2G1",
    centers: "CC-HOLD (Frais Généraux Groupe)",
    activities: [
      {
        name: "Conseil & Investissements",
        responsible: "Amadou Diallo",
        details: [
          "Projet (PRJ-AUT-01) : Mission Conseil Immobilier Almadies",
        ],
      },
    ],
  },
];

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState("companies");
  const [view, setView] = useState("tree");
  const [expanded, setExpanded] = useState(
    companies.map((company) => company.name)
  );

  const toggleCompany = (name) => {
    setExpanded((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  };

  return (
    <div className="space-y-6">
      {/* Titre */}
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Paramètres & Gouvernance
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Structure multi-entités, référentiel analytique, permissions RBAC
          et journal d’audit immuable
        </p>
      </header>

      {/* Onglets */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-medium transition ${
                selected
                  ? "bg-teal-600 text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "companies" && (
        <div className="space-y-5">
          {/* Organisation et affichage */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Organisation : Volkeno Group (4 entités · 10 business units)
            </h2>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                onClick={() => setView("tree")}
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium ${
                  view === "tree"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500"
                }`}
              >
                <Network size={14} />
                Arborescence
              </button>

              <button
                onClick={() => setView("table")}
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium ${
                  view === "table"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500"
                }`}
              >
                <Table2 size={14} />
                Tableau
              </button>
            </div>
          </div>

          {view === "tree" ? (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {companies.map((company) => {
                const isOpen = expanded.includes(company.name);

                return (
                  <section
                    key={company.name}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    {/* En-tête entreprise */}
                    <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
                      <div className="flex items-start gap-2">
                        <button
                          onClick={() => toggleCompany(company.name)}
                          className="mt-0.5 text-slate-400"
                        >
                          {isOpen ? (
                            <ChevronDown size={17} />
                          ) : (
                            <ChevronRight size={17} />
                          )}
                        </button>

                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">
                            {company.name}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">
                            {company.legal} · {company.ninea}
                          </p>
                        </div>
                      </div>

                      <span className="flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-green-600">
                        <CheckCircle2 size={14} />
                        Active
                      </span>
                    </div>

                    {/* Business units */}
                    {isOpen && (
                      <div className="space-y-2.5 pt-3">
                        {company.activities.map((activity) => (
                          <div
                            key={activity.name}
                            className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-3"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <span className="text-xs font-semibold text-slate-800">
                                {activity.name}
                              </span>

                              <span className="text-xs text-slate-500">
                                Resp. {activity.responsible}
                              </span>
                            </div>

                            {activity.details.length > 0 && (
                              <div className="mt-2 space-y-1">
                                {activity.details.map((detail) => (
                                  <p
                                    key={detail}
                                    className="text-xs leading-relaxed text-slate-500"
                                  >
                                    • {detail}
                                  </p>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}

                        <p className="pt-2 text-xs leading-relaxed text-slate-500">
                          Centres de coûts : {company.centers}
                        </p>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full min-w-[800px] text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Entreprise</th>
                    <th className="px-5 py-4">Forme juridique</th>
                    <th className="px-5 py-4">NINEA</th>
                    <th className="px-5 py-4">Business units</th>
                    <th className="px-5 py-4">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {companies.map((company) => (
                    <tr
                      key={company.name}
                      className="border-t border-slate-100"
                    >
                      <td className="px-5 py-4 font-semibold text-slate-800">
                        {company.name}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {company.legal}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {company.ninea}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {company.activities.length}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1 text-green-600">
                          <CheckCircle2 size={14} />
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Ajouter une entreprise */}
          <div className="flex justify-end">
            <button className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700">
              <Plus size={16} />
              Ajouter une entreprise
            </button>
          </div>
        </div>
      )}

      {/* Autres onglets */}
      {activeTab !== "companies" && (
        <section className="rounded-xl border border-slate-200 bg-white p-8">
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="mb-4 rounded-xl bg-teal-50 p-4 text-teal-700">
              {(() => {
                const Icon =
                  tabs.find((tab) => tab.id === activeTab)?.icon ||
                  SlidersHorizontal;
                return <Icon size={28} />;
              })()}
            </div>

            <h3 className="font-semibold text-slate-900">
              {tabs.find((tab) => tab.id === activeTab)?.label}
            </h3>

            <p className="mt-2 max-w-md text-sm text-slate-500">
              Cette rubrique sera configurée dans votre espace de gouvernance
              Easy Finance.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
