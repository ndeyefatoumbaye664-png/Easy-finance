import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RefreshCw } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { ImportHistory } from "../components/ImportHistory";
import { ImportStepContent } from "../components/ImportStepContent";
import { ImportStepNavigation } from "../components/ImportStepNavigation";
import {
  importSteps,
  importTypes,
  initialHistory,
} from "../data/importOptions";
import {
  createColumnMapping,
  getRequiredFields,
  hasRequiredColumnMappings,
  parseCSV,
} from "../utils/importUtils";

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
  const requiredFields = getRequiredFields(selectedType);

  async function handleFile(selectedFile) {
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

    if (extension !== "csv") {
      setError(
        "Fichier Excel sélectionné. Pour lire ses données et afficher un aperçu, installe le paquet xlsx et connecte son lecteur."
      );
      return;
    }

    try {
      const content = await selectedFile.text();
      const parsed = parseCSV(content);

      if (parsed.length < 2) {
        setError("Le fichier ne contient pas suffisamment de données.");
        setFile(null);
        return;
      }

      setRows(parsed);
      setColumnMapping(createColumnMapping(parsed[0], requiredFields));
    } catch {
      setError("Impossible de lire ce fichier CSV.");
      setFile(null);
    }
  }

  function nextStep() {
    setError("");

    if (step === 1 && !file) {
      setError("Veuillez sélectionner un fichier avant de continuer.");
      return;
    }

    if (step === 1 && rows.length === 0) {
      setError("L'aperçu des données n'est pas disponible pour ce fichier.");
      return;
    }

    if (step === 2 && !hasRequiredColumnMappings(columnMapping, requiredFields)) {
      setError("Veuillez associer tous les champs requis.");
      return;
    }

    if (step === 4) {
      const validCount = Math.max(rows.length - 1, 0);
      setImportResult({ valid: validCount, rejected: 0 });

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

    setStep((current) => Math.min(current + 1, importSteps.length - 1));
  }

  function resetWizard() {
    setStep(0);
    setFile(null);
    setRows([]);
    setColumnMapping({});
    setImportResult(null);
    setError("");
    setIncludeDuplicates(false);
  }

  function selectPreviousStep(index) {
    if (index >= step) return;
    setStep(index);
    setError("");
  }

  function removeFile() {
    setFile(null);
    setRows([]);
  }

  function updateColumnMapping(header, field) {
    setColumnMapping((current) => ({ ...current, [header]: field }));
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Assistant d’import Excel & CSV"
        description="Intégration guidée en 6 étapes avec contrôle des doublons et prévention des doubles imports"
      />

      <ImportStepNavigation
        steps={importSteps}
        currentStep={step}
        onStepSelect={selectPreviousStep}
      />

      <SectionCard>
        <div className="space-y-5">
          <ImportStepContent
            step={step}
            importTypes={importTypes}
            selectedType={selectedType}
            onSelectType={setSelectedType}
            inputRef={inputRef}
            onFileSelect={handleFile}
            file={file}
            onRemoveFile={removeFile}
            headers={headers}
            columnMapping={columnMapping}
            requiredFields={requiredFields}
            onColumnMappingChange={updateColumnMapping}
            includeDuplicates={includeDuplicates}
            onIncludeDuplicatesChange={setIncludeDuplicates}
            previewRows={previewRows}
            rowCount={Math.max(rows.length - 1, 0)}
            importResult={importResult}
            error={error}
          />

          <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-4">
            <Button
              onClick={() => {
                if (step === 0) return;
                setStep((current) => current - 1);
                setError("");
              }}
              disabled={step === 0}
            >
              <ArrowLeft size={16} />
              Retour
            </Button>

            {step < importSteps.length - 1 ? (
              <Button variant="primary" size="wide" onClick={nextStep}>
                Continuer
                <ArrowRight size={16} />
              </Button>
            ) : (
              <Button variant="primary" size="wide" onClick={resetWizard}>
                <RefreshCw size={16} />
                Nouvel import
              </Button>
            )}
          </div>
        </div>
      </SectionCard>

      <ImportHistory items={history} />
    </div>
  );
}
