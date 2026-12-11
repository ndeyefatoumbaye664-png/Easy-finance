
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  Info,
  Clock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { PageHeader } from "../../../components/ui/PageHeader";

const engagements = [
  {
    reference: "ENG-2026-105",
    beneficiary: "SCI Immobilier Sacré-Cœur",
    company: "Volkeno",
    nature: "Loyers",
    amount: 850000,
    paid: 0,
    due: "05/12/2026",
    priority: "Haute",
    status: "Confirmé",
  },
  {
    reference: "ENG-2026-106",
    beneficiary: "SCI Campus Grand Yoff",
    company: "Bakeli",
    nature: "Loyers",
    amount: 650000,
    paid: 0,
    due: "05/12/2026",
    priority: "Haute",
    status: "Confirmé",
  },
  {
    reference: "ENG-2026-107",
    beneficiary: "Amazon Web Services EMEA",
    company: "Volkeno",
    nature: "Abonnements",
    amount: 485000,
    paid: 0,
    due: "28/11/2026",
    priority: "Haute",
    status: "Confirmé",
  },
  {
    reference: "ENG-2026-108",
    beneficiary: "Comptoir Textile Kaolack",
    company: "Fashion Art Design",
    nature: "Fournisseurs",
    amount: 720000,
    paid: 300000,
    due: "27/11/2026",
    priority: "Haute",
    status: "Partiellement payé",
  },
  {
    reference: "ENG-2026-109",
    beneficiary: "Dakar Tech Distribution",
    company: "Bakeli",
    nature: "Fournisseurs",
    amount: 1200000,
    paid: 400000,
    due: "21/11/2026",
    priority: "Haute",
    status: "En retard",
  },
  {
    reference: "ENG-2026-110",
    beneficiary: "Sonatel Business",
    company: "Bakeli",
    nature: "Abonnements",
    amount: 195000,
    paid: 0,
    due: "29/11/2026",
    priority: "Normale",
    status: "Confirmé",
  },
  {
    reference: "ENG-2026-111",
    beneficiary: "CBAO Échéance Prêt Équipement",
    company: "Volkeno",
    nature: "Emprunts",
    amount: 540000,
    paid: 0,
    due: "02/12/2026",
    priority: "Haute",
    status: "Confirmé",
  },
  {
    reference: "ENG-2026-112",
    beneficiary: "Consultants Cybersécurité Senior",
    company: "Volkeno",
    nature: "Prestataires",
    amount: 950000,
    paid: 0,
    due: "08/12/2026",
    priority: "Normale",
    status: "Confirmé",
  },
];

const recurringExpenses = [
  {
    beneficiary: "Loyer bureaux Sacré-Cœur",
    company: "Volkeno",
    nature: "Loyers",
    amount: 850000,
    frequency: "Mensuelle",
    nextDate: "05/12/2026",
  },
  {
    beneficiary: "Amazon Web Services",
    company: "Volkeno",
    nature: "Abonnements",
    amount: 485000,
    frequency: "Mensuelle",
    nextDate: "28/12/2026",
  },
  {
    beneficiary: "Sonatel Business",
    company: "Bakeli",
    nature: "Abonnements",
    amount: 195000,
    frequency: "Mensuelle",
    nextDate: "29/12/2026",
  },
];

const formatMoney = (amount) =>
  new Intl.NumberFormat("fr-FR").format(amount);

