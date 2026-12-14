
import { useState } from "react";
import {
  X,
  CheckCircle2,
  Search,
  Plus,
  AlertCircle,
  CalendarDays,
  Wallet,
} from "lucide-react";

const initialDebts = [
  {
    id: 1,
    name: "Équipe Bakeli & Formateurs",
    reference: "ENG-2026-102",
    category: "Salaires",
    description: "Paie formateurs et administration novembre 2026",
    initial: 1550000,
    paid: 0,
    dueDate: "30/11/2026",
    recurrence: "mensuel",
    company: "Bakeli",
    businessUnit: "Bakeli School",
    priority: "Normale",
    status: "À payer",
  },
  {
    id: 2,
    name: "Loyer bureaux siège",
    reference: "ENG-2026-103",
    category: "Loyer",
    description: "Loyer des bureaux du siège Volkeno",
    initial: 850000,
    paid: 0,
    dueDate: "05/12/2026",
    recurrence: "mensuel",
    company: "Volkeno",
    businessUnit: "Aucune",
    priority: "Haute",
    status: "À payer",
  },
  {
    id: 3,
    name: "Fournisseur informatique",
    reference: "ENG-2026-104",
    category: "Fournitures",
    description: "Matériel informatique et accessoires",
    initial: 640000,
    paid: 200000,
    dueDate: "15/12/2026",
    recurrence: "ponctuel",
    company: "Volkeno",
    businessUnit: "Aucune",
    priority: "Normale",
    status: "Partiellement payé",
  },
];

const accounts = [
  "Volkeno — Banque principale SGBS",
  "Volkeno — Banque projets CBAO",
  "Volkeno — Wave Business",
  "Bakeli — Caisse principale",
];

const formatMoney = (value) =>
  `${Number(value).toLocaleString("fr-FR")} FCFA`;

