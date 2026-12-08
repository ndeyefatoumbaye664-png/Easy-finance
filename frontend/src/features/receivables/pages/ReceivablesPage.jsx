import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { EmptyState } from "../../../components/ui/EmptyState";
export function ReceivablesPage() { return <><PageHeader title="Créances clients" description="Suivez les montants à recevoir, les échéances et les règlements."/><SectionCard title="Créances"><EmptyState title="Aucune créance enregistrée"/></SectionCard></>; }
