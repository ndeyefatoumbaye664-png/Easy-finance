
import { useMemo, useState } from "react";
import {
  Plus, Search, Filter, Download, Upload, FileSpreadsheet,
  X, ArrowDownLeft, ArrowUpRight
} from "lucide-react";

const initialTransactions = [
  { id: 1, date: "24/11/2026", reference: "EF-202611-0281", label: "Locations espaces coworking Daka...", detail: "Membres Bakeli Work", type: "Encaissement", category: "Autres encaissements", company: "Bakeli", business: "Bakeli Work · PRJ-BKL-11", account: "Bakeli School — Caisse D...", amount: 110000, direction: "Entrée", internal: false },
  { id: 2, date: "24/11/2026", reference: "EF-202611-0279", label: "Fournitures campus et maintenanc...", detail: "Fournisseurs locaux", type: "Décaissement", category: "Fournitures", company: "Bakeli", business: "Bakeli School", account: "Bakeli School — Caisse D...", amount: 75000, direction: "Sortie", internal: false },
  { id: 3, date: "24/11/2026", reference: "EF-202611-0265", label: "Règlement facture Teranga Telecom", detail: "Abonnement téléphonique", type: "Décaissement", category: "Télécommunications", company: "Volkeno", business: "Volkeno", account: "Volkeno — Banque principale", amount: 185000, direction: "Sortie", internal: false },
  { id: 4, date: "23/11/2026", reference: "EF-202611-0260", label: "Paiement prestation client", detail: "Facture client #2026-118", type: "Encaissement", category: "Ventes", company: "Volkeno", business: "Volkeno", account: "Volkeno — Banque principale", amount: 1885000, direction: "Entrée", internal: false },
  { id: 5, date: "23/11/2026", reference: "EF-202611-0258", label: "Transfert vers compte Wave", detail: "Mouvement de trésorerie", type: "Transfert interne", category: "Transfert", company: "Volkeno", business: "Volkeno", account: "Banque principale → Wave", amount: 500000, direction: "Transfert", internal: true },
  { id: 6, date: "22/11/2026", reference: "EF-202611-0249", label: "Paiement abonnement logiciel", detail: "Outils et licences", type: "Décaissement", category: "Logiciels", company: "Volkeno", business: "Volkeno", account: "Volkeno — Banque principale", amount: 125000, direction: "Sortie", internal: false },
  { id: 7, date: "21/11/2026", reference: "EF-202611-0241", label: "Encaissement formation", detail: "Inscription formation", type: "Encaissement", category: "Formation", company: "Bakeli", business: "Bakeli School", account: "Wave Business", amount: 350000, direction: "Entrée", internal: false },
  { id: 8, date: "20/11/2026", reference: "EF-202611-0232", label: "Loyer bureaux", detail: "Loyer mensuel", type: "Décaissement", category: "Loyer", company: "Volkeno", business: "Volkeno", account: "Volkeno — Banque principale", amount: 650000, direction: "Sortie", internal: false },
];

const money = (value) => `${new Intl.NumberFormat("fr-FR").format(value)} FCFA`;