const formatDate = (value) => {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100";

const labelClass =
  "mb-2 block text-xs font-medium text-slate-700";

const emptyForm = {
  beneficiary: "",
  company: "Volkeno",
  category: "Fournisseurs",
  amount: "",
  businessUnit: "Aucune",
  engagementDate: "2026-11-25",
  dueDate: "2026-12-10",
  recurrence: "Ponctuel",
  priority: "Normale",
  description: "",
};

export function PayablesPage() {
  const [debts, setDebts] = useState(initialDebts);
  const [selectedDebt, setSelectedDebt] = useState(null);
  const [search, setSearch] = useState("");

  // Modal de création
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [createError, setCreateError] = useState("");

  // Paiement
  const [paymentMode, setPaymentMode] = useState("new");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [selectedAccount, setSelectedAccount] = useState(accounts[0]);
  const [selectedTransaction, setSelectedTransaction] = useState("");
  const [message, setMessage] = useState("");

  const total = debts.reduce((sum, debt) => sum + debt.initial, 0);
  const paid = debts.reduce((sum, debt) => sum + debt.paid, 0);
  const remaining = total - paid;

  const filteredDebts = debts.filter((debt) =>
    `${debt.name} ${debt.reference} ${debt.company}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openDebt = (debt) => {
    setSelectedDebt(debt);
    setPaymentAmount(String(debt.initial - debt.paid));
    setPaymentMode("new");
    setSelectedTransaction("");
    setMessage("");
  };

  const closePanel = () => {
    setSelectedDebt(null);
    setMessage("");
  };

  const updateForm = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const closeCreateModal = () => {
    setShowCreateModal(false);
    setForm(emptyForm);
    setCreateError("");
  };

  // Création d'un nouvel engagement
  const handleCreateEngagement = (e) => {
    e.preventDefault();

    if (
      !form.beneficiary.trim() ||
      !form.amount ||
      Number(form.amount) <= 0 ||
      !form.dueDate
    ) {
      setCreateError("Veuillez remplir correctement tous les champs obligatoires.");
      return;
    }

    const nextNumber =
      Math.max(
        104,
        ...debts.map((debt) => {
          const match = debt.reference.match(/ENG-2026-(\d+)/);
          return match ? Number(match[1]) : 104;
        })
      ) + 1;

    const newDebt = {
      id: Date.now(),
      name: form.beneficiary.trim(),
      reference: `ENG-2026-${nextNumber}`,
      category: form.category,
      description: form.description.trim() || "Aucune description",
      initial: Number(form.amount),
      paid: 0,
      dueDate: formatDate(form.dueDate),
      recurrence: form.recurrence.toLowerCase(),
      company: form.company,
      businessUnit: form.businessUnit,
      priority: form.priority,
      engagementDate: formatDate(form.engagementDate),
      status: "À payer",
    };

    setDebts((current) => [newDebt, ...current]);
    closeCreateModal();
  };

  // Enregistrement d'un paiement
  const handlePayment = () => {
    if (!selectedDebt) return;

    const amount = Number(paymentAmount);
    const balance = selectedDebt.initial - selectedDebt.paid;

    if (!amount || amount <= 0) {
      setMessage("Veuillez saisir un montant valide.");
      return;
    }

    if (amount > balance) {
      setMessage("Le montant dépasse le reste à payer.");
      return;
    }

    if (paymentMode === "existing" && !selectedTransaction) {
      setMessage("Veuillez sélectionner une transaction.");
      return;
    }

    const updatedDebts = debts.map((debt) => {
      if (debt.id !== selectedDebt.id) return debt;

      const newPaid = debt.paid + amount;

      return {
        ...debt,
        paid: newPaid,
        status:
          newPaid >= debt.initial
            ? "Payé"
            : "Partiellement payé",
      };
    });

    setDebts(updatedDebts);

    setSelectedDebt(
      updatedDebts.find((debt) => debt.id === selectedDebt.id)
    );

    setMessage("Paiement enregistré avec succès.");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-7">
      {/* EN-TÊTE */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dettes et engagements
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Suivez vos dettes, loyers, fournisseurs, salaires et autres
            engagements financiers.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
        >
          <Plus size={17} />
          Nouvel engagement
        </button>
      </div>

      {/* STATISTIQUES */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total restant à payer" value={formatMoney(remaining)} />

        <Stat
          label="Montants déjà soldés"
          value={formatMoney(paid)}
          green
        />

        <Stat
          label="Engagements enregistrés"
          value={debts.length.toString()}
        />

        <Stat
          label="Dettes en attente"
          value={debts.filter((d) => d.paid < d.initial).length.toString()}
          orange
        />
      </div>

      {/* ONGLETS */}
      <div className="mb-4 flex flex-wrap gap-2">
        <button className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white">
          Dettes & échéances ({debts.length})
        </button>

        <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">
          Charges récurrentes
        </button>
      </div>

      {/* TABLEAU */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-4">
          <div className="relative max-w-md">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un fournisseur, une dette..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Bénéficiaire</th>
                <th className="px-5 py-4 font-semibold">Entreprise</th>
                <th className="px-5 py-4 font-semibold">Nature</th>
                <th className="px-5 py-4 font-semibold">Montant initial</th>
                <th className="px-5 py-4 font-semibold">Reste à payer</th>
                <th className="px-5 py-4 font-semibold">Échéance</th>
                <th className="px-5 py-4 font-semibold">Statut</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredDebts.map((debt) => (
                <tr
                  key={debt.id}
                  onClick={() => openDebt(debt)}
                  className="cursor-pointer transition hover:bg-teal-50/50"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {debt.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {debt.reference}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {debt.company}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {debt.category}
                  </td>

                  <td className="px-5 py-4 font-medium text-slate-700">
                    {formatMoney(debt.initial)}
                  </td>

                  <td className="px-5 py-4 font-semibold text-red-600">
                    {formatMoney(debt.initial - debt.paid)}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {debt.dueDate}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        debt.status === "Payé"
                          ? "bg-green-50 text-green-700"
                          : debt.status === "Partiellement payé"
                            ? "bg-orange-50 text-orange-700"
                            : "bg-red-50 text-red-700"
                      }`}
                    >
                      {debt.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredDebts.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="p-8 text-center text-slate-500"
                  >
                    Aucune dette trouvée.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* MODAL : NOUVEL ENGAGEMENT */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-[3px] sm:p-5">
          <div
            className="flex max-h-[92vh] w-full max-w-[672px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* EN-TÊTE DU MODAL */}
            <div className="flex shrink-0 items-start justify-between border-b border-slate-200 px-5 py-5 sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Nouvel engagement ou charge récurrente
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Une dette non payée n’affecte pas le solde actuel des comptes.
                </p>
              </div>

              <button
                type="button"
                onClick={closeCreateModal}
                className="rounded-lg p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                aria-label="Fermer"
              >
                <X size={21} />
              </button>
            </div>

            {/* FORMULAIRE */}
            <form
              onSubmit={handleCreateEngagement}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
                {/* Bénéficiaire et entreprise */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Bénéficiaire <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={form.beneficiary}
                      onChange={(e) =>
                        updateForm("beneficiary", e.target.value)
                      }
                      placeholder="Ex: Sonatel Business"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Entreprise <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={form.company}
                      onChange={(e) =>
                        updateForm("company", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Volkeno</option>
                      <option>Bakeli</option>
                      <option>Fashion Art Design</option>
                      <option>Autres activités</option>
                    </select>
                  </div>
                </div>

                {/* Catégorie, montant, business unit */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelClass}>
                      Catégorie <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={form.category}
                      onChange={(e) =>
                        updateForm("category", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Fournisseurs</option>
                      <option>Salaires</option>
                      <option>Loyer</option>
                      <option>Charges sociales</option>
                      <option>Impôts et taxes</option>
                      <option>Services</option>
                      <option>Investissements</option>
                      <option>Autres charges</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Montant (FCFA) <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="number"
                      min="1"
                      value={form.amount}
                      onChange={(e) =>
                        updateForm("amount", e.target.value)
                      }
                      placeholder="Ex: 500000"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Business unit</label>
                    <select
                      value={form.businessUnit}
                      onChange={(e) =>
                        updateForm("businessUnit", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Aucune</option>
                      <option>Level Up</option>
                      <option>RED Team</option>
                      <option>Volkeno Studio</option>
                      <option>Easy Suite</option>
                      <option>Bakeli School</option>
                      <option>Bakeli Learning</option>
                      <option>Bakeli Work</option>
                    </select>
                  </div>
                </div>

                {/* Dates et récurrence */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelClass}>
                      Date d’engagement
                    </label>
                    <div className="relative">
                      <CalendarDays
                        size={15}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="date"
                        value={form.engagementDate}
                        onChange={(e) =>
                          updateForm("engagementDate", e.target.value)
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Date d’échéance <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="date"
                      value={form.dueDate}
                      onChange={(e) =>
                        updateForm("dueDate", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Fréquence de récurrence
                    </label>
                    <select
                      value={form.recurrence}
                      onChange={(e) =>
                        updateForm("recurrence", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Ponctuel</option>
                      <option>Mensuel</option>
                      <option>Trimestriel</option>
                      <option>Semestriel</option>
                      <option>Annuel</option>
                    </select>
                  </div>
                </div>

                {/* Priorité et description */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Priorité</label>
                    <select
                      value={form.priority}
                      onChange={(e) =>
                        updateForm("priority", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Normale</option>
                      <option>Haute</option>
                      <option>Urgente</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Description</label>
                    <input
                      value={form.description}
                      onChange={(e) =>
                        updateForm("description", e.target.value)
                      }
                      placeholder="Ex: Facture mensuelle fibre optique"
                      className={inputClass}
                    />
                  </div>
                </div>

                {createError && (
                  <p className="flex items-center gap-2 text-xs text-red-600">
                    <AlertCircle size={15} />
                    {createError}
                  </p>
                )}
              </div>

              {/* BOUTONS DU MODAL */}
              <div className="flex shrink-0 justify-end gap-2 border-t border-slate-200 bg-white px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={closeCreateModal}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  <Plus size={16} />
                  Créer l’engagement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PANNEAU LATÉRAL : DÉTAIL ET PAIEMENT */}
      {selectedDebt && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <button
            aria-label="Fermer le détail"
            onClick={closePanel}
            className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]"
          />

          <aside className="relative flex h-full w-full max-w-[590px] flex-col bg-white shadow-2xl">
            <div className="flex shrink-0 items-start justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {selectedDebt.name}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedDebt.reference} · {selectedDebt.category}
                </p>
              </div>

              <button
                onClick={closePanel}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {/* MONTANTS */}
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div>
                  <span className="text-xs text-slate-500">Initial</span>
                  <p className="mt-1 text-xs font-semibold text-slate-900">
                    {formatMoney(selectedDebt.initial)}
                  </p>
                </div>

                <div>
                  <span className="text-xs text-slate-500">Payé</span>
                  <p className="mt-1 text-xs font-semibold text-green-600">
                    {formatMoney(selectedDebt.paid)}
                  </p>
                </div>

                <div>
                  <span className="text-xs text-slate-500">Reste à payer</span>
                  <p className="mt-1 text-xs font-semibold text-slate-900">
                    {formatMoney(selectedDebt.initial - selectedDebt.paid)}
                  </p>
                </div>
              </div>

              {/* INFORMATIONS */}
              <div className="space-y-2 text-sm text-slate-600">
                <p>
                  <strong>Description :</strong> {selectedDebt.description}
                </p>
                <p>
                  <strong>Échéance :</strong> {selectedDebt.dueDate}
                </p>
                <p>
                  <strong>Récurrence :</strong> {selectedDebt.recurrence}
                </p>
                <p>
                  <strong>Entreprise :</strong> {selectedDebt.company}
                </p>
                <p>
                  <strong>Business unit :</strong>{" "}
                  {selectedDebt.businessUnit || "Aucune"}
                </p>
              </div>

              {/* PAIEMENT */}
              <section className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-4 font-semibold text-slate-900">
                  Enregistrer ou associer un paiement
                </h3>

                <div className="mb-4 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
                  <button
                    onClick={() => setPaymentMode("new")}
                    className={`rounded-md px-2 py-2 text-xs font-medium ${
                      paymentMode === "new"
                        ? "bg-white text-slate-900 shadow"
                        : "text-slate-500"
                    }`}
                  >
                    Nouveau décaissement
                  </button>

                  <button
                    onClick={() => setPaymentMode("existing")}
                    className={`rounded-md px-2 py-2 text-xs font-medium ${
                      paymentMode === "existing"
                        ? "bg-white text-slate-900 shadow"
                        : "text-slate-500"
                    }`}
                  >
                    Associer transaction existante
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                      Montant payé (FCFA)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={selectedDebt.initial - selectedDebt.paid}
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  {paymentMode === "new" ? (
                    <div>
                      <label className="mb-2 block text-xs font-medium text-slate-700">
                        Compte débité
                      </label>
                      <select
                        value={selectedAccount}
                        onChange={(e) => setSelectedAccount(e.target.value)}
                        className={inputClass}
                      >
                        {accounts.map((account) => (
                          <option key={account}>{account}</option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label className="mb-2 block text-xs font-medium text-slate-700">
                        Transaction existante
                      </label>
                      <select
                        value={selectedTransaction}
                        onChange={(e) =>
                          setSelectedTransaction(e.target.value)
                        }
                        className={inputClass}
                      >
                        <option value="">Sélectionner...</option>
                        <option value="EF-202611-0281">
                          EF-202611-0281 — Paiement fournisseur
                        </option>
                        <option value="EF-202611-0279">
                          EF-202611-0279 — Décaissement
                        </option>
                      </select>
                    </div>
                  )}
                </div>

                {message && (
                  <p
                    className={`mt-3 flex items-center gap-2 text-xs ${
                      message.includes("succès")
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {message.includes("succès") ? (
                      <CheckCircle2 size={15} />
                    ) : (
                      <AlertCircle size={15} />
                    )}
                    {message}
                  </p>
                )}

                <button
                  onClick={handlePayment}
                  disabled={selectedDebt.paid >= selectedDebt.initial}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  <CheckCircle2 size={17} />
                  Confirmer le paiement
                </button>
              </section>

              {/* HISTORIQUE */}
              <section className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-4 font-semibold text-slate-900">
                  Historique des paiements
                </h3>

                {selectedDebt.paid > 0 ? (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">
                      Paiement enregistré
                    </span>
                    <strong className="text-green-600">
                      {formatMoney(selectedDebt.paid)}
                    </strong>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    Aucun paiement enregistré pour le moment.
                  </p>
                )}
              </section>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, green, orange }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p
        className={`mt-2 text-xl font-bold ${
          green
            ? "text-green-600"
            : orange
              ? "text-orange-500"
              : "text-slate-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
