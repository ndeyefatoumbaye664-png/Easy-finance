
import { useMemo, useState } from "react";
import {
  Plus,
  FileUp,
  Search,
  Clock3,
  AlertCircle,
  CheckCircle2,
  Info,
} from "lucide-react";

import { PageHeader } from "../../../components/ui/PageHeader";

const formatMoney = (value) =>
  new Intl.NumberFormat("fr-FR").format(value);

const receivables = [
  {
    id: 211,
    client: "Teranga Telecom SA",
    reference: "FAC-2026-211",
    company: "Volkeno",
    project: "PRJ-VLK-01",
    initial: 1050000,
    paid: 0,
    remaining: 1050000,
    dueDate: "11/10/2026",
    status: "En retard",
    delay: "45 j de retard",
    reminder: "18/11/2026",
  },
  {
    id: 212,
    client: "Banque Atlantique Dakar",
    reference: "FAC-2026-212",
    company: "Volkeno",
    project: "PRJ-RED-04",
    initial: 750000,
    paid: 340000,
    remaining: 410000,
    dueDate: "28/11/2026",
    status: "Partiellement réglé",
    reminder: "Aucune",
  },
  {
    id: 213,
    client: "Port Maritime du Sénégal",
    reference: "FAC-2026-213",
    company: "Volkeno",
    project: "PRJ-ESY-01",
    initial: 750000,
    paid: 0,
    remaining: 750000,
    dueDate: "05/12/2026",
    status: "À encaisser",
    reminder: "Aucune",
  },
  {
    id: 214,
    client: "SenAgro Industries",
    reference: "FAC-2026-214",
    company: "Bakeli",
    project: "PRJ-BKE-07",
    initial: 1350000,
    paid: 0,
    remaining: 1350000,
    dueDate: "26/11/2026",
    status: "À encaisser",
    reminder: "Aucune",
  },
  {
    id: 215,
    client: "Dakar Mobilité Urbaine",
    reference: "FAC-2026-215",
    company: "Bakeli",
    project: "PRJ-BKL-11",
    initial: 750000,
    paid: 750000,
    remaining: 0,
    dueDate: "20/10/2026",
    status: "Réglé",
    reminder: "Aucune",
  },
  {
    id: 216,
    client: "WestAfrica Pay",
    reference: "FAC-2026-216",
    company: "Fashion Art Design",
    project: "PRJ-FAD-03",
    initial: 2100000,
    paid: 0,
    remaining: 2100000,
    dueDate: "14/09/2026",
    status: "Litige",
    delay: "72 j de retard",
    reminder: "Aucune",
  },
  {
    id: 217,
    client: "Digital Services Afrique",
    reference: "FAC-2026-217",
    company: "Volkeno",
    project: "PRJ-VLK-02",
    initial: 950000,
    paid: 0,
    remaining: 950000,
    dueDate: "10/12/2026",
    status: "À encaisser",
    reminder: "Aucune",
  },
  {
    id: 218,
    client: "Africa Business Center",
    reference: "FAC-2026-218",
    company: "Bakeli",
    project: "PRJ-BKE-09",
    initial: 1250000,
    paid: 500000,
    remaining: 750000,
    dueDate: "25/11/2026",
    status: "Partiellement réglé",
    reminder: "02/12/2026",
  },
];

const statusStyles = {
  "En retard": "text-red-600",
  "Partiellement réglé": "text-amber-600",
  "À encaisser": "text-blue-600",
  "Réglé": "text-emerald-600",
  "Litige": "text-red-600",
};

