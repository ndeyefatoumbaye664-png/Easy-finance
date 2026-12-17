import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Camera,
  FileText,
  Repeat2,
  Upload,
  X,
} from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { initialAccounts } from "../../accounts/data/accounts";

const operationTypes = [
  { value: "Entrée", Icon: ArrowDownLeft },
  { value: "Sortie", Icon: ArrowUpRight },
  { value: "Transfert", Icon: Repeat2 },
];

const categories = {
  Entrée: ["Ventes", "Frais de formation", "Autres encaissements"],
  Sortie: ["Salaires", "Fournitures", "Télécommunications", "Autres dépenses"],
  Transfert: ["Transfert interne"],
};

const today = () => {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
};

const companies = [...new Set(initialAccounts.map((account) => account.company))];

const inputClass =
  "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100";
const labelClass = "block space-y-1.5 text-xs font-medium text-slate-800";

export function NewOperationModal({ onClose, onSave }) {
  const [type, setType] = useState("Sortie");
  const [company, setCompany] = useState(companies[0] ?? "");
  const [accountId, setAccountId] = useState(
    initialAccounts.find((account) => account.company === companies[0])?.id ?? ""
  );
  const [form, setForm] = useState({
    amount: "",
    date: today(),
    valueDate: today(),
    category: categories.Sortie[0],
    beneficiary: "",
    description: "",
    businessUnit: "",
    project: "",
    costCenter: "",
    reference: "",
    internalComment: "",
  });
  const [attachment, setAttachment] = useState(null);
  const [notice, setNotice] = useState("");
  const fileInputRef = useRef(null);
  const photoInputRef = useRef(null);
  const accounts = useMemo(
    () => initialAccounts.filter((account) => account.company === company),
    [company]
  );
  const selectedAccount = initialAccounts.find(
    (account) => account.id === Number(accountId)
  );
  const destinationAccounts = initialAccounts.filter(
    (account) => account.id !== Number(accountId)
  );
  const [destinationAccountId, setDestinationAccountId] = useState(
    initialAccounts.find((account) => account.id !== Number(accountId))?.id ?? ""
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleCompanyChange = (event) => {
    const nextCompany = event.target.value;
    const nextAccount = initialAccounts.find(
      (account) => account.company === nextCompany
    );
    setCompany(nextCompany);
    setAccountId(nextAccount?.id ?? "");
  };

  const handleTypeChange = (nextType) => {
    setType(nextType);
    setForm((current) => ({
      ...current,
      category: categories[nextType][0],
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setNotice("");

    if (!selectedAccount || Number(form.amount) <= 0) return;
    if (
      type === "Transfert" &&
      Number(destinationAccountId) === Number(accountId)
    ) {
      setNotice("Choisissez un compte destinataire différent du compte source.");
      return;
    }

    const action = event.nativeEvent.submitter?.value ?? "confirm";
    onSave({
      ...form,
      type,
      amount: Number(form.amount),
      company,
      accountId: Number(accountId),
      accountName: selectedAccount.name,
      destinationAccountId:
        type === "Transfert" ? Number(destinationAccountId) : null,
      attachment,
      status: action === "draft" ? "draft" : "confirmed",
    });

    if (action === "another") {
      setForm((current) => ({
        ...current,
        amount: "",
        beneficiary: "",
        description: "",
        reference: "",
        internalComment: "",
      }));
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      if (photoInputRef.current) photoInputRef.current.value = "";
      setNotice("Opération ajoutée à la session de démonstration. Vous pouvez en saisir une autre.");
      return;
    }

    onClose();
  };

  const selectAttachment = (event) => {
    setAttachment(event.target.files?.[0] ?? null);
    setNotice("");
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/45 p-0 sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-operation-title"
        className="my-0 flex max-h-screen w-full max-w-[680px] flex-col overflow-hidden bg-white shadow-2xl sm:my-4 sm:max-h-[calc(100vh-2rem)] sm:rounded-xl"
      >
        <header className="flex shrink-0 items-start justify-between border-b border-slate-200 px-4 py-4 sm:px-6">
          <div>
            <h2
              id="new-operation-title"
              className="text-lg font-semibold text-slate-900"
            >
              Nouvelle opération financière
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Saisie rapide en moins de 30 secondes · Montants en FCFA (XOF)
            </p>
          </div>
          <button
            type="button"
            aria-label="Fermer la fenêtre"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="min-h-0 overflow-y-auto">
          <div className="space-y-4 p-4 sm:p-6">
            <fieldset>
              <legend className="mb-2 text-xs font-medium text-slate-800">
                1. Type d’opération <span className="text-red-500">*</span>
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {operationTypes.map(({ value, Icon }) => {
                  const active = type === value;
                  const activeStyle =
                    value === "Sortie"
                      ? "border-red-500 bg-red-50/70 text-red-600"
                      : value === "Entrée"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-teal-500 bg-teal-50 text-teal-700";

                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleTypeChange(value)}
                      className={`flex h-12 items-center gap-3 rounded-xl border px-4 text-sm font-semibold transition ${
                        active
                          ? activeStyle
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon size={16} />
                      {value}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className={labelClass}>
                Montant (FCFA) <span className="text-red-500">*</span>
                <input
                  required
                  min="1"
                  step="1"
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={updateForm}
                  placeholder="Ex : 250000"
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                Date de l’opération <span className="text-red-500">*</span>
                <input
                  required
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={updateForm}
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                Entreprise <span className="text-red-500">*</span>
                <select
                  required
                  value={company}
                  onChange={handleCompanyChange}
                  className={inputClass}
                >
                  {companies.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                Compte financier <span className="text-red-500">*</span>
                <select
                  required
                  value={accountId}
                  onChange={(event) => setAccountId(Number(event.target.value))}
                  className={inputClass}
                >
                  {accounts.map((account) => (
                    <option key={account.id} value={account.id}>
                      {account.company} — {account.name}
                    </option>
                  ))}
                </select>
              </label>

              {type === "Transfert" && (
                <label className={`${labelClass} sm:col-span-2`}>
                  Compte destinataire <span className="text-red-500">*</span>
                  <select
                    required
                    value={destinationAccountId}
                    onChange={(event) =>
                      setDestinationAccountId(Number(event.target.value))
                    }
                    className={inputClass}
                  >
                    {destinationAccounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.company} — {account.name}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label className={labelClass}>
                Catégorie financière <span className="text-red-500">*</span>
                <select
                  required
                  name="category"
                  value={form.category}
                  onChange={updateForm}
                  className={inputClass}
                >
                  {categories[type].map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                Fournisseur / Bénéficiaire
                <input
                  name="beneficiary"
                  value={form.beneficiary}
                  onChange={updateForm}
                  placeholder="Ex : Teranga Telecom SA"
                  className={inputClass}
                />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                Description / Libellé <span className="text-red-500">*</span>
                <input
                  required
                  name="description"
                  value={form.description}
                  onChange={updateForm}
                  placeholder="Ex : Règlement facture prestation mensuelle"
                  className={inputClass}
                />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["businessUnit", "Business unit", ["Aucune", "Direction générale", "Finance", "Bakeli"]],
                ["project", "Projet", ["Aucun", "Fonctionnement", "Formation", "Développement"]],
                ["costCenter", "Centre de coûts", ["Aucun", "Administration", "Opérations", "Informatique"]],
              ].map(([name, label, options]) => (
                <label key={name} className={labelClass}>
                  {label}
                  <select
                    name={name}
                    value={form[name]}
                    onChange={updateForm}
                    className={inputClass}
                  >
                    {options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className={labelClass}>
                Référence externe (Wave / Banque)
                <input
                  name="reference"
                  value={form.reference}
                  onChange={updateForm}
                  placeholder="Ex : TXN-WAVE-9921"
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                Date de valeur
                <input
                  type="date"
                  name="valueDate"
                  value={form.valueDate}
                  onChange={updateForm}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-800">
                  Pièce justificative (PDF, JPG, PNG)
                </p>
                <p className="mt-1 truncate text-[11px] text-slate-500">
                  {attachment?.name ?? "Aucun fichier joint pour le moment"}
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                className="hidden"
                onChange={selectAttachment}
              />
              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={selectAttachment}
              />
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={14} />
                  Fichier
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => photoInputRef.current?.click()}
                >
                  <Camera size={14} />
                  Photo
                </Button>
              </div>
            </div>

            <label className={labelClass}>
              Commentaire interne
              <textarea
                name="internalComment"
                rows={2}
                value={form.internalComment}
                onChange={updateForm}
                placeholder="Précision utile pour le rapprochement ou la validation..."
                className="w-full resize-y rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              />
            </label>

            {notice && (
              <p role="status" className="rounded-lg bg-teal-50 p-3 text-xs text-teal-700">
                {notice}
              </p>
            )}

            <p className="flex items-center gap-2 text-[11px] text-slate-500">
              <FileText size={14} />
              Formulaire de démonstration frontend : les données ne sont pas
              envoyées au backend.
            </p>
          </div>

          <footer className="sticky bottom-0 flex flex-wrap justify-end gap-2 border-t border-slate-200 bg-white px-4 py-3 sm:px-6">
            <Button type="button" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit" name="action" value="draft">
              Enregistrer en brouillon
            </Button>
            <Button type="submit" name="action" value="another">
              Enregistrer et ajouter une autre
            </Button>
            <Button type="submit" variant="primary" name="action" value="confirm">
              Confirmer l’opération
            </Button>
          </footer>
        </form>
      </section>
    </div>
  );
}