function StatCard({ title, value, subtitle, color = "text-slate-900" }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4">
      <p className="mb-2 text-xs text-slate-500">{title}</p>
      <p className={`font-mono text-xl font-semibold leading-7 ${color}`}>
        {value}
      </p>
      {subtitle && (
        <p className="mt-1 text-[11px] text-slate-400">{subtitle}</p>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Confirmé: "text-blue-600",
    "Partiellement payé": "text-amber-600",
    "En retard": "text-red-600",
    Payé: "text-emerald-600",
  };

  const Icon =
    status === "En retard"
      ? AlertCircle
      : status === "Partiellement payé"
        ? Clock
        : status === "Payé"
          ? CheckCircle2
          : Info;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium ${
        styles[status] || "text-slate-500"
      }`}
    >
      <Icon size={14} />
      {status}
    </span>
  );
}

export function PayablesPage() {
  const [activeTab, setActiveTab] = useState("debts");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes catégories");

  const filteredEngagements = useMemo(() => {
    return engagements.filter((item) => {
      const searchMatch =
        `${item.beneficiary} ${item.reference} ${item.company}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const categoryMatch =
        category === "Toutes catégories" || item.nature === category;

      return searchMatch && categoryMatch;
    });
  }, [search, category]);

  const filteredRecurring = recurringExpenses.filter((item) => {
    const searchMatch =
      `${item.beneficiary} ${item.company}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const categoryMatch =
      category === "Toutes catégories" || item.nature === category;

    return searchMatch && categoryMatch;
  });

  return (
    <div className="space-y-5">
      <PageHeader
        title="Dettes et engagements"
        description="Salaires, loyers, fournisseurs, impôts et charges récurrentes"
        action={
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white transition hover:bg-teal-700"
          >
            <Plus size={16} />
            Nouvel engagement
          </button>
        }
      />

      {/* Indicateurs financiers */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total restant à payer"
          value={
            <>
              13 525 000
              <br />
              FCFA
            </>
          }
        />
        <StatCard
          title="Montants échus (en retard)"
          value="1 040 000 FCFA"
          color="text-red-600"
        />
        <StatCard
          title="À payer sous 7 jours"
          value="7 590 000 FCFA"
          color="text-amber-600"
        />
        <StatCard
          title="À payer sous 30 jours"
          value={
            <>
              13 525 000
              <br />
              FCFA
            </>
          }
        />
        <StatCard
          title="Engagements récurrents / ..."
          value="7 990 000 FCFA"
          subtitle="10 charges suivies"
        />
      </div>

      {/* Onglets */}
      <div className="flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => setActiveTab("debts")}
          className={`rounded-md px-3 py-2 text-xs font-medium transition ${
            activeTab === "debts"
              ? "bg-white text-slate-800 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          Dettes & échéances (25)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("recurring")}
          className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium transition ${
            activeTab === "recurring"
              ? "bg-white text-slate-800 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <RefreshCw size={14} />
          Charges récurrentes (10)
        </button>
      </div>

      {/* Recherche et filtre */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_225px]">
          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher un bénéficiaire ou référence..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-xs outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-50"
            />
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-teal-500"
          >
            <option>Toutes catégories</option>
            <option>Loyers</option>
            <option>Abonnements</option>
            <option>Fournisseurs</option>
            <option>Emprunts</option>
            <option>Prestataires</option>
          </select>
        </div>
      </div>

      {/* Tableau des dettes */}
      {activeTab === "debts" ? (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  {[
                    "Bénéficiaire",
                    "Entreprise",
                    "Nature",
                    "Montant initial",
                    "Payé",
                    "Solde restant",
                    "Échéance",
                    "Priorité",
                    "Statut",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-4 py-4 text-[11px] font-medium text-slate-500"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredEngagements.map((item) => {
                  const remaining = item.amount - item.paid;

                  return (
                    <tr
                      key={item.reference}
                      className="border-b border-slate-200 last:border-0 hover:bg-slate-50/70"
                    >
                      <td className="px-4 py-3.5">
                        <p className="max-w-48 text-xs font-medium text-slate-800">
                          {item.beneficiary}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-slate-400">
                          {item.reference}
                        </p>
                      </td>

                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        {item.company}
                      </td>

                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        {item.nature}
                      </td>

                      <td className="px-4 py-3.5 text-right font-mono text-xs text-slate-600">
                        {formatMoney(item.amount)}
                      </td>

                      <td className="px-4 py-3.5 text-right font-mono text-xs text-emerald-600">
                        {formatMoney(item.paid)}
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <p className="font-mono text-xs font-semibold text-slate-800">
                          {formatMoney(remaining)}
                        </p>
                        <p className="font-mono text-[10px] text-slate-500">
                          FCFA
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-600">
                        {item.due}
                      </td>

                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        {item.priority}
                      </td>

                      <td className="px-4 py-3.5">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  );
                })}

                {filteredEngagements.length === 0 && (
                  <tr>
                    <td
                      colSpan={9}
                      className="px-4 py-12 text-center text-sm text-slate-400"
                    >
                      Aucun engagement trouvé.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
              <thead className="bg-slate-50">
                <tr>
                  {[
                    "Bénéficiaire",
                    "Entreprise",
                    "Nature",
                    "Montant",
                    "Fréquence",
                    "Prochaine échéance",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="border-b border-slate-200 px-4 py-4 text-[11px] font-medium text-slate-500"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredRecurring.map((item) => (
                  <tr
                    key={item.beneficiary}
                    className="border-b border-slate-200 last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 text-xs font-medium text-slate-800">
                      {item.beneficiary}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      {item.company}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      {item.nature}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-slate-700">
                      {formatMoney(item.amount)} FCFA
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      {item.frequency}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      {item.nextDate}
                    </td>
                  </tr>
                ))}

                {filteredRecurring.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center text-sm text-slate-400"
                    >
                      Aucune charge récurrente trouvée.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
