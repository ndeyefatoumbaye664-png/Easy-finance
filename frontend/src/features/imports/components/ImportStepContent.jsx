import {
  AlertCircle,
  CheckCircle2,
  FileSpreadsheet,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { Button } from "../../../components/ui/Button";

export function ImportStepContent({
  step,
  importTypes,
  selectedType,
  onSelectType,
  inputRef,
  onFileSelect,
  file,
  onRemoveFile,
  headers,
  columnMapping,
  requiredFields,
  onColumnMappingChange,
  includeDuplicates,
  onIncludeDuplicatesChange,
  previewRows,
  rowCount,
  importResult,
  error,
}) {
  return (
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
                aria-pressed={selectedType === type}
                onClick={() => onSelectType(type)}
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
            className={
              "flex min-h-48 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed " +
              "border-slate-300 bg-slate-50 p-6 text-center transition hover:border-teal-500 hover:bg-teal-50/40"
            }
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
            onChange={(event) => onFileSelect(event.target.files?.[0])}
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
              <Button
                variant="icon"
                size="icon"
                aria-label="Retirer le fichier"
                onClick={onRemoveFile}
              >
                <X size={18} />
              </Button>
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
                    onColumnMappingChange(header, event.target.value)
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
                  onIncludeDuplicatesChange(event.target.checked)
                }
                className="mt-1 accent-teal-600"
              />
              <span>
                Autoriser l’importation des lignes potentiellement dupliquées.
              </span>
            </label>

            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              <AlertCircle size={16} className="mb-1 inline" /> Le contrôle
              définitif des doublons doit être effectué par le système avant
              l'enregistrement.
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
            {rowCount} ligne(s) détectée(s).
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
    </div>
  );
}
