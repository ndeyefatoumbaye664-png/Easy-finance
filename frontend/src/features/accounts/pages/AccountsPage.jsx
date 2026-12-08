import { Plus, Wallet } from "lucide-react";
import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { EmptyState } from "../../../components/ui/EmptyState";
export function AccountsPage() { return <><PageHeader title="Comptes" description="Centralisez les comptes bancaires, Wave, Orange Money et caisses." action={<button className="button button-primary"><Plus size={17}/> Ajouter un compte</button>}/><SectionCard title="Tous les comptes" description="Comptes actifs de votre périmètre"><EmptyState title="Aucun compte enregistré" description="Ajoutez votre premier compte pour commencer à suivre votre trésorerie."/></SectionCard></>; }
