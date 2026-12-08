import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { EmptyState } from "../../../components/ui/EmptyState";
export function ReconciliationPage() { return <><PageHeader title="Rapprochements" description="Comparez les soldes calculés aux relevés et comptages réels."/><SectionCard title="Suivi des rapprochements"><EmptyState title="Aucun rapprochement"/></SectionCard></>; }
