import { CheckCircle2, ChevronDown, ChevronRight, Network, Plus, Table2 } from "lucide-react";

export function CompanyDirectory({ companies, view, setView, expanded, toggleCompany }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Organisation : Volkeno Group (4 entités · 10 business units)
        </h2>
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {[
            { id: "tree", label: "Arborescence", Icon: Network },
            { id: "table", label: "Tableau", Icon: Table2 },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium ${
                view === id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
              }`}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
      </div>

      {view === "tree" ? (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {companies.map((company) => {
            const isOpen = expanded.includes(company.name);
            return (
              <section key={company.name} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
                  <div className="flex items-start gap-2">
                    <button onClick={() => toggleCompany(company.name)} className="mt-0.5 text-slate-400">
                      {isOpen ? <ChevronDown size={17} /> : <ChevronRight size={17} />}
                    </button>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">{company.name}</h3>
                      <p className="mt-1 text-xs text-slate-500">{company.legal} · {company.ninea}</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-green-600">
                    <CheckCircle2 size={14} /> Active
                  </span>
                </div>
                {isOpen && (
                  <div className="space-y-2.5 pt-3">
                    {company.activities.map((activity) => (
                      <div key={activity.name} className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-800">{activity.name}</span>
                          <span className="text-xs text-slate-500">Resp. {activity.responsible}</span>
                        </div>
                        {activity.details.length > 0 && (
                          <div className="mt-2 space-y-1">
                            {activity.details.map((detail) => (
                              <p key={detail} className="text-xs leading-relaxed text-slate-500">• {detail}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                    <p className="pt-2 text-xs leading-relaxed text-slate-500">Centres de coûts : {company.centers}</p>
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
                <tr key={company.name} className="border-t border-slate-100">
                  <td className="px-5 py-4 font-semibold text-slate-800">{company.name}</td>
                  <td className="px-5 py-4 text-slate-600">{company.legal}</td>
                  <td className="px-5 py-4 text-slate-600">{company.ninea}</td>
                  <td className="px-5 py-4 text-slate-600">{company.activities.length}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 text-green-600">
                      <CheckCircle2 size={14} /> Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="flex justify-end">
        <button className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700">
          <Plus size={16} /> Ajouter une entreprise
        </button>
      </div>
    </div>
  );
}
