import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { EmptyState } from "../../../components/ui/EmptyState";

export function TransfersPage() {
  return (
    <>
      <PageHeader
        title="Transferts"
        description="Suivez les transferts entre les comptes et les entités."
      />
      <SectionCard title="Historique des transferts">
        <EmptyState title="Aucun transfert enregistré" />
      </SectionCard>
    </>
  );
}
