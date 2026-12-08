import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { EmptyState } from "../../../components/ui/EmptyState";
export function ForecastPage() { return <><PageHeader title="Prévisions de trésorerie" description="Anticipez les entrées et sorties sur les 30 prochains jours."/><SectionCard title="Prévision à 30 jours"><EmptyState title="Prévisions indisponibles" description="Les prévisions seront calculées à partir des créances, engagements et flux prévisionnels."/></SectionCard></>; }
