import { useState } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Download,
  FileText,
  Landmark,
  RefreshCw,
  Repeat2,
  Upload,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "../../../components/ui/Button";
import { MetricCard } from "../../../components/ui/MetricCard";
import { PageHeader } from "../../../components/ui/PageHeader";
import { formatFCFA as money } from "../../../utils/formatCurrency";
import { initialAccounts } from "../data/accounts";

const monthlyBalance = [
  { month: "Juin", value: 2800000 },
  { month: "Juil", value: 2800000 },
  { month: "Août", value: 6700000 },
  { month: "Sept", value: 3200000 },
  { month: "Oct", value: 6400000 },
  { month: "Nov", value: 4850000 },
];

const sampleTransactions = [
  { date: "24/11/2026", reference: "EF-202611-0265", label: "Règlement facture Teranga Telecom", amount: 1885000 },
  { date: "24/11/2026", reference: "EF-202611-0249", label: "Virement salaires équipe technique", amount: -2085000 },
];

const tabs = ["Transactions", "Rapprochements", "Documents", "Historique"];
const operationCategories = {
  Entrée: ["Ventes", "Frais de formation", "Autres encaissements"],
  Sortie: ["Fournitures", "Télécommunications", "Salaires", "Autres dépenses"],
  Transfert: ["Transfert interne"],
};

const today = () => {
  const date = new Date();
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
};

