import { Plus, Filter } from "lucide-react";
import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { EmptyState } from "../../../components/ui/EmptyState";
export function TransactionsPage() { return <><PageHeader title="Transactions" description="Consultez, recherchez et gérez les mouvements financiers." action={<button className="button button-primary"><Plus size={17}/> Nouvelle transaction</button>}/><SectionCard title="Journal des mouvements" action={<button className="button button-secondary"><Filter size={16}/> Filtres</button>}><EmptyState title="Aucune transaction" description="Les opérations saisies apparaîtront dans ce journal."/></SectionCard></>; }
