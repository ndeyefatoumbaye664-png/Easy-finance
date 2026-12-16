
import { useMemo, useState } from "react";
import { Modal } from "../../../components/ui/Modal";
import { MetricCard } from "../../../components/ui/MetricCard";
import { PageHeader } from "../../../components/ui/PageHeader";
import {
  Plus, Search, Filter, Download, Upload, FileSpreadsheet,
  X, ArrowDownLeft, ArrowUpRight, Paperclip, ShieldCheck,
  CheckCircle2, Clock, RotateCcw, Eye, Info, History
} from "lucide-react";

const initialTransactions = [
  {
    id: 1,
    date: "24/11/2026",
    reference: "EF-202611-0281",
    label: "Locations espaces coworking Dakar (24/11)",
    detail: "Membres Bakeli Work",
    type: "Encaissement",
    category: "Autres encaissements opérationnels",
    company: "Bakeli",
    business: "Bakeli Work",
    project: "Cohorte Novembre 2026",
    account: "Bakeli School — Caisse Dakar",
    amount: 110000,
    direction: "Entrée",
    internal: false,
    status: "Validée",
    author: "Ndeye Fatou Seck",
    validator: "Samba Thiam",
    createdAt: "24/11/2026 à 09:15",
    validatedAt: "24/11/2026 à 16:20",
    attachments: ["Recu_Wave_EasySuite_Pro.png"],
  },
  {
    id: 2,
    date: "24/11/2026",
    reference: "EF-202611-0279",
    label: "Fournitures campus et maintenance",
    detail: "Fournisseurs locaux",
    type: "Décaissement",
    category: "Fournitures",
    company: "Bakeli",
    business: "Bakeli School",
    account: "Bakeli School — Caisse Dakar",
    amount: 75000,
    direction: "Sortie",
    internal: false,
    status: "Validée",
    author: "Ndeye Fatou Seck",
    validator: "Samba Thiam",
    createdAt: "24/11/2026 à 10:30",
    attachments: []
  },
  {
    id: 3,
    date: "24/11/2026",
    reference: "EF-202611-0265",
    label: "Règlement facture Teranga Telecom",
    detail: "Abonnement téléphonique",
    type: "Décaissement",
    category: "Télécommunications",
    company: "Volkeno",
    business: "Volkeno",
    account: "Volkeno — Banque principale",
    amount: 185000,
    direction: "Sortie",
    internal: false,
    status: "Validée",
    author: "Ndeye Fatou Seck",
    validator: "Samba Thiam",
    createdAt: "24/11/2026 à 11:00",
    attachments: []
  },
  {
    id: 4,
    date: "23/11/2026",
    reference: "EF-202611-0260",
    label: "Paiement prestation client",
    detail: "Facture client #2026-118",
    type: "Encaissement",
    category: "Ventes",
    company: "Volkeno",
    business: "Volkeno",
    account: "Volkeno — Banque principale",
    amount: 1885000,
    direction: "Entrée",
    internal: false,
    status: "Validée",
    author: "Ndeye Fatou Seck",
    validator: "Samba Thiam",
    createdAt: "23/11/2026 à 09:30",
    attachments: []
  },
  {
    id: 5,
    date: "23/11/2026",
    reference: "EF-202611-0258",
    label: "Transfert vers compte Wave",
    detail: "Mouvement de trésorerie",
    type: "Transfert interne",
    category: "Transfert",
    company: "Volkeno",
    business: "Volkeno",
    account: "Banque principale → Wave",
    amount: 500000,
    direction: "Transfert",
    internal: true,
    status: "Validée",
    author: "Ndeye Fatou Seck",
    validator: "Samba Thiam",
    createdAt: "23/11/2026 à 14:00",
    attachments: []
  },
  {
    id: 6,
    date: "22/11/2026",
    reference: "EF-202611-0249",
    label: "Paiement abonnement logiciel",
    detail: "Outils et licences",
    type: "Décaissement",
    category: "Logiciels",
    company: "Volkeno",
    business: "Volkeno",
    account: "Volkeno — Banque principale",
    amount: 125000,
    direction: "Sortie",
    internal: false,
    status: "En attente",
    author: "Ndeye Fatou Seck",
    validator: "Non assigné",
    createdAt: "22/11/2026 à 10:15",
    attachments: []
  },
  {
    id: 7,
    date: "21/11/2026",
    reference: "EF-202611-0241",
    label: "Encaissement formation",
    detail: "Inscription formation",
    type: "Encaissement",
    category: "Formation",
    company: "Bakeli",
    business: "Bakeli School",
    account: "Wave Business",
    amount: 350000,
    direction: "Entrée",
    internal: false,
    status: "Validée",
    author: "Ndeye Fatou Seck",
    validator: "Samba Thiam",
    createdAt: "21/11/2026 à 09:00",
    attachments: []
  },
  {
    id: 8,
    date: "20/11/2026",
    reference: "EF-202611-0232",
    label: "Loyer bureaux",
    detail: "Loyer mensuel",
    type: "Décaissement",
    category: "Loyer",
    company: "Volkeno",
    business: "Volkeno",
    account: "Volkeno — Banque principale",
    amount: 650000,
    direction: "Sortie",
    internal: false,
    status: "Validée",
    author: "Ndeye Fatou Seck",
    validator: "Samba Thiam",
    createdAt: "20/11/2026 à 08:30",
    attachments: []
  },
];