export function AccountDetailPage() {
  const { accountId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const stateAccount = location.state?.account;
  const account = initialAccounts.find((item) => String(item.id) === accountId) ??
    (String(stateAccount?.id) === accountId ? stateAccount : null);
  const [activeTab, setActiveTab] = useState("Transactions");
  const [operationType, setOperationType] = useState(null);
  const [createdOperations, setCreatedOperations] = useState([]);
  const [operationForm, setOperationForm] = useState({
    amount: "",
    date: today(),
    company: account?.company ?? "",
    accountId: account?.id ?? "",
    destinationAccountId: "",
    category: "Frais de formation",
    payer: "",
    description: "",
  });

  if (!account) return <Navigate to="/accounts" replace />;

  const isPrimaryAccount = account.id === 1;
  const incoming = (isPrimaryAccount ? 36745000 : account.operations * 1250000) +
    createdOperations.filter((item) => item.direction === "Entrée").reduce((sum, item) => sum + item.amount, 0);
  const outgoing = (isPrimaryAccount ? 30860000 : account.operations * 950000) +
    createdOperations.filter((item) => item.direction === "Sortie").reduce((sum, item) => sum + item.amount, 0);
  const openingBalance = account.balance - incoming + outgoing;
  const chartScale = account.balance / 4850000;
  const chartData = monthlyBalance.map((item) => ({
    ...item,
    value: Math.round(item.value * chartScale),
  }));
  const lastVerified = account.status === "Rapproché" ? money(account.balance) : "À vérifier";

  function openOperationModal(type) {
    setOperationType(type);
    setOperationForm({
      amount: "",
      date: today(),
      company: account.company,
      accountId: account.id,
      destinationAccountId: initialAccounts.find((item) => item.id !== account.id)?.id ?? "",
      category: operationCategories[type][0],
      payer: "",
      description: "",
    });
  }

  function saveOperation(event) {
    event.preventDefault();
    const amount = Number(operationForm.amount);
    if (!operationType || !operationForm.description.trim() || amount <= 0) return;

    const selectedAccount = initialAccounts.find((item) => item.id === Number(operationForm.accountId));
    const destinationAccount = initialAccounts.find((item) => item.id === Number(operationForm.destinationAccountId));
    const date = new Date(`${operationForm.date}T00:00:00`).toLocaleDateString("fr-FR");
    const operation = {
      date,
      reference: `EF-${Date.now()}`,
      label: operationForm.description.trim(),
      amount: operationType === "Entrée" ? amount : -amount,
      direction: operationType,
      detail: operationForm.payer,
      category: operationForm.category,
      company: operationForm.company,
      account: selectedAccount?.name ?? account.name,
      destinationAccount: operationType === "Transfert" ? destinationAccount?.name : undefined,
    };

    setCreatedOperations((current) => [operation, ...current]);
    setOperationType(null);
  }

  return (
    <div className="space-y-5 text-slate-800">
      <div className="space-y-2">
        <div>
          <Button
            variant="text"
            size="auto"
            onClick={() => navigate("/accounts")}
            className="mb-3 text-slate-500 hover:text-teal-700"
          >
            <ArrowLeft size={14} /> Retour aux comptes financiers
          </Button>
        </div>
        <PageHeader
          compact
          eyebrow=""
          title={`${account.company} — ${account.name}`}
          description={
            <>
              <span>{account.bank}</span>
              <span aria-hidden="true">·</span>
              <span>{account.type}</span>
              <span className="font-mono">{account.reference}</span>
              <span aria-hidden="true">·</span>
              <span>Entité : {account.company}</span>
            </>
          }
          action={
            <div className="flex flex-wrap gap-2 xl:max-w-[520px] xl:justify-end">
              <Button variant="primary" size="sm" onClick={() => openOperationModal("Entrée")}>
                <ArrowDownLeft size={14} /> Ajouter entrée
              </Button>
              <Button size="sm" onClick={() => openOperationModal("Sortie")}>
                <ArrowUpRight size={14} /> Ajouter sortie
              </Button>
              <Button size="sm" onClick={() => openOperationModal("Transfert")}>
                <Repeat2 size={14} /> Transfert
              </Button>
              <Button size="sm" onClick={() => navigate("/imports")}>
                <Upload size={14} /> Importer relevé
              </Button>
              <Button size="sm" onClick={() => navigate("/reconciliation")}>
                <RefreshCw size={14} /> Rapprocher
              </Button>
              <Button size="sm" onClick={() => window.print()}>
                <Download size={14} /> Exporter
              </Button>
            </div>
          }
        />
      </div>

      <section aria-label="Résumé du compte" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        <MetricCard
          variant="account"
          title="Solde actuel calculé"
          value={money(account.balance)}
        />
        <MetricCard
          variant="account"
          title="Solde d’ouverture"
          value={money(openingBalance)}
          detail="Au 31/05/2026"
        />
        <MetricCard
          variant="account"
          title="Dernier solde vérifié"
          value={lastVerified}
          detail={
            account.verified === "Non vérifié"
              ? account.verified
              : `Le ${account.verified}`
          }
        />
        <MetricCard
          variant="account"
          title="Écart constaté"
          value={account.status === "Rapproché" ? "0 FCFA" : "À vérifier"}
          detail={
            account.status === "Rapproché"
              ? "Conforme au relevé"
              : "Rapprochement nécessaire"
          }
          tone={account.status === "Rapproché" ? "positive" : "default"}
        />
        <MetricCard
          variant="account"
          title="Total des entrées"
          value={money(incoming)}
          tone="positive"
        />
        <MetricCard
          variant="account"
          title="Total des sorties"
          value={money(outgoing)}
        />
      </section>

      <section aria-labelledby="balance-chart-title" className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 id="balance-chart-title" className="mb-3 text-sm font-semibold text-slate-900">
          Évolution du solde (6 derniers mois)
        </h2>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 4, right: 8, left: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="accountBalanceFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0d9488" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#dbe4ef" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={{ stroke: "#94a3b8" }} tickLine={false} />
              <YAxis
                width={52}
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={{ stroke: "#94a3b8" }}
                tickLine={false}
                tickFormatter={(value) => `${(value / 1000000).toFixed(2).replace(".", ",")} M`}
              />
              <Tooltip formatter={(value) => money(value)} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#009f96"
                strokeWidth={2}
                fill="url(#accountBalanceFill)"
                activeDot={{ r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div role="tablist" aria-label="Détails du compte" className="flex overflow-x-auto border-b border-slate-200 px-4">
          {tabs.map((tab) => (
            <Button
              key={tab}
              variant="tab"
              size="auto"
              active={activeTab === tab}
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
            >
              {tab}{tab === "Transactions" ? ` (${account.operations + createdOperations.length})` : ""}
            </Button>
          ))}
        </div>

        <div role="tabpanel" className="divide-y divide-slate-200">
          {activeTab === "Transactions" && [...createdOperations, ...sampleTransactions].map((transaction) => (
            <article key={transaction.reference} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-medium text-slate-900">{transaction.label}</h3>
                <p className="mt-1 text-[11px] text-slate-500">
                  {transaction.date} · {transaction.reference} · {transaction.category ? `${transaction.category} · ` : ""}Validée
                </p>
              </div>
              <p className={`font-mono text-sm font-semibold ${transaction.amount > 0 ? "text-emerald-600" : "text-slate-900"}`}>
                {transaction.amount > 0 ? "+" : "−"} {money(Math.abs(transaction.amount))}
              </p>
            </article>
          ))}

          {activeTab === "Rapprochements" && (
            <article className="flex items-center gap-3 px-5 py-4">
              <RefreshCw size={17} className="text-teal-600" />
              <div>
                <h3 className="text-sm font-medium text-slate-900">
                  {account.status === "Rapproché" ? "Rapprochement effectué" : "Rapprochement à effectuer"}
                </h3>
                <p className="mt-1 text-[11px] text-slate-500">Dernière vérification : {account.verified}</p>
              </div>
            </article>
          )}

          {activeTab === "Documents" && (
            <article className="flex items-center gap-3 px-5 py-4">
              <FileText size={17} className="text-slate-500" />
              <div>
                <h3 className="text-sm font-medium text-slate-900">Aucun document associé</h3>
                <p className="mt-1 text-[11px] text-slate-500">Les relevés importés apparaîtront ici.</p>
              </div>
            </article>
          )}

          {activeTab === "Historique" && (
            <article className="flex items-center gap-3 px-5 py-4">
              <Landmark size={17} className="text-slate-500" />
              <div>
                <h3 className="text-sm font-medium text-slate-900">Compte créé et suivi par {account.company}</h3>
                <p className="mt-1 text-[11px] text-slate-500">Solde actuel : {money(account.balance)}</p>
              </div>
            </article>
          )}
        </div>
      </section>

      {operationType && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/40 md:items-center md:p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="operation-modal-title"
            className="my-0 w-full max-w-[680px] overflow-hidden rounded-none bg-white shadow-xl md:my-4 md:rounded-xl"
          >
            <header className="flex items-start justify-between border-b border-slate-200 px-3 py-3">
              <div>
                <h2 id="operation-modal-title" className="text-lg font-semibold text-slate-900">Nouvelle opération financière</h2>
                <p className="mt-1 text-xs text-slate-500">Saisie rapide en moins de 30 secondes · Montants en FCFA (XOF)</p>
              </div>
              <Button
                variant="icon"
                size="icon"
                type="button"
                aria-label="Fermer"
                onClick={() => setOperationType(null)}
              >
                <X size={18} />
              </Button>
            </header>

            <form onSubmit={saveOperation} className="max-h-[calc(100vh-4.25rem)] space-y-3 overflow-y-auto p-3 sm:p-4">
              <fieldset>
                <legend className="mb-2 text-xs font-medium text-slate-800">
                  1. Type d’opération <span className="text-red-500">*</span>
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    { type: "Entrée", Icon: ArrowDownLeft },
                    { type: "Sortie", Icon: ArrowUpRight },
                    { type: "Transfert", Icon: Repeat2 },
                  ].map(({ type, Icon }) => (
                    <Button
                      key={type}
                      variant="choice"
                      size="auto"
                      active={operationType === type}
                      tone={type === "Entrée" ? "success" : type === "Sortie" ? "danger" : "teal"}
                      className="h-12"
                      type="button"
                      aria-pressed={operationType === type}
                      onClick={() => {
                        setOperationType(type);
                        setOperationForm((current) => ({
                          ...current,
                          category: operationCategories[type][0],
                        }));
                      }}
                    >
                      <Icon size={16} /> {type}
                    </Button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs font-medium text-slate-800">
                  Montant (FCFA) <span className="text-red-500">*</span>
                  <input
                    required
                    min="1"
                    step="1"
                    type="number"
                    placeholder="Ex : 250000"
                    value={operationForm.amount}
                    onChange={(event) => setOperationForm({ ...operationForm, amount: event.target.value })}
                    className={
                      "h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none " +
                      "placeholder:text-slate-400 focus:border-teal-500"
                    }
                  />
                </label>
                <label className="space-y-1.5 text-xs font-medium text-slate-800">
                  Date de l’opération <span className="text-red-500">*</span>
                  <input
                    required
                    type="date"
                    value={operationForm.date}
                    onChange={(event) => setOperationForm({ ...operationForm, date: event.target.value })}
                    className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-teal-500"
                  />
                </label>
                <label className="space-y-1.5 text-xs font-medium text-slate-800">
                  Entreprise <span className="text-red-500">*</span>
                  <select
                    required
                    value={operationForm.company}
                    onChange={(event) => {
                      const company = event.target.value;
                      const firstAccount = initialAccounts.find((item) => item.company === company);
                      setOperationForm({
                        ...operationForm,
                        company,
                        accountId: firstAccount?.id ?? "",
                      });
                    }}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
                  >
                    {[...new Set(initialAccounts.map((item) => item.company))].map((company) => (
                      <option key={company} value={company}>{company}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1.5 text-xs font-medium text-slate-800">
                  Compte financier <span className="text-red-500">*</span>
                  <select
                    required
                    value={operationForm.accountId}
                    onChange={(event) => setOperationForm({ ...operationForm, accountId: Number(event.target.value) })}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
                  >
                    {initialAccounts
                      .filter((item) => item.company === operationForm.company)
                      .map((item) => (
                        <option key={item.id} value={item.id}>{item.company} — {item.name}</option>
                      ))}
                  </select>
                </label>

                {operationType === "Transfert" && (
                  <label className="space-y-1.5 text-xs font-medium text-slate-800 sm:col-span-2">
                    Compte destinataire <span className="text-red-500">*</span>
                    <select
                      required
                      value={operationForm.destinationAccountId}
                      onChange={(event) => setOperationForm({ ...operationForm, destinationAccountId: Number(event.target.value) })}
                      className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
                    >
                      {initialAccounts
                        .filter((item) => item.id !== Number(operationForm.accountId))
                        .map((item) => (
                          <option key={item.id} value={item.id}>{item.company} — {item.name}</option>
                        ))}
                    </select>
                  </label>
                )}

                <label className="space-y-1.5 text-xs font-medium text-slate-800">
                  Catégorie financière <span className="text-red-500">*</span>
                  <select
                    required
                    value={operationForm.category}
                    onChange={(event) => setOperationForm({ ...operationForm, category: event.target.value })}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
                  >
                    {operationCategories[operationType].map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1.5 text-xs font-medium text-slate-800">
                  Client / Payeur
                  <input
                    value={operationForm.payer}
                    onChange={(event) => setOperationForm({ ...operationForm, payer: event.target.value })}
                    placeholder="Ex : Teranga Telecom SA"
                    className={
                      "h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none " +
                      "placeholder:text-slate-400 focus:border-teal-500"
                    }
                  />
                </label>
                <label className="space-y-1.5 text-xs font-medium text-slate-800 sm:col-span-2">
                  Description / Libellé <span className="text-red-500">*</span>
                  <textarea
                    required
                    rows={3}
                    value={operationForm.description}
                    onChange={(event) => setOperationForm({ ...operationForm, description: event.target.value })}
                    className="w-full resize-y rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-500"
                  />
                </label>
              </div>

              <footer className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <Button
                  type="button"
                  size="md"
                  onClick={() => setOperationType(null)}
                >
                  Annuler
                </Button>
                <Button type="submit" variant="primary">
                  Enregistrer l’opération
                </Button>
              </footer>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
