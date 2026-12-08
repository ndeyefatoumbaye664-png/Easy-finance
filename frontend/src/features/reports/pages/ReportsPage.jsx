import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { EmptyState } from "../../../components/ui/EmptyState";
export function ReportsPage() { return <><PageHeader title="Rapports" description="Analysez et exportez les données financières de votre périmètre."/><SectionCard title="Centre de rapports"><EmptyState title="Aucun rapport généré"/></SectionCard></>; }
