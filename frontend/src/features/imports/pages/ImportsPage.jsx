import { FileUp } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";

export function ImportsPage() {
  return (
    <>
      <PageHeader
        title="Imports de données"
        description="Importez des comptes, transactions et relevés depuis vos fichiers."
      />
      <SectionCard title="Importer un fichier">
        <div className="upload-zone">
          <FileUp size={30} />
          <strong>Déposez votre fichier ici</strong>
          <p>Formats acceptés : CSV et XLSX. Les données seront contrôlées avant import.</p>
          <Button>Choisir un fichier</Button>
        </div>
      </SectionCard>
    </>
  );
}
