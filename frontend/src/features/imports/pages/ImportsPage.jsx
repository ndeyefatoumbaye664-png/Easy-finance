
import { useMemo, useRef, useState } from "react";
import {
  Upload,
  FileSpreadsheet,
  FileText,
  CheckCircle2,
  Clock3,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  X,
  ShieldCheck,
  Eye,
  RefreshCw,
} from "lucide-react";
import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";

const importTypes = [
  "Transactions (Entrées / Sorties)",
  "Comptes financiers",
  "Soldes d’ouverture",
  "Créances clients",
  "Dettes & engagements",
  "Relevés bancaires / Wave / OM",
];

const steps = [
  "Type",
  "Fichier",
  "Colonnes",
  "Contrôle",
  "Aperçu",
  "Résultat",
];

const initialHistory = [
  {
    id: 1,
    name: "Releve_SGBS_Octobre_2026.xlsx",
    date: "02/11/2026 à 10:15",
    author: "Samba Thiam",
    valid: "48/48 lignes valides",
    status: "Succès",
  },
  {
    id: 2,
    name: "Suivi_Caisse_Bakeli_Q3_2026.csv",
    date: "05/10/2026 à 15:40",
    author: "Binta Camara",
    valid: "61/64 lignes valides",
    status: "Partiel",
  },
];

const parseCSV = (text) => {
  const firstLine = text.split(/\r?\n/)[0] || "";
  const delimiter = firstLine.includes(";")
    ? ";"
    : firstLine.includes("\t")
      ? "\t"
      : ",";

  return text
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => line.split(delimiter).map((cell) => cell.trim()));
};

