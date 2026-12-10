
import { useMemo, useState } from "react";
import {
  Plus, Landmark, Smartphone, Wallet, Eye, Pencil,
  Archive, CheckCircle2, Clock, RefreshCw, X
} from "lucide-react";

const initialAccounts = [
  { id: 1, company: "Volkeno", name: "Banque principale SGBS", bank: "Société Générale Sénégal", type: "Compte bancaire", reference: "SN08 •••• •••• 4821", balance: 4850000, verified: "22/11/2026", status: "Rapproché", operations: 13 },
  { id: 2, company: "Volkeno", name: "Banque projets CBAO", bank: "CBAO Attijariwafa Bank", type: "Compte bancaire", reference: "SN12 •••• •••• 9104", balance: 1450000, verified: "12/11/2026", status: "À vérifier", operations: 2 },
  { id: 3, company: "Volkeno", name: "Wave Business", bank: "Wave Digital Finance", type: "Compte Wave", reference: "+221 77 ••• 42 10", balance: 1120000, verified: "24/11/2026", status: "Rapproché", operations: 5 },
  { id: 4, company: "Bakeli", name: "Caisse principale", bank: "Bakeli School", type: "Caisse", reference: "CAISSE •••• 001", balance: 1200000, verified: "21/11/2026", status: "Rapproché", operations: 8 },
  { id: 5, company: "Volkeno", name: "Compte exploitation", bank: "Banque Atlantique", type: "Compte bancaire", reference: "SN25 •••• •••• 5520", balance: 1100000, verified: "20/11/2026", status: "À vérifier", operations: 4 },
  { id: 6, company: "Bakeli", name: "Caisse formation", bank: "Bakeli Work", type: "Caisse", reference: "CAISSE •••• 002", balance: 950000, verified: "19/11/2026", status: "Rapproché", operations: 6 },
  { id: 7, company: "Volkeno", name: "Orange Money", bank: "Orange Money", type: "Mobile Money", reference: "+221 77 ••• 18 20", balance: 900000, verified: "18/11/2026", status: "Rapproché", operations: 7 },
  { id: 8, company: "Bakeli", name: "Compte projets", bank: "CBAO", type: "Compte bancaire", reference: "SN19 •••• •••• 7741", balance: 850000, verified: "17/11/2026", status: "À vérifier", operations: 3 },
  { id: 9, company: "Volkeno", name: "Caisse secondaire", bank: "Volkeno", type: "Caisse", reference: "CAISSE •••• 003", balance: 800000, verified: "16/11/2026", status: "Rapproché", operations: 5 },
  { id: 10, company: "Bakeli", name: "Wave Bakeli", bank: "Wave Digital Finance", type: "Compte Wave", reference: "+221 76 ••• 30 11", balance: 750000, verified: "15/11/2026", status: "Rapproché", operations: 5 },
  { id: 11, company: "Volkeno", name: "Compte épargne", bank: "Société Générale", type: "Compte bancaire", reference: "SN33 •••• •••• 6022", balance: 700000, verified: "14/11/2026", status: "À vérifier", operations: 2 },
  { id: 12, company: "Bakeli", name: "Caisse campus", bank: "Bakeli School", type: "Caisse", reference: "CAISSE •••• 004", balance: 650000, verified: "13/11/2026", status: "Rapproché", operations: 4 },
  { id: 13, company: "Volkeno", name: "Orange Money Pro", bank: "Orange Money", type: "Mobile Money", reference: "+221 78 ••• 12 45", balance: 600000, verified: "11/11/2026", status: "Rapproché", operations: 3 },
  { id: 14, company: "Bakeli", name: "Caisse administrative", bank: "Bakeli Work", type: "Caisse", reference: "CAISSE •••• 005", balance: 530000, verified: "10/11/2026", status: "À vérifier", operations: 2 },
  { id: 15, company: "Volkeno", name: "Compte réserve", bank: "Banque Atlantique", type: "Compte bancaire", reference: "SN45 •••• •••• 1130", balance: 1530000, verified: "09/11/2026", status: "Rapproché", operations: 9 },
];

const money = (value) =>
  `${new Intl.NumberFormat("fr-FR").format(value)} FCFA`;

