import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { EmptyState } from "../../../components/ui/EmptyState";

export function UsersPage() {
  return (
    <>
      <PageHeader
        title="Utilisateurs et accès"
        description="Gérez les utilisateurs, rôles et périmètres autorisés."
      />
      <SectionCard title="Utilisateurs">
        <EmptyState title="Aucun utilisateur supplémentaire" />
      </SectionCard>
    </>
  );
}