function Status({ status }) {
  const Icon =
    status === "Réglé"
      ? CheckCircle2
      : status === "En retard" || status === "Litige"
        ? AlertCircle
        : status === "Partiellement réglé"
          ? Clock3
          : Info;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap font-medium ${
        statusStyles[status] || "text-slate-600"
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function MetricCard({ title, value, color = "text-slate-900", detail }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-[11px] font-medium text-slate-500">
        {title}
      </p>

      <p className={`mt-2 font-mono text-[20px] font-semibold leading-tight ${color}`}>
        {value}
      </p>

      {detail && (
        <p className="mt-2 text-[10px] text-slate-500">
          {detail}
        </p>
      )}
    </div>
  );
}

export function ReceivablesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous statuts");

  const filteredReceivables = useMemo(() => {
    return receivables.filter((item) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        item.client.toLowerCase().includes(searchValue) ||
        item.reference.toLowerCase().includes(searchValue) ||
        item.company.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "Tous statuts" ||
        item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  return (
    <div className="space-y-5">

      {/* EN-TÊTE */}
      <PageHeader
        title="Créances clients"
        description="Suivi des factures à encaisser · Une créance non encaissée ne modifie pas la trésorerie réelle"
        action={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => alert("Fonction d'import Excel à connecter.")}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <FileUp size={15} />
              Importer depuis Excel
            </button>

            <button
              type="button"
              onClick={() => alert("Formulaire de nouvelle créance à connecter.")}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white transition hover:bg-teal-700"
            >
              <Plus size={16} />
              Nouvelle créance
            </button>
          </div>
        }
      />

      {/* INDICATEURS */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

        <MetricCard
          title="Total des créances"
          value={<>33 600 000<br />FCFA</>}
        />

        <MetricCard
          title="Créances échues (en retard)"
          value={<>18 600 000<br />FCFA</>}
          color="text-red-600"
        />

        <MetricCard
          title="Créances non échues"
          value={<>15 000 000<br />FCFA</>}
        />

        <MetricCard
          title="Attendus à 30 jours"
          value={<>15 000 000<br />FCFA</>}
          color="text-emerald-600"
        />

        <MetricCard
          title="Taux de recouvrement"
          value="17 %"
          detail="Sur portefeuille total"
        />

      </div>

      {/* BALANCE ÂGÉE */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">

        <h2 className="mb-3 text-sm font-semibold text-slate-900">
          Balance âgée des créances
        </h2>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-[10px] text-slate-500">Non échues</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-800">
              15 000 000 FCFA
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-[10px] text-slate-500">Retard 1–30 j</p>
            <p className="mt-1 font-mono text-sm font-semibold text-amber-600">
              4 650 000 FCFA
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-[10px] text-slate-500">Retard 31–60 j</p>
            <p className="mt-1 font-mono text-sm font-semibold text-amber-600">
              4 800 000 FCFA
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-[10px] text-slate-500">Retard 61–90 j</p>
            <p className="mt-1 font-mono text-sm font-semibold text-red-600">
              4 800 000 FCFA
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-[10px] text-slate-500">Retard &gt; 90 j</p>
            <p className="mt-1 font-mono text-sm font-semibold text-red-600">
              4 350 000 FCFA
            </p>
          </div>

        </div>
      </section>

      {/* RECHERCHE ET FILTRES */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">

        <div className="flex flex-col gap-3 md:flex-row">

          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un client ou une référence facture..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-xs outline-none transition placeholder:text-slate-400 focus:border-teal-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-teal-500 md:w-52"
          >
            <option>Tous statuts</option>
            <option>En retard</option>
            <option>Partiellement réglé</option>
            <option>À encaisser</option>
            <option>Réglé</option>
            <option>Litige</option>
          </select>

        </div>
      </section>

      {/* TABLEAU DES CRÉANCES */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1050px] border-collapse text-left">

            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200 text-[11px] text-slate-500">

                <th className="px-4 py-4 font-medium">
                  Client / Facture
                </th>

                <th className="px-4 py-4 font-medium">
                  Entreprise /<br />Projet
                </th>

                <th className="px-4 py-4 text-right font-medium">
                  Montant<br />initial
                </th>

                <th className="px-4 py-4 text-right font-medium">
                  Encaissé
                </th>

                <th className="px-4 py-4 text-right font-medium">
                  Reste à<br />encaisser
                </th>

                <th className="px-4 py-4 font-medium">
                  Échéance /<br />Retard
                </th>

                <th className="px-4 py-4 font-medium">
                  Statut
                </th>

                <th className="px-4 py-4 font-medium">
                  Dernière<br />relance
                </th>

              </tr>
            </thead>

            <tbody>
              {filteredReceivables.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-100 text-[11px] transition hover:bg-slate-50"
                >

                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-800">
                      {item.client}
                    </p>

                    <p className="mt-1 font-mono text-[10px] text-slate-500">
                      {item.reference}
                    </p>
                  </td>

                  <td className="px-4 py-3">
                    <p className="text-slate-700">
                      {item.company}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.project}
                    </p>
                  </td>

                  <td className="px-4 py-3 text-right font-mono text-slate-600 whitespace-nowrap">
                    {formatMoney(item.initial)}
                  </td>

                  <td className="px-4 py-3 text-right font-mono text-emerald-600 whitespace-nowrap">
                    {formatMoney(item.paid)}
                  </td>

                  <td className="px-4 py-3 text-right font-mono font-semibold text-slate-800 whitespace-nowrap">
                    {formatMoney(item.remaining)}
                    <span className="block text-[10px]">FCFA</span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <p className="text-slate-700">
                      {item.dueDate}
                    </p>

                    {item.delay && (
                      <p className="mt-1 text-[10px] text-red-600">
                        {item.delay}
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-3">
                    <Status status={item.status} />
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                    {item.reminder}
                  </td>

                </tr>
              ))}

              {filteredReceivables.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center text-xs text-slate-500"
                  >
                    Aucune créance ne correspond à votre recherche.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-4 py-3 text-[11px] text-slate-500">
          <span>
            {filteredReceivables.length} créance(s) affichée(s)
          </span>

          <span>
            Données de démonstration · Prototype V1
          </span>
        </div>

      </section>

    </div>
  );
}
