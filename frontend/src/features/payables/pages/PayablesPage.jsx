import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { EmptyState } from "../../../components/ui/EmptyState";
export function PayablesPage() { return <><PageHeader title="Dettes et engagements" description="Suivez les dépenses engagées et les paiements à effectuer."/><SectionCard title="Engagements"><EmptyState title="Aucun engagement enregistré"/></SectionCard></>; }