export function AccountsPage() {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [company, setCompany] = useState("Toutes les entreprises");
  const [type, setType] = useState("Tous les types");
  const [reconciliation, setReconciliation] = useState("Actifs uniquement");
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({
    company: "Volkeno",
    name: "",
    bank: "",
    type: "Compte bancaire",
    reference: "",
    balance: "",
  });

  const visibleAccounts = useMemo(() => accounts.filter((account) => {
    const companyMatch = company === "Toutes les entreprises" || account.company === company;
    const typeMatch = type === "Tous les types" || account.type === type;
    const statusMatch = reconciliation === "Tous les comptes" ||
      (reconciliation === "Actifs uniquement" ? account.status === "Rapproché" || account.status === "À vérifier" : account.status === reconciliation);
    return companyMatch && typeMatch && statusMatch;
  }), [accounts, company, type, reconciliation]);

  const total = visibleAccounts.reduce((sum, account) => sum + account.balance, 0);

  function saveAccount(event) {
    event.preventDefault();
    const newAccount = {
      ...form,
      id: Date.now(),
      balance: Number(form.balance) || 0,
      verified: "Non vérifié",
      status: "À vérifier",
      operations: 0,
    };
    setAccounts((current) => [newAccount, ...current]);
    setModal(false);
    setForm({ company: "Volkeno", name: "", bank: "", type: "Compte bancaire", reference: "", balance: "" });
  }

  function updateAccount(id) {
    setAccounts((current) => current.map((account) =>
      account.id === id ? { ...account, status: "Rapproché", verified: "10/12/2026" } : account
    ));
  }

  return (
    <div className="space-y-5 text-slate-800">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[25px] font-bold tracking-tight text-slate-900">Comptes financiers</h1>
          <p className="text-xs text-slate-500">
            {visibleAccounts.length} compte(s) affiché(s) · Cumul calculé :{" "}
            <strong className="font-mono text-slate-800">{money(total)}</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setReconciliation("À vérifier")} className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium hover:bg-slate-50">
            <RefreshCw size={14} /> Rapprocher un compte
          </button>
          <button onClick={() => setModal(true)} className="flex h-9 items-center gap-2 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white hover:bg-teal-700">
            <Plus size={16} /> Nouveau compte
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <label className="space-y-1.5 text-[11px] text-slate-500">
          Entreprise propriétaire
          <select value={company} onChange={(e) => setCompany(e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none focus:border-teal-500">
            <option>Toutes les entreprises</option>
            <option>Volkeno</option>
            <option>Bakeli</option>
          </select>
        </label>
        <label className="space-y-1.5 text-[11px] text-slate-500">
          Type de compte
          <select value={type} onChange={(e) => setType(e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none focus:border-teal-500">
            <option>Tous les types</option>
            <option>Compte bancaire</option>
            <option>Compte Wave</option>
            <option>Mobile Money</option>
            <option>Caisse</option>
          </select>
        </label>
        <label className="space-y-1.5 text-[11px] text-slate-500">
          Statut du rapprochement
          <select value={reconciliation} onChange={(e) => setReconciliation(e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none focus:border-teal-500">
            <option>Actifs uniquement</option>
            <option>Tous les comptes</option>
            <option>Rapproché</option>
            <option>À vérifier</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 2xl:grid-cols-3">
        {visibleAccounts.map((account) => {
          const isMobile = account.type !== "Compte bancaire";
          const Icon = account.type === "Caisse" ? Wallet : isMobile ? Smartphone : Landmark;
          return (
            <article key={account.id} className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                  <Icon size={19} />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-sm font-semibold text-slate-900">{account.company} — {account.name}</h2>
                  <p className="truncate text-[11px] text-slate-500">{account.bank} · {account.company}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                <span>{account.type}</span>
                <span className="font-mono">{account.reference}</span>
              </div>

              <div className="my-3 border-t border-slate-100" />
              <p className="text-[11px] text-slate-500">Solde calculé</p>
              <p className="mt-1 font-mono text-[25px] font-semibold tracking-wide text-slate-900">{money(account.balance)}</p>

              <div className="mt-2 flex flex-wrap justify-between gap-1 text-[10px] text-slate-500">
                <span>Dernier vérifié : {money(account.balance)}</span>
                <span>le {account.verified}</span>
              </div>

              <div className="my-3 border-t border-slate-100" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className={`flex items-center gap-1.5 text-xs font-medium ${account.status === "Rapproché" ? "text-emerald-600" : "text-amber-600"}`}>
                    {account.status === "Rapproché" ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                    {account.status}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">{account.operations} op. ce mois</p>
                </div>
                <div className="flex items-center gap-1">
                  <button title="Marquer comme rapproché" onClick={() => updateAccount(account.id)} className="rounded-md p-2 text-slate-500 hover:bg-slate-100"><Pencil size={16} /></button>
                  <button title="Archiver" onClick={() => setAccounts((current) => current.filter((item) => item.id !== account.id))} className="rounded-md p-2 text-slate-500 hover:bg-slate-100"><Archive size={16} /></button>
                  <button onClick={() => setSelected(account)} className="flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium hover:bg-slate-50"><Eye size={14} /> Détails</button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {visibleAccounts.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Aucun compte ne correspond aux filtres sélectionnés.</div>
      )}

      {(modal || selected) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">{selected ? "Détails du compte" : "Nouveau compte"}</h2>
              <button onClick={() => { setModal(false); setSelected(null); }} className="rounded-lg p-2 hover:bg-slate-100"><X size={18} /></button>
            </div>
            {selected ? (
              <div className="space-y-3 text-sm">
                <p><span className="text-slate-500">Compte :</span> {selected.name}</p>
                <p><span className="text-slate-500">Entreprise :</span> {selected.company}</p>
                <p><span className="text-slate-500">Établissement :</span> {selected.bank}</p>
                <p><span className="text-slate-500">Référence :</span> {selected.reference}</p>
                <p><span className="text-slate-500">Solde :</span> <strong>{money(selected.balance)}</strong></p>
                <p><span className="text-slate-500">Rapprochement :</span> {selected.status}</p>
              </div>
            ) : (
              <form onSubmit={saveAccount} className="grid gap-3">
                <input required placeholder="Nom du compte" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-10 rounded-lg border px-3 text-sm" />
                <input required placeholder="Banque ou établissement" value={form.bank} onChange={(e) => setForm({ ...form, bank: e.target.value })} className="h-10 rounded-lg border px-3 text-sm" />
                <div className="grid grid-cols-2 gap-3">
                  <select value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="h-10 rounded-lg border px-3 text-sm"><option>Volkeno</option><option>Bakeli</option></select>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="h-10 rounded-lg border px-3 text-sm"><option>Compte bancaire</option><option>Compte Wave</option><option>Mobile Money</option><option>Caisse</option></select>
                </div>
                <input placeholder="Référence du compte" value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} className="h-10 rounded-lg border px-3 text-sm" />
                <input type="number" min="0" placeholder="Solde initial en FCFA" value={form.balance} onChange={(e) => setForm({ ...form, balance: e.target.value })} className="h-10 rounded-lg border px-3 text-sm" />
                <button type="submit" className="mt-2 h-10 rounded-lg bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700">Enregistrer le compte</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