export function TransactionsPage() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recent");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ direction: "Toutes", company: "Toutes", account: "Tous" });
  const [selected, setSelected] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ label: "", detail: "", company: "Volkeno", account: "Volkeno — Banque principale", direction: "Entrée", amount: "" });

  const filtered = useMemo(() => {
    const result = transactions.filter((item) => {
      const query = `${item.label} ${item.detail} ${item.reference} ${item.company} ${item.account}`.toLowerCase();
      return query.includes(search.toLowerCase()) &&
        (filters.direction === "Toutes" || item.direction === filters.direction) &&
        (filters.company === "Toutes" || item.company === filters.company) &&
        (filters.account === "Tous" || item.account === filters.account);
    });
    return result.sort((a, b) => {
      const parseDate = (date) => date.split("/").reverse().join("");
      return sort === "recent" ? parseDate(b.date).localeCompare(parseDate(a.date)) : parseDate(a.date).localeCompare(parseDate(b.date));
    });
  }, [transactions, search, sort, filters]);

  const external = filtered.filter((item) => !item.internal);
  const incoming = external.filter((item) => item.direction === "Entrée").reduce((sum, item) => sum + item.amount, 0);
  const outgoing = external.filter((item) => item.direction === "Sortie").reduce((sum, item) => sum + item.amount, 0);
  const internalTotal = filtered.filter((item) => item.internal).reduce((sum, item) => sum + item.amount, 0);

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
    };
    setTransactions((current) => [transaction, ...current]);
    setShowForm(false);
    setForm({ label: "", detail: "", company: "Volkeno", account: "Volkeno — Banque principale", direction: "Entrée", amount: "" });
  }

  function exportCSV() {
    const header = ["Date", "Référence", "Libellé", "Type", "Entreprise", "Compte", "Montant"];
    const rows = filtered.map((item) => [item.date, item.reference, item.label, item.type, item.company, item.account, item.amount]);
    const csv = [header, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(";")).join("\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" }));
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
        };
      });
      setTransactions((current) => [...imported, ...current]);
      event.target.value = "";
    };
    reader.readAsText(file);
  }

  function toggleSelection(id) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return (
    <div className="space-y-5 text-slate-800">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[25px] font-bold tracking-tight text-slate-900">Journal des transactions</h1>
          <p className="text-xs text-slate-500">{filtered.length} opération(s) affichée(s) · Distinction stricte entre flux externes et transferts internes</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium hover:bg-slate-50">
            <Upload size={14} /> Importer
            <input type="file" accept=".csv,text/csv" onChange={importCSV} className="hidden" />
          </label>
          <button onClick={exportCSV} className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium hover:bg-slate-50">
            <Download size={14} /> Exporter
          </button>
          <button onClick={() => setShowForm(true)} className="flex h-9 items-center gap-2 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white hover:bg-teal-700">
            <Plus size={16} /> Ajouter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-[11px] text-slate-500">Entrées externes (filtrées)</p>
          <p className="mt-1 font-mono text-xl font-semibold text-emerald-600">+{money(incoming)}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-[11px] text-slate-500">Sorties externes (filtrées)</p>
          <p className="mt-1 font-mono text-xl font-semibold text-slate-900">-{money(outgoing)}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-[11px] text-slate-500">Transferts internes (neutralisés)</p>
          <p className="mt-1 font-mono text-xl font-semibold text-slate-600">{money(internalTotal)}</p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 xl:flex-row">
          <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-200 px-3">
            <Search size={17} className="shrink-0 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher par libellé, référence, client ou fournisseur..." className="w-full min-w-0 text-xs outline-none placeholder:text-slate-400" />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none">
            <option value="recent">Plus récentes</option>
            <option value="old">Plus anciennes</option>
          </select>
          <button onClick={() => setShowFilters(!showFilters)} className={`flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-medium ${showFilters ? "border-teal-200 bg-teal-50 text-teal-700" : "border-slate-200 hover:bg-slate-50"}`}>
            <Filter size={15} /> Filtres
          </button>
        </div>

        {showFilters && (
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-3">
            <label className="space-y-1 text-[11px] text-slate-500">Nature du flux
              <select value={filters.direction} onChange={(e) => setFilters({ ...filters, direction: e.target.value })} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800">
                <option>Toutes</option><option>Entrée</option><option>Sortie</option><option>Transfert</option>
              </select>
            </label>
            <label className="space-y-1 text-[11px] text-slate-500">Entreprise
              <select value={filters.company} onChange={(e) => setFilters({ ...filters, company: e.target.value })} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800">
                <option>Toutes</option><option>Volkeno</option><option>Bakeli</option>
              </select>
            </label>
            <label className="space-y-1 text-[11px] text-slate-500">Compte
              <select value={filters.account} onChange={(e) => setFilters({ ...filters, account: e.target.value })} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800">
                <option>Tous</option>
                {[...new Set(transactions.map((item) => item.account))].map((account) => <option key={account}>{account}</option>)}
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
                <th className="w-9 p-3"><input type="checkbox" checked={filtered.length > 0 && selected.length === filtered.length} onChange={(e) => setSelected(e.target.checked ? filtered.map((item) => item.id) : [])} /></th>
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
                <tr key={item.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="p-3"><input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggleSelection(item.id)} /></td>
                  <td className="p-3 whitespace-nowrap text-slate-600">{item.date}</td>
                  <td className="p-3 whitespace-nowrap font-mono text-slate-500">{item.reference}</td>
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
                  <td className="p-3"><p className="truncate text-slate-600">{item.account}</p></td>
                  <td className={`p-3 text-right font-mono font-semibold whitespace-nowrap ${item.direction === "Entrée" ? "text-emerald-600" : item.direction === "Sortie" ? "text-slate-800" : "text-slate-500"}`}>
                    {item.direction === "Entrée" ? "+" : item.direction === "Sortie" ? "-" : ""}{money(item.amount)}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="8" className="p-10 text-center text-xs text-slate-500">Aucune transaction ne correspond à votre recherche.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 text-[11px] text-slate-500">
          <span>{selected.length} sélectionnée(s) · {filtered.length} opération(s)</span>
          <span>Prototype V1 · Données fictives</span>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">Ajouter une transaction</h2>
              <button onClick={() => setShowForm(false)} className="rounded-lg p-2 hover:bg-slate-100"><X size={18} /></button>
            </div>
            <form onSubmit={addTransaction} className="grid gap-3">
              <input required placeholder="Libellé de l'opération" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="h-10 rounded-lg border px-3 text-sm" />
              <input placeholder="Client, fournisseur ou détail" value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })} className="h-10 rounded-lg border px-3 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.direction} onChange={(e) => setForm({ ...form, direction: e.target.value })} className="h-10 rounded-lg border px-3 text-sm"><option>Entrée</option><option>Sortie</option></select>
                <input required type="number" min="1" placeholder="Montant FCFA" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="h-10 rounded-lg border px-3 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="h-10 rounded-lg border px-3 text-sm"><option>Volkeno</option><option>Bakeli</option></select>
                <select value={form.account} onChange={(e) => setForm({ ...form, account: e.target.value })} className="h-10 rounded-lg border px-3 text-sm"><option>Volkeno — Banque principale</option><option>Wave Business</option><option>Bakeli School — Caisse D...</option></select>
              </div>
              <button type="submit" className="mt-2 h-10 rounded-lg bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700">Enregistrer l'opération</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
