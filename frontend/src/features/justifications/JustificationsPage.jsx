import { useEffect, useMemo, useRef, useState } from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import {
  Upload,
  Search,
  FileText,
  Eye,
  Trash2,
  Grid2X2,
  List,
  AlertCircle,
  X,
  Download,
} from "lucide-react";

const initialDocuments = [
  {
    id: 1,
    name: "Facture_Teranga_Telecom_Nov2026.pdf",
    type: "PDF",
    size: "420 Ko",
    category: "Facture",
    date: "22/11/2026",
    description: "Facture développement portail client – 2 850 000 FCFA TTC",
  },
  {
    id: 2,
    name: "Recu_Wave_EasySuite_Pro.png",
    type: "PNG",
    size: "185 Ko",
    category: "Justificatif Wave",
    date: "21/11/2026",
    description: "Confirmation paiement Wave Business abonnement annuel",
  },
  {
    id: 3,
    name: "Releve_Ecobank_Bakeli_Nov2026.pdf",
    type: "PDF",
    size: "890 Ko",
    category: "Relevé bancaire",
    date: "23/11/2026",
    description: "Relevé bancaire Ecobank du 01/11/2026 au 23/11/2026",
  },
  {
    id: 4,
    name: "Quittance_Loyer_SacreCoeur_Nov2026.pdf",
    type: "PDF",
    size: "310 Ko",
    category: "Reçu",
    date: "05/11/2026",
    description: "Loyer bureaux siège Volkeno Sacré-Cœur – 850 000 FCFA",
  },
  {
    id: 5,
    name: "Facture_Senelec_Nov2026.pdf",
    type: "PDF",
    size: "275 Ko",
    category: "Facture",
    date: "18/11/2026",
    description: "Facture d'électricité des bureaux – 245 000 FCFA",
  },
  {
    id: 6,
    name: "Recu_OrangeMoney_Fournitures.png",
    type: "PNG",
    size: "142 Ko",
    category: "Justificatif Wave",
    date: "16/11/2026",
    description: "Paiement mobile pour l'achat de fournitures de bureau",
  },
  {
    id: 7,
    name: "Facture_Internet_Fibre_Oct2026.pdf",
    type: "PDF",
    size: "198 Ko",
    category: "Facture",
    date: "02/11/2026",
    description: "Abonnement internet fibre des bureaux – 95 000 FCFA",
  },
  {
    id: 8,
    name: "Recu_Maintenance_Imprimante.pdf",
    type: "PDF",
    size: "220 Ko",
    category: "Reçu",
    date: "30/10/2026",
    description: "Entretien et réparation de l'imprimante du service comptable",
  },
];

const formatSize = (bytes) => {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
};