const money = (value) =>
  `${new Intl.NumberFormat("fr-FR").format(Math.abs(value))} FCFA`;

export function TransactionsPage() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recent");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    direction: "Toutes",
    company: "Toutes",
    account: "Tous",
  });
  const [selected, setSelected] = useState([]);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    label: "",
    detail: "",
    company: "Volkeno",
    account: "Volkeno — Banque principale",
    direction: "Entrée",
    amount: "",
  });

  const filtered = useMemo(() => {
    const result = transactions.filter((item) => {
      const query = `${item.label} ${item.detail} ${item.reference} ${item.company} ${item.account}`.toLowerCase();
      return (
        query.includes(search.toLowerCase()) &&
        (filters.direction === "Toutes" || item.direction === filters.direction) &&
        (filters.company === "Toutes" || item.company === filters.company) &&
        (filters.account === "Tous" || item.account === filters.account)
      );
    });

    return result.sort((a, b) => {
      const parseDate = (date) => date.split("/").reverse().join("");
      return sort === "recent"
        ? parseDate(b.date).localeCompare(parseDate(a.date))
        : parseDate(a.date).localeCompare(parseDate(b.date));
    });
  }, [transactions, search, sort, filters]);

  const external = filtered.filter((item) => !item.internal);
  const incoming = external
    .filter((item) => item.direction === "Entrée")
    .reduce((sum, item) => sum + item.amount, 0);
  const outgoing = external
    .filter((item) => item.direction === "Sortie")
    .reduce((sum, item) => sum + item.amount, 0);
  const internalTotal = filtered
    .filter((item) => item.internal)
    .reduce((sum, item) => sum + item.amount, 0);

  function addTransaction(event) {
    event.preventDefault();
    const amount = Number(form.amount);
    if (!form.label.trim() || amount <= 0) return;

    const transaction = {
      id: Date.now(),
      date: new Date().toLocaleDateString("fr-FR"),
      reference: `EF-${Date.now()}`,
      label: form.label,
      detail: form.detail || "Opération saisie manuellement",
      type: form.direction === "Entrée" ? "Encaissement" : "Décaissement",
      category: "Opération",
      company: form.company,
      business: form.company,
      account: form.account,
      amount,
      direction: form.direction,
      internal: false,
      status: "En attente",
      author: "Utilisateur connecté",
      validator: "En attente de validation",
      createdAt: new Date().toLocaleString("fr-FR"),
      attachments: [],
    };

    setTransactions((current) => [transaction, ...current]);
    setShowForm(false);
    setForm({
      label: "",
      detail: "",
      company: "Volkeno",
      account: "Volkeno — Banque principale",
      direction: "Entrée",
      amount: "",
    });
  }

  function exportCSV() {
    const header = ["Date", "Référence", "Libellé", "Type", "Entreprise", "Compte", "Montant"];
    const rows = filtered.map((item) => [
      item.date, item.reference, item.label, item.type,
      item.company, item.account, item.amount,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(";"))
      .join("\n");
    const url = URL.createObjectURL(
      new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "journal-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function importCSV(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const lines = String(reader.result).split(/\r?\n/).slice(1).filter(Boolean);
      const imported = lines.map((line, index) => {
        const columns = line.split(/[;,]/).map((value) => value.replace(/^"|"$/g, ""));
        const amount = Number(columns[6]?.replace(/[^\d.-]/g, "")) || 0;

        return {
          id: Date.now() + index,
          date: columns[0] || new Date().toLocaleDateString("fr-FR"),
          reference: columns[1] || `IMPORT-${index + 1}`,
          label: columns[2] || "Opération importée",
          detail: "Import CSV",
          type: columns[3] || "Opération",
          category: "Import",
          company: columns[4] || "Volkeno",
          business: columns[4] || "Volkeno",
          account: columns[5] || "Compte importé",
          amount,
          direction: columns[3]?.toLowerCase().includes("décaissement") ? "Sortie" : "Entrée",
          internal: false,
          status: "En attente",
          author: "Import CSV",
          validator: "En attente de validation",
          createdAt: new Date().toLocaleString("fr-FR"),
          attachments: [],
        };
      });

      setTransactions((current) => [...imported, ...current]);
      event.target.value = "";
    };
    reader.readAsText(file);
  }

  function toggleSelection(id) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function addAttachment(event) {
    const files = Array.from(event.target.files || []);
    if (!selectedTransaction || files.length === 0) return;

    const names = files.map((file) => file.name);
    const updated = {
      ...selectedTransaction,
      attachments: [...(selectedTransaction.attachments || []), ...names],
    };

    setTransactions((current) =>
      current.map((item) => item.id === updated.id ? updated : item)
    );
    setSelectedTransaction(updated);
    event.target.value = "";
  }

  function reverseTransaction() {
    if (!selectedTransaction) return;

    const confirmed = window.confirm(
      "Voulez-vous vraiment contrepasser cette opération ? Cette action sera ajoutée à l'historique."
    );
    if (!confirmed) return;

    const updated = {
      ...selectedTransaction,
      status: "Contrepassée",
      reversedAt: new Date().toLocaleString("fr-FR"),
    };

    setTransactions((current) =>
      current.map((item) => item.id === updated.id ? updated : item)
    );
    setSelectedTransaction(updated);
  }

  return (
    <div className="space-y-5 text-slate-800">
      <PageHeader
        compact
        eyebrow=""
        title="Journal des transactions"
        description={`${filtered.length} opération(s) affichée(s) · Distinction stricte entre flux externes et transferts internes`}
        action={
          <div className="flex flex-wrap gap-2">
            <label className={
              "flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 " +
              "text-xs font-medium hover:bg-slate-50"
            }>
              <Upload size={14} /> Importer
              <input type="file" accept=".csv,text/csv" onChange={importCSV} className="hidden" />
            </label>
            <button onClick={exportCSV}
              className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium hover:bg-slate-50">
              <Download size={14} /> Exporter
            </button>
            <button onClick={() => setShowForm(true)}
              className="flex h-9 items-center gap-2 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white hover:bg-teal-700">
              <Plus size={16} /> Ajouter
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <MetricCard
          variant="transactions"
          title="Entrées externes (filtrées)"
          value={`+${money(incoming)}`}
          tone="positive"
        />
        <MetricCard
          variant="transactions"
          title="Sorties externes (filtrées)"
          value={`-${money(outgoing)}`}
        />
        <MetricCard
          variant="transactions"
          title="Transferts internes (neutralisés)"
          value={money(internalTotal)}
          tone="muted"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 xl:flex-row">
          <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-200 px-3">
            <Search size={17} className="shrink-0 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par libellé, référence, client ou fournisseur..."
              className="w-full min-w-0 text-xs outline-none placeholder:text-slate-400"
            />
          </div>
          <select value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none">
            <option value="recent">Plus récentes</option>
            <option value="old">Plus anciennes</option>
          </select>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-medium ${
              showFilters
                ? "border-teal-200 bg-teal-50 text-teal-700"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Filter size={15} /> Filtres
          </button>
        </div>

        {showFilters && (
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-3">
            <label className="space-y-1 text-[11px] text-slate-500">
              Nature du flux
              <select value={filters.direction}
                onChange={(e) => setFilters({ ...filters, direction: e.target.value })}
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800">
                <option>Toutes</option><option>Entrée</option><option>Sortie</option><option>Transfert</option>
              </select>
            </label>
            <label className="space-y-1 text-[11px] text-slate-500">
              Entreprise
              <select value={filters.company}
                onChange={(e) => setFilters({ ...filters, company: e.target.value })}
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800">
                <option>Toutes</option><option>Volkeno</option><option>Bakeli</option>
              </select>
            </label>
            <label className="space-y-1 text-[11px] text-slate-500">
              Compte
              <select value={filters.account}
                onChange={(e) => setFilters({ ...filters, account: e.target.value })}
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800">
                <option>Tous</option>
                {[...new Set(transactions.map((item) => item.account))].map((account) => (
                  <option key={account}>{account}</option>
                ))}
              </select>
            </label>
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] table-fixed text-left">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] text-slate-500">
              <tr>
                <th className="w-9 p-3">
                  <input
                    type="checkbox"
                    checked={filtered.length > 0 && selected.length === filtered.length}
                    onChange={(e) => setSelected(e.target.checked ? filtered.map((item) => item.id) : [])}
                  />
                </th>
                <th className="w-[85px] p-3 font-medium">Date</th>
                <th className="w-[135px] p-3 font-medium">Référence</th>
                <th className="w-[230px] p-3 font-medium">Libellé</th>
                <th className="w-[160px] p-3 font-medium">Type / Catégorie</th>
                <th className="w-[150px] p-3 font-medium">Entreprise / BU</th>
                <th className="w-[180px] p-3 font-medium">Compte</th>
                <th className="w-[145px] p-3 text-right font-medium">Montant</th>
              </tr>
            </thead>
            <tbody className="text-[11px]">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelectedTransaction(item)}
                  className="cursor-pointer border-b border-slate-100 last:border-0 hover:bg-teal-50/40"
                  title="Cliquer pour consulter les détails"
                >
                  <td className="p-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selected.includes(item.id)}
                      onChange={() => toggleSelection(item.id)}
                    />
                  </td>
                  <td className="whitespace-nowrap p-3 text-slate-600">{item.date}</td>
                  <td className="whitespace-nowrap p-3 font-mono text-slate-500">{item.reference}</td>
                  <td className="p-3">
                    <p className="truncate font-medium text-slate-800">{item.label}</p>
                    <p className="truncate text-[10px] text-slate-500">{item.detail}</p>
                  </td>
                  <td className="p-3">
                    <p className="truncate text-slate-700">{item.type}</p>
                    <p className="truncate text-[10px] text-slate-500">{item.category}</p>
                  </td>
                  <td className="p-3">
                    <p className="truncate text-slate-700">{item.company}</p>
                    <p className="truncate text-[10px] text-slate-500">{item.business}</p>
                  </td>
                  <td className="p-3">
                    <p className="truncate text-slate-600">{item.account}</p>
                  </td>
                  <td
                    className={`whitespace-nowrap p-3 text-right font-mono font-semibold ${
                      item.direction === "Entrée"
                        ? "text-emerald-600"
                        : item.direction === "Sortie"
                          ? "text-slate-800"
                          : "text-slate-500"
                    }`}
                  >
                    {item.direction === "Entrée" ? "+" : item.direction === "Sortie" ? "-" : ""}
                    {money(item.amount)}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="8" className="p-10 text-center text-xs text-slate-500">Aucune transaction ne correspond à votre recherche.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 text-[11px] text-slate-500">
          <span>{selected.length} sélectionnée(s) · {filtered.length} opération(s)</span>
          <span>Prototype V1 · Données fictives</span>
        </div>
      </div>

      {/* Formulaire d'ajout */}
      {showForm && (
        <Modal
          backdropClassName="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4"
          panelClassName="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Ajouter une transaction</h2>
            <button onClick={() => setShowForm(false)} className="rounded-lg p-2 hover:bg-slate-100"><X size={18} /></button>
          </div>
          <form onSubmit={addTransaction} className="grid gap-3">
            <input required
              placeholder="Libellé de l'opération"
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              className="h-10 rounded-lg border px-3 text-sm" />
            <input placeholder="Client, fournisseur ou détail"
              value={form.detail}
              onChange={(e) => setForm({ ...form, detail: e.target.value })}
              className="h-10 rounded-lg border px-3 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <select value={form.direction}
                onChange={(e) => setForm({ ...form, direction: e.target.value })}
                className="h-10 rounded-lg border px-3 text-sm"><option>Entrée</option><option>Sortie</option></select>
              <input required
                type="number"
                min="1"
                placeholder="Montant FCFA"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="h-10 rounded-lg border px-3 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="h-10 rounded-lg border px-3 text-sm"><option>Volkeno</option><option>Bakeli</option></select>
              <select value={form.account}
                onChange={(e) => setForm({ ...form, account: e.target.value })}
                className="h-10 rounded-lg border px-3 text-sm"
              >
                <option>Volkeno — Banque principale</option>
                <option>Wave Business</option>
                <option>Bakeli School — Caisse Dakar</option>
              </select>
            </div>
            <button
              type="submit"
              className="mt-2 h-10 rounded-lg bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Enregistrer l'opération
            </button>
          </form>
        </Modal>
      )}

      {/* Panneau latéral de détails */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-[110] flex justify-end">
          <button
            aria-label="Fermer les détails"
            onClick={() => setSelectedTransaction(null)}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />

          <aside className="relative z-10 flex h-full w-full max-w-[590px] flex-col bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
              <div className="min-w-0">
                <h2 className="text-lg font-semibold leading-snug text-slate-900">
                  {selectedTransaction.label}
                </h2>
                <p className="mt-1 text-[11px] text-slate-500">
                  Référence {selectedTransaction.reference} · Enregistrée le {selectedTransaction.date}
                </p>
              </div>
              <button
                onClick={() => setSelectedTransaction(null)}
                className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    {selectedTransaction.type}
                  </span>
                  <span className={`flex items-center gap-1.5 text-xs font-medium ${
                    selectedTransaction.status === "Validée"
                      ? "text-emerald-600"
                      : selectedTransaction.status === "Contrepassée"
                        ? "text-red-600"
                        : "text-amber-600"
                  }`}>
                    {selectedTransaction.status === "Validée" ? <CheckCircle2 size={15} /> : <Clock size={15} />}
                    {selectedTransaction.status}
                  </span>
                </div>
                <p className={`mt-1 font-mono text-2xl font-bold ${
                  selectedTransaction.direction === "Entrée" ? "text-emerald-600" : "text-slate-900"
                }`}>
                  {selectedTransaction.direction === "Entrée" ? "+" : selectedTransaction.direction === "Sortie" ? "-" : ""}
                  {money(selectedTransaction.amount)}
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-teal-100 bg-teal-50/60 p-3">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-teal-600" />
                <p className="text-xs leading-relaxed text-slate-600">
                  {"Cette opération est enregistrée dans Easy Finance. Toute " +
                    "correction doit être effectuée par une écriture de " +
                    "contrepassation liée afin de conserver la traçabilité."}
                </p>
              </div>

              <section>
                <h3 className="mb-4 text-sm font-semibold text-slate-900">Informations de l'opération</h3>
                <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                  {[
                    ["Compte financier", selectedTransaction.account],
                    ["Entreprise", selectedTransaction.company],
                    ["Catégorie", selectedTransaction.category],
                    ["Tiers concerné", selectedTransaction.detail],
                    ["Business unit", selectedTransaction.business || "Non renseignée"],
                    ["Projet", selectedTransaction.project || "Non renseigné"],
                    ["Auteur", selectedTransaction.author || "Non renseigné"],
                    ["Validateur", selectedTransaction.validator || "Non renseigné"],
                  ].map(([label, value]) => (
                    <div key={label} className="min-w-0">
                      <p className="text-[11px] text-slate-500">{label}</p>
                      <p className="mt-1 break-words text-xs font-medium text-slate-800">{value}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="border-t border-slate-200 pt-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Pièces justificatives ({selectedTransaction.attachments?.length || 0})
                  </h3>
                  <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-teal-700 hover:text-teal-800">
                    <Paperclip size={14} /> Ajouter un justificatif
                    <input type="file" multiple className="hidden" onChange={addAttachment} />
                  </label>
                </div>

                {selectedTransaction.attachments?.length > 0 ? (
                  <div className="space-y-2">
                    {selectedTransaction.attachments.map((file, index) => (
                      <div key={`${file}-${index}`} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
                        <FileSpreadsheet size={17} className="shrink-0 text-teal-600" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-slate-800">{file}</p>
                          <p className="text-[10px] text-slate-500">Justificatif associé à cette opération</p>
                        </div>
                        <Eye size={15} className="text-slate-400" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-xs text-slate-500">
                    Aucun justificatif associé à cette transaction.
                  </p>
                )}
              </section>

              <section className="border-t border-slate-200 pt-5">
                <div className="mb-4 flex items-center gap-2">
                  <History size={16} className="text-teal-600" />
                  <h3 className="text-sm font-semibold text-slate-900">Historique et traçabilité</h3>
                </div>
                <div className="relative ml-2 space-y-4 border-l border-slate-200 pl-5">
                  <div className="relative">
                    <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-teal-600 ring-4 ring-white" />
                    <p className="text-xs font-medium text-slate-800">Transaction créée</p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {selectedTransaction.createdAt || selectedTransaction.date} · {selectedTransaction.author || "Utilisateur"}
                    </p>
                  </div>
                  {selectedTransaction.attachments?.length > 0 && (
                    <div className="relative">
                      <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-teal-600 ring-4 ring-white" />
                      <p className="text-xs font-medium text-slate-800">Justificatif associé</p>
                      <p className="mt-1 text-[10px] text-slate-500">{selectedTransaction.date} · {selectedTransaction.author || "Utilisateur"}</p>
                    </div>
                  )}
                  {selectedTransaction.status === "Validée" && (
                    <div className="relative">
                      <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-teal-600 ring-4 ring-white" />
                      <p className="text-xs font-medium text-slate-800">Transaction validée</p>
                      <p className="mt-1 text-[10px] text-slate-500">
                        {selectedTransaction.validatedAt || selectedTransaction.date} · {selectedTransaction.validator || "Validateur"}
                      </p>
                    </div>
                  )}
                  {selectedTransaction.status === "Contrepassée" && (
                    <div className="relative">
                      <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-red-500 ring-4 ring-white" />
                      <p className="text-xs font-medium text-red-600">Transaction contrepassée</p>
                      <p className="mt-1 text-[10px] text-slate-500">{selectedTransaction.reversedAt}</p>
                    </div>
                  )}
                </div>
              </section>
            </div>

            <div className="border-t border-slate-200 bg-white p-5">
              <button
                onClick={reverseTransaction}
                disabled={selectedTransaction.status === "Contrepassée"}
                className={
                  "flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm " +
                  "font-medium text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed " +
                  "disabled:opacity-50"
                }
              >
                <RotateCcw size={16} />
                {selectedTransaction.status === "Contrepassée"
                  ? "Transaction déjà contrepassée"
                  : "Contrepasser / Annuler avec traçabilité"}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
