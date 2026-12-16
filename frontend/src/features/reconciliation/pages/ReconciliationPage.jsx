
import { useState } from "react";
import {
  Upload,
  Plus,
  Link2,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { PageHeader } from "../../../components/ui/PageHeader";
import { formatFCFA } from "../../../utils/formatCurrency";

const initialLines = [
  {
    id: 1,
    label: "Encaissement client relevé bancaire / Wave",
    date: "22/11/2026",
    amount: 450000,
    type: "income",
  },
  {
    id: 2,
    label: "Commission marchande / Frais relevé",
    date: "19/11/2026",
    amount: -25000,
    type: "expense",
  },
];

const formatMoney = (value) => formatFCFA(Math.abs(Number(value) || 0));

export function ReconciliationPage() {
  const [account, setAccount] = useState(
    "Volkeno — Orange Money Marchand"
  );

  const [statementBalance, setStatementBalance] = useState("355000");
  const [date, setDate] = useState("2026-11-25");

  const [justification, setJustification] = useState(
    "Frais de tenue / commission Mobile Money non encore saisis sur la période."
  );

  const [associations, setAssociations] = useState({});
  const [confirmed, setConfirmed] = useState(false);

  const calculatedBalance = 380000;
  const difference = calculatedBalance - Number(statementBalance || 0);

  const handleConfirm = () => {
    if (!justification.trim()) {
      alert("Veuillez renseigner la justification de l'écart.");
      return;
    }

    setConfirmed(true);
  };

  return (
    <div className="min-h-full bg-[#f8fafc] px-5 py-7 text-slate-800 sm:px-7 lg:px-8">

      {/* EN-TÊTE */}
      <PageHeader
        eyebrow=""
        title="Rapprochement des comptes"
        description="Comparez le solde calculé Easy Finance au solde réel de votre relevé bancaire ou Mobile Money"
        action={
          <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={
              "inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm " +
              "font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
            }
          >
            <Upload size={16} />
            Importer relevé XLSX/CSV
          </button>

          <button
            type="button"
            className={
              "inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm " +
              "font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
            }
          >
            <Plus size={16} />
            Ajouter opération manquante
          </button>
          </div>
        }
      />

      {/* FORMULAIRE DE RAPPROCHEMENT */}
      <section className="mb-5 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2 xl:grid-cols-3">

        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Compte à rapprocher <span className="text-red-500">*</span>
          </label>

          <select
            value={account}
            onChange={(e) => {
              setAccount(e.target.value);
              setConfirmed(false);
            }}
            className={
              "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 " +
              "outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            }
          >
            <option>Volkeno — Orange Money Marchand</option>
            <option>Volkeno — Banque principale SGBS</option>
            <option>Volkeno — Banque projets CBAO</option>
            <option>Volkeno — Wave Business</option>
            <option>Bakeli — Caisse principale</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Solde constaté sur le relevé (FCFA){" "}
            <span className="text-red-500">*</span>
          </label>

          <input
            type="number"
            value={statementBalance}
            onChange={(e) => {
              setStatementBalance(e.target.value);
              setConfirmed(false);
            }}
            className={
              "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 " +
              "outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            }
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Date de rapprochement
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setConfirmed(false);
            }}
            className={
              "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 " +
              "outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            }
          />
        </div>
      </section>

      {/* INDICATEURS FINANCIERS */}
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">
            Solde calculé Easy Finance
          </p>

          <strong className="mt-2 block font-mono text-xl font-bold tracking-tight text-slate-900">
            {formatMoney(calculatedBalance)}
          </strong>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">
            Solde du relevé
          </p>

          <strong className="mt-2 block font-mono text-xl font-bold tracking-tight text-slate-900">
            {formatMoney(statementBalance)}
          </strong>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">
            Écart à justifier
          </p>

          <strong
            className={`mt-2 block font-mono text-xl font-bold tracking-tight ${
              difference === 0 ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {difference > 0 ? "+" : difference < 0 ? "-" : ""}
            {formatMoney(difference)}
          </strong>

          <small className="mt-1 block text-xs text-slate-500">
            Ne jamais masquer un écart
          </small>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">
            Opérations non rapprochées
          </p>

          <strong className="mt-2 block font-mono text-xl font-bold text-slate-900">
            1
          </strong>

          <small className="mt-1 block text-xs text-slate-500">
            0 doublon(s) potentiel(s)
          </small>
        </div>
      </div>

      {/* CONTENU PRINCIPAL */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1.02fr_1fr]">

        {/* LIGNES DU RELEVÉ */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-800">
              Lignes du relevé à associer
            </h2>

            <FileSpreadsheet size={17} className="text-slate-500" />
          </div>

          {initialLines.map((line) => (
            <div
              key={line.id}
              className="border-b border-slate-200 px-5 py-4 last:border-b-0"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">

                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800">
                    {line.label}
                  </p>

                  <small className="mt-1 block text-xs text-slate-500">
                    {line.date}
                  </small>
                </div>

                <strong
                  className={`shrink-0 font-mono text-sm font-semibold ${
                    line.type === "income"
                      ? "text-emerald-600"
                      : "text-slate-800"
                  }`}
                >
                  {line.amount > 0 ? "+" : "-"}
                  {formatMoney(line.amount)}
                </strong>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <Link2
                  size={15}
                  className="shrink-0 text-slate-500"
                />

                <select
                  value={associations[line.id] || ""}
                  onChange={(e) =>
                    setAssociations((current) => ({
                      ...current,
                      [line.id]: e.target.value,
                    }))
                  }
                  className={
                    "h-9 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 " +
                    "outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  }
                >
                  <option value="">
                    Associer à une transaction Easy Finance...
                  </option>

                  <option value="transaction-1">
                    EF-202611-0281 — Encaissement client
                  </option>

                  <option value="transaction-2">
                    EF-202611-0279 — Frais bancaires
                  </option>

                  <option value="transaction-3">
                    EF-202611-0265 — Autre opération
                  </option>
                </select>
              </div>
            </div>
          ))}
        </section>

        {/* COLONNE DROITE */}
        <div className="flex flex-col gap-5">

          {/* CONFIRMATION */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            <h2 className="mb-5 text-sm font-semibold text-slate-800">
              Documentation de l’écart &amp; Confirmation
            </h2>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Justification de l’écart (obligatoire){" "}
                <span className="text-red-500">*</span>
              </label>

              <textarea
                rows="2"
                value={justification}
                onChange={(e) => {
                  setJustification(e.target.value);
                  setConfirmed(false);
                }}
                className={
                  "w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 " +
                  "outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                }
              />
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Règle de contrôle : Easy Finance ne modifie jamais artificiellement
              votre solde pour masquer un écart.
            </p>

            <button
              type="button"
              onClick={handleConfirm}
              className={
                "mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#079989] px-4 py-3 text-sm " +
                "font-semibold text-white transition hover:bg-[#078578] active:scale-[0.99]"
              }
            >
              <CheckCircle2 size={17} />
              Confirmer le rapprochement du compte
            </button>

            {confirmed && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0" />

                <span>
                  Rapprochement confirmé pour {account}.
                </span>
              </div>
            )}
          </section>

          {/* HISTORIQUE */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 px-5 py-4">
              <h2 className="text-sm font-semibold text-slate-800">
                Historique des rapprochements
              </h2>
            </div>

            <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">

              <div>
                <p className="text-sm font-medium text-slate-800">
                  Le 25/11/2026
                </p>

                <small className="mt-1 block text-xs text-slate-500">
                  Par Ndeye Fatou Seck
                </small>
              </div>

              <div className="sm:text-right">
                <strong className="block font-mono text-sm font-semibold text-slate-900">
                  355 000 FCFA
                </strong>

                <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-red-600">
                  <AlertCircle size={14} />
                  Écart : 25 000 FCFA
                </span>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

export default ReconciliationPage;