export function JustificationsPage() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [activeTab, setActiveTab] = useState("library");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [view, setView] = useState("grid");
  const [selectedDocument, setSelectedDocument] = useState(null);
  const fileInputRef = useRef(null);
  const documentsRef = useRef(documents);
  documentsRef.current = documents;

  useEffect(() => {
    return () => {
      documentsRef.current.forEach((document) => {
        if (document.previewUrl) {
          URL.revokeObjectURL(document.previewUrl);
        }
      });
    };
  }, []);

  useEffect(() => {
    if (!selectedDocument) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedDocument(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedDocument]);

  const filteredDocuments = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return documents.filter((document) => {
      const matchesSearch =
        !normalizedSearch ||
        document.name.toLowerCase().includes(normalizedSearch) ||
        document.description.toLowerCase().includes(normalizedSearch) ||
        document.category.toLowerCase().includes(normalizedSearch);

      const matchesType =
        typeFilter === "all" || document.category === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [documents, search, typeFilter]);

  const handleUpload = (event) => {
    const files = Array.from(event.target.files || []);

    const newDocuments = files.map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      type: file.name.split(".").pop().toUpperCase(),
      size: formatSize(file.size),
      category: file.type.includes("image")
        ? "Image"
        : file.type === "application/pdf"
          ? "Document PDF"
          : "Document",
      date: new Date().toLocaleDateString("fr-FR"),
      description: "Nouveau justificatif ajouté à la bibliothèque.",
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setDocuments((current) => [...newDocuments, ...current]);
    setActiveTab("library");
    event.target.value = "";
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer ce justificatif ?"
    );

    if (confirmed) {
      const documentToDelete = documents.find((document) => document.id === id);
      if (documentToDelete?.previewUrl) {
        URL.revokeObjectURL(documentToDelete.previewUrl);
      }
      setDocuments((current) => current.filter((document) => document.id !== id));
      setSelectedDocument(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* En-tête */}
      <PageHeader
        compact
        eyebrow=""
        title="Justificatifs"
        description="Bibliothèque centralisée des factures, reçus Wave/OM et relevés bancaires"
        action={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={
              "inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 text-sm " +
              "font-semibold text-white shadow-sm transition hover:bg-teal-700"
            }
          >
            <Upload size={16} />
            Ajouter un justificatif
          </button>
        }
      />
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xls,.xlsx"
        className="hidden"
        onChange={handleUpload}
      />

      {/* Onglets et affichage */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1" role="tablist" aria-label="Bibliothèque de justificatifs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "library"}
            onClick={() => setActiveTab("library")}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs font-semibold transition ${
              activeTab === "library"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Bibliothèque ({documents.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "missing"}
            onClick={() => setActiveTab("missing")}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium transition ${
              activeTab === "missing"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <AlertCircle size={14} className="text-amber-600" />
            Opérations sans justificatif (12)
          </button>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            aria-label="Affichage en grille"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
            className={`rounded-md p-2 ${
              view === "grid"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500"
            }`}
          >
            <Grid2X2 size={17} />
          </button>

          <button
            type="button"
            aria-label="Affichage en liste"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
            className={`rounded-md p-2 ${
              view === "list"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500"
            }`}
          >
            <List size={17} />
          </button>
        </div>
      </div>

      {/* Recherche et filtre */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_240px]">
          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              aria-label="Rechercher un justificatif"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher un document..."
              className={
                "h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-700 " +
                "outline-none placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              }
            />
          </div>

          <select
            aria-label="Filtrer par type de document"
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-500"
          >
            <option value="all">Tous types de documents</option>
            <option value="Facture">Factures</option>
            <option value="Justificatif Wave">Justificatifs Wave</option>
            <option value="Relevé bancaire">Relevés bancaires</option>
            <option value="Reçu">Reçus</option>
            <option value="Image">Images</option>
            <option value="Document">Autres documents</option>
          </select>
        </div>
      </div>

      {/* Bibliothèque */}
      {activeTab === "library" ? (
        filteredDocuments.length > 0 ? (
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
                : "flex flex-col gap-3"
            }
          >
            {filteredDocuments.map((document) => (
              <article
                key={document.id}
                className={`rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm ${
                  view === "list"
                    ? "flex flex-col gap-4 sm:flex-row sm:items-center"
                    : ""
                }`}
              >
                <div className={`min-w-0 flex-1 ${view === "list" ? "sm:flex sm:items-center sm:gap-4" : ""}`}>
                  <div className={`mb-3 flex items-center justify-between ${view === "list" ? "sm:mb-0 sm:w-24 sm:shrink-0 sm:flex-col sm:items-start sm:gap-2" : ""}`}>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                      <FileText size={19} />
                    </div>

                    <span className="text-[11px] font-medium text-slate-400">
                      {document.type} · {document.size}
                    </span>
                  </div>

                  <h3
                    className="truncate text-[13px] font-semibold text-slate-800"
                    title={document.name}
                  >
                    {document.name}
                  </h3>

                  <p className="mt-1 text-[11px] text-slate-500">
                    {document.category} · {document.date}
                  </p>

                  <p className="mt-3 min-h-10 text-xs leading-5 text-slate-500">
                    {document.description}
                  </p>
                </div>

                <div className={`mt-3 flex items-center justify-between border-t border-slate-100 pt-3 ${view === "list" ? "sm:mt-0 sm:w-32 sm:shrink-0 sm:justify-end sm:gap-2 sm:border-0 sm:pt-0" : ""}`}>
                  <button
                    type="button"
                    onClick={() => setSelectedDocument(document)}
                    className={
                      "inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-medium " +
                      "text-slate-700 transition hover:bg-slate-50"
                    }
                  >
                    <Eye size={15} />
                    Aperçu
                  </button>

                  <button
                    type="button"
                    aria-label={`Supprimer ${document.name}`}
                    onClick={() => handleDelete(document.id)}
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-14 text-center">
            <FileText className="mx-auto mb-3 text-slate-300" size={32} />
            <h3 className="text-sm font-semibold text-slate-800">
              Aucun document trouvé
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Modifiez votre recherche ou ajoutez un justificatif.
            </p>
          </div>
        )
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
              <AlertCircle size={19} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                Opérations sans justificatif
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Les opérations qui nécessitent un document justificatif
                apparaîtront dans cette section.
              </p>
              <p className="mt-3 text-xs font-medium text-amber-700">
                12 opérations sont à compléter.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Fenêtre d'aperçu */}
      {selectedDocument && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4"
          onClick={() => setSelectedDocument(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="document-preview-title"
            className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2
                  id="document-preview-title"
                  className="text-base font-bold text-slate-900"
                >
                  Aperçu du justificatif
                </h2>
                <p className="mt-1 truncate text-xs text-slate-500">
                  {selectedDocument.name}
                </p>
              </div>

              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setSelectedDocument(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-6 text-center">
              <FileText className="mx-auto text-teal-600" size={38} />
              <p className="mt-3 text-sm font-semibold text-slate-800">
                {selectedDocument.name}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {selectedDocument.type} · {selectedDocument.size}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                {selectedDocument.description}
              </p>

              {selectedDocument.previewUrl &&
                selectedDocument.file?.type.startsWith("image/") && (
                  <img
                    src={selectedDocument.previewUrl}
                    alt={selectedDocument.name}
                    className="mx-auto mt-5 max-h-64 rounded-lg object-contain"
                  />
                )}

              {selectedDocument.previewUrl &&
                selectedDocument.file?.type === "application/pdf" && (
                  <iframe
                    title={`Aperçu de ${selectedDocument.name}`}
                    src={selectedDocument.previewUrl}
                    className="mt-5 h-[55vh] w-full rounded-lg border border-slate-200 bg-white"
                  />
                )}

              {selectedDocument.previewUrl &&
                !selectedDocument.file?.type.startsWith("image/") &&
                selectedDocument.file?.type !== "application/pdf" && (
                  <a
                    href={selectedDocument.previewUrl}
                    download={selectedDocument.name}
                    className="mx-auto mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-white"
                  >
                    <Download size={15} />
                    Télécharger le fichier pour l'ouvrir
                  </a>
                )}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedDocument(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}