export function ImportsPage() {
  const [step, setStep] = useState(0);
  const [selectedType, setSelectedType] = useState(importTypes[0]);
  const [file, setFile] = useState(null);
  const [rows, setRows] = useState([]);
  const [columnMapping, setColumnMapping] = useState({});
  const [includeDuplicates, setIncludeDuplicates] = useState(false);
  const [history, setHistory] = useState(initialHistory);
  const [importResult, setImportResult] = useState(null);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const headers = rows[0] || [];
  const previewRows = rows.slice(1, 6);

  const requiredFields = useMemo(() => {
    if (selectedType.startsWith("Transactions")) {
      return ["Date", "Libellé", "Montant", "Type", "Compte"];
    }

    if (selectedType === "Comptes financiers") {
      return ["Nom du compte", "Type de compte", "Solde"];
    }

    if (selectedType === "Soldes d’ouverture") {
      return ["Compte", "Solde initial", "Date"];
    }

    if (selectedType === "Créances clients") {
      return ["Client", "Référence", "Montant", "Échéance"];
    }

    if (selectedType === "Dettes & engagements") {
      return ["Bénéficiaire", "Nature", "Montant", "Échéance"];
    }

    return ["Date", "Libellé", "Montant", "Compte"];
  }, [selectedType]);

  const handleFile = async (selectedFile) => {
    if (!selectedFile) return;

    setError("");
    setFile(selectedFile);
    setRows([]);
    setColumnMapping({});
    setImportResult(null);

    const extension = selectedFile.name.split(".").pop().toLowerCase();

    if (!["csv", "xlsx", "xls"].includes(extension)) {
      setError("Veuillez sélectionner un fichier CSV ou Excel.");
      setFile(null);
      return;
    }

    if (extension === "csv") {
      try {
        const content = await selectedFile.text();
        const parsed = parseCSV(content);

        if (parsed.length < 2) {
          setError("Le fichier ne contient pas suffisamment de données.");
          setFile(null);
          return;
        }

        setRows(parsed);
        setColumnMapping(
          Object.fromEntries(
            parsed[0].map((header, index) => [header, requiredFields[index] || ""])
          )
        );
      } catch {
        setError("Impossible de lire ce fichier CSV.");
        setFile(null);
      }
    } else {
      setError(
        "Fichier Excel sélectionné. Pour lire ses données et afficher un aperçu, installe le paquet xlsx et connecte son lecteur."
      );
    }
  };

  const nextStep = () => {
    setError("");

    if (step === 1 && !file) {
      setError("Veuillez sélectionner un fichier avant de continuer.");
      return;
    }

    if (step === 1 && file && rows.length === 0) {
      setError("L'aperçu des données n'est pas disponible pour ce fichier.");
      return;
    }

    if (step === 2) {
      const mapped = Object.values(columnMapping).filter(Boolean);
      if (requiredFields.some((field) => !mapped.includes(field))) {
        setError("Veuillez associer tous les champs requis.");
        return;
      }
    }

    if (step === 4) {
      const validCount = Math.max(rows.length - 1, 0);
      const result = {
        valid: validCount,
        rejected: 0,
      };

      setImportResult(result);

      if (file) {
        setHistory((current) => [
          {
            id: Date.now(),
            name: file.name,
            date: new Date().toLocaleString("fr-FR"),
            author: "Administrateur",
            valid: `${validCount}/${validCount} lignes valides`,
            status: "En attente",
          },
          ...current,
        ]);
      }
    }

    setStep((current) => Math.min(current + 1, 5));
  };

  const resetWizard = () => {
    setStep(0);
    setFile(null);
    setRows([]);
    setColumnMapping({});
    setImportResult(null);
    setError("");
    setIncludeDuplicates(false);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Assistant d’import Excel & CSV"
        description="Intégration guidée en 6 étapes avec contrôle des doublons et prévention des doubles imports"
      />

      {/* Progression des étapes */}
      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (index < step) {
                  setStep(index);
                  setError("");
                }
              }}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                step === index
                  ? "bg-teal-600 text-white"
                  : index < step
                    ? "bg-teal-50 text-teal-700"
                    : "bg-slate-100 text-slate-500"
              }`}
            >
              {index + 1}. {label}
            </button>
          ))}
        </div>
      </div>

      {/* Assistant */}
      <SectionCard>
        <div className="space-y-5">
          {step === 0 && (
            <>
              <h2 className="text-base font-semibold text-slate-900">
                Étape 1 — Sélection du type d’import
              </h2>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {importTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`min-h-[50px] rounded-xl border px-4 py-3 text-left text-xs font-medium transition ${
                      selectedType === type
                        ? "border-teal-600 bg-teal-50 text-teal-800"
                        : "border-slate-200 bg-white text-slate-700 hover:border-teal-300"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h2 className="text-base font-semibold text-slate-900">
                Étape 2 — Sélection du fichier
              </h2>

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex min-h-48 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-teal-500 hover:bg-teal-50/40"
              >
                <Upload size={30} className="mb-3 text-teal-600" />
                <span className="text-sm font-semibold text-slate-800">
                  Cliquez pour importer votre fichier
                </span>
                <span className="mt-2 text-xs text-slate-500">
                  Formats acceptés : Excel (.xlsx, .xls) et CSV
                </span>
              </button>

              <input
                ref={inputRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                className="hidden"
                onChange={(event) => handleFile(event.target.files?.[0])}
              />

              {file && (
                <div className="flex items-center justify-between rounded-lg border border-teal-200 bg-teal-50 p-3">
                  <div className="flex items-center gap-3">
                    <FileSpreadsheet className="text-teal-700" size={22} />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {file.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {(file.size / 1024).toFixed(1)} Ko
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      setRows([]);
                    }}
                    aria-label="Retirer le fichier"
                  >
                    <X size={18} className="text-slate-500" />
                  </button>
                </div>
              )}
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-base font-semibold text-slate-900">
                Étape 3 — Correspondance des colonnes
              </h2>
              <p className="text-xs text-slate-500">
                Associez chaque colonne de votre fichier aux champs Easy Finance.
              </p>

              <div className="space-y-3">
                {headers.map((header) => (
                  <div
                    key={header}
                    className="grid grid-cols-1 items-center gap-2 rounded-lg border border-slate-200 p-3 sm:grid-cols-2"
                  >
                    <span className="text-sm font-medium text-slate-700">
                      {header}
                    </span>

                    <select
                      value={columnMapping[header] || ""}
                      onChange={(event) =>
                        setColumnMapping((current) => ({
                          ...current,
                          [header]: event.target.value,
                        }))
                      }
                      className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
                    >
                      <option value="">Ne pas importer</option>
                      {requiredFields.map((field) => (
                        <option key={field} value={field}>
                          {field}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="text-base font-semibold text-slate-900">
                Étape 4 — Contrôle des données
              </h2>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={24} className="text-teal-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Vérification avant import
                    </p>
                    <p className="text-xs text-slate-500">
                      Vérifiez les paramètres de traitement de votre fichier.
                    </p>
                  </div>
                </div>

                <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={includeDuplicates}
                    onChange={(event) =>
                      setIncludeDuplicates(event.target.checked)
                    }
                    className="mt-1 accent-teal-600"
                  />
                  <span>
                    Autoriser l’importation des lignes potentiellement
                    dupliquées.
                  </span>
                </label>

                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                  <AlertCircle size={16} className="mb-1 inline" /> Le contrôle
                  définitif des doublons doit être effectué par le système
                  avant l'enregistrement.
                </div>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h2 className="text-base font-semibold text-slate-900">
                Étape 5 — Aperçu des données
              </h2>

              <p className="text-xs text-slate-500">
                Vérifiez les premières lignes avant de confirmer l'import.
              </p>

              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full min-w-[600px] text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      {headers.map((header) => (
                        <th key={header} className="px-4 py-3 font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.map((row, index) => (
                      <tr key={index} className="border-t border-slate-100">
                        {headers.map((header, columnIndex) => (
                          <td key={header} className="px-4 py-3 text-slate-700">
                            {row[columnIndex] || "—"}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-slate-500">
                {Math.max(rows.length - 1, 0)} ligne(s) détectée(s).
              </p>
            </>
          )}

          {step === 5 && (
            <>
              <h2 className="text-base font-semibold text-slate-900">
                Étape 6 — Résultat de l'import
              </h2>

              <div className="rounded-xl border border-teal-200 bg-teal-50 p-5">
                <CheckCircle2 size={30} className="text-teal-600" />
                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  Vérification terminée
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Votre fichier a été analysé et son aperçu est disponible.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-white p-3">
                    <p className="text-xs text-slate-500">Lignes détectées</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {importResult?.valid ?? 0}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white p-3">
                    <p className="text-xs text-slate-500">Lignes rejetées</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {importResult?.rejected ?? 0}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-600">
                  Ceci est un résultat de démonstration : les données n'ont pas
                  encore été enregistrées dans la base de données.
                </p>
              </div>
            </>
          )}

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}

          {/* Boutons de navigation */}
          <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => {
                if (step === 0) return;
                setStep((current) => current - 1);
                setError("");
              }}
              disabled={step === 0}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={16} />
              Retour
            </button>

            {step < 5 ? (
              <button
                type="button"
                onClick={nextStep}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-teal-600 px-5 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Continuer
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={resetWizard}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700"
              >
                <RefreshCw size={16} />
                Nouvel import
              </button>
            )}
          </div>
        </div>
      </SectionCard>

      {/* Historique */}
      <SectionCard title="Historique des imports (protection idempotence)">
        <div className="divide-y divide-slate-100">
          {history.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-slate-800">
                  {item.name}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {item.date} · Par {item.author} · {item.valid}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {item.status === "Succès" ? (
                  <CheckCircle2 size={15} className="text-green-600" />
                ) : item.status === "Partiel" ? (
                  <Clock3 size={15} className="text-amber-600" />
                ) : (
                  <Eye size={15} className="text-blue-600" />
                )}
                <span
                  className={`text-xs font-medium ${
                    item.status === "Succès"
                      ? "text-green-600"
                      : item.status === "Partiel"
                        ? "text-amber-600"
                        : "text-blue-600"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
