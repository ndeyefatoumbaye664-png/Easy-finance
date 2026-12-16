
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus, Landmark, Smartphone, Wallet, Eye, Pencil,
  Archive, CheckCircle2, Clock, RefreshCw, X
} from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { formatFCFA as money } from "../../../utils/formatCurrency";
import { initialAccounts } from "../data/accounts";

export function AccountsPage() {
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState(initialAccounts);
  const [company, setCompany] = useState("Toutes les entreprises");
  const [type, setType] = useState("Tous les types");
  const [reconciliation, setReconciliation] = useState("Actifs uniquement");
  const [modal, setModal] = useState(false);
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
          <Button size="sm" onClick={() => setReconciliation("À vérifier")}>
            <RefreshCw size={14} /> Rapprocher un compte
          </Button>
          <Button variant="primary" size="sm" onClick={() => setModal(true)}>
            <Plus size={16} /> Nouveau compte
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <label className="space-y-1.5 text-[11px] text-slate-500">
          Entreprise propriétaire
          <select value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none focus:border-teal-500">
            <option>Toutes les entreprises</option>
            <option>Volkeno</option>
            <option>Bakeli</option>
          </select>
        </label>
        <label className="space-y-1.5 text-[11px] text-slate-500">
          Type de compte
          <select value={type}
            onChange={(e) => setType(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none focus:border-teal-500">
            <option>Tous les types</option>
            <option>Compte bancaire</option>
            <option>Compte Wave</option>
            <option>Mobile Money</option>
            <option>Caisse</option>
          </select>
        </label>
        <label className="space-y-1.5 text-[11px] text-slate-500">
          Statut du rapprochement
          <select value={reconciliation}
            onChange={(e) => setReconciliation(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none focus:border-teal-500">
            <option>Actifs uniquement</option>
            <option>Tous les comptes</option>
            <option>Rapproché</option>
            <option>À vérifier</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {visibleAccounts.map((account) => {
          const isMobile = account.type !== "Compte bancaire";
          const Icon = account.type === "Caisse" ? Wallet : isMobile ? Smartphone : Landmark;
          return (
            <article key={account.id}
              className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300">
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
                  <Button variant="icon"
                    size="icon"
                    title="Marquer comme rapproché"
                    aria-label="Marquer comme rapproché"
                    onClick={() => updateAccount(account.id)}><Pencil size={16} /></Button>
                  <Button variant="icon"
                    size="icon"
                    title="Archiver"
                    aria-label="Archiver"
                    onClick={() => setAccounts((current) => current.filter((item) => item.id !== account.id))}><Archive size={16} /></Button>
                  <Button size="xs" onClick={() => navigate(`/accounts/${account.id}`, { state: { account } })}><Eye size={14} /> Détails</Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {visibleAccounts.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Aucun compte ne correspond aux filtres sélectionnés.
        </div>
      )}

      {modal && (
        <Modal
          backdropClassName="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4"
          panelClassName="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Nouveau compte</h2>
            <Button variant="icon" size="icon" aria-label="Fermer" onClick={() => setModal(false)}><X size={18} /></Button>
          </div>
          <form onSubmit={saveAccount} className="grid gap-3">
            <input required
              placeholder="Nom du compte"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="h-10 rounded-lg border px-3 text-sm" />
            <input required
              placeholder="Banque ou établissement"
              value={form.bank}
              onChange={(e) => setForm({ ...form, bank: e.target.value })}
              className="h-10 rounded-lg border px-3 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <select value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="h-10 rounded-lg border px-3 text-sm"><option>Volkeno</option><option>Bakeli</option></select>
              <select value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="h-10 rounded-lg border px-3 text-sm"
              >
                <option>Compte bancaire</option>
                <option>Compte Wave</option>
                <option>Mobile Money</option>
                <option>Caisse</option>
              </select>
            </div>
            <input placeholder="Référence du compte"
              value={form.reference}
              onChange={(e) => setForm({ ...form, reference: e.target.value })}
              className="h-10 rounded-lg border px-3 text-sm" />
            <input type="number"
              min="0"
              placeholder="Solde initial en FCFA"
              value={form.balance}
              onChange={(e) => setForm({ ...form, balance: e.target.value })}
              className="h-10 rounded-lg border px-3 text-sm" />
            <Button type="submit" variant="primary" className="mt-2 w-full">Enregistrer le compte</Button>
          </form>
        </Modal>
      )}
    </div>
  );
}
