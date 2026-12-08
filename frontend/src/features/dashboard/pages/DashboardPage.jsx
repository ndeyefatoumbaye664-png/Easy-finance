import { ArrowDownLeft, ArrowUpRight, Banknote, Wallet, Plus, Download } from "lucide-react";
import { PageHeader } from "../../../components/ui/PageHeader";
import { StatCard } from "../../../components/ui/StatCard";
import { SectionCard } from "../../../components/ui/SectionCard";
import { StatusBadge } from "../../../components/ui/StatusBadge";

const transactions = [
  { name: "Paiement client — Projet digital", category: "Prestation", date: "08/12/2026", amount: "+ 850 000 F", type: "in", status: "Validée" },
  { name: "Facture fournisseur", category: "Fournisseur", date: "07/12/2026", amount: "- 125 000 F", type: "out", status: "En attente" },
  { name: "Abonnement logiciel", category: "Abonnement", date: "06/12/2026", amount: "- 45 000 F", type: "out", status: "Validée" },
];

export function DashboardPage() {
  return (
    <>
      <PageHeader title="Vue d'ensemble" description="Suivez la situation financière de votre organisation en temps réel."
        action={<><button className="button button-secondary"><Download size={16} /> Exporter</button><button className="button button-primary"><Plus size={17} /> Nouvelle opération</button></>} />
      <div className="filter-row"><span className="filter-label">Périmètre :</span><button className="filter-select">Toutes les entités <span>⌄</span></button><span className="updated-label">Dernière mise à jour : aujourd'hui</span></div>
      <div className="stats-grid">
        <StatCard label="Trésorerie totale" value="24 850 000 F" note="Solde des comptes monétaires" icon={Wallet} tone="teal" />
        <StatCard label="Encaissements" value="8 450 000 F" note="Sur la période sélectionnée" icon={ArrowDownLeft} tone="blue" />
        <StatCard label="Décaissements" value="3 280 000 F" note="Sur la période sélectionnée" icon={ArrowUpRight} tone="amber" />
        <StatCard label="Flux net" value="+ 5 170 000 F" note="Entrées moins sorties" icon={Banknote} tone="violet" />
      </div>
      <div className="dashboard-grid">
        <SectionCard title="Évolution de la trésorerie" description="Suivi des entrées et sorties — données de démonstration">
          <div className="chart-placeholder"><div className="chart-y"><span>10M</span><span>7,5M</span><span>5M</span><span>2,5M</span><span>0</span></div><div className="chart-area"><div className="chart-bars">{[42,58,48,72,62,85,68,92,76,88,66,96].map((h,i)=><div className="bar-group" key={i}><i style={{height:`${h}%`}}/><b style={{height:`${Math.max(15,h-25)}%`}}/></div>)}</div><div className="chart-x"><span>Jan</span><span>Fév</span><span>Mar</span><span>Avr</span><span>Mai</span><span>Juin</span></div></div></div>
          <div className="chart-legend"><span><i className="legend-dot teal-dot"/>Encaissements</span><span><i className="legend-dot pale-dot"/>Décaissements</span></div>
        </SectionCard>
        <SectionCard title="Répartition des comptes" description="Par type de compte">
          <div className="account-summary"><div className="donut"><div><strong>24,8M</strong><span>FCFA</span></div></div><div className="account-legend"><p><i className="legend-dot teal-dot"/>Banque <b>68%</b></p><p><i className="legend-dot blue-dot"/>Mobile Money <b>22%</b></p><p><i className="legend-dot amber-dot"/>Caisse <b>10%</b></p></div></div>
        </SectionCard>
      </div>
      <SectionCard title="Transactions récentes" description="Les dernières opérations enregistrées dans votre périmètre."
        action={<a className="text-link" href="/transactions">Voir tout</a>}>
        <div className="table-wrap"><table className="data-table"><thead><tr><th>OPÉRATION</th><th>CATÉGORIE</th><th>DATE</th><th>MONTANT</th><th>STATUT</th></tr></thead><tbody>{transactions.map((tx)=><tr key={tx.name}><td><div className="transaction-name"><span className={`transaction-icon ${tx.type}`}>{tx.type==="in"?<ArrowDownLeft size={16}/>:<ArrowUpRight size={16}/>}</span><strong>{tx.name}</strong></div></td><td>{tx.category}</td><td>{tx.date}</td><td className={tx.type==="in"?"amount-in":"amount-out"}>{tx.amount}</td><td><StatusBadge status={tx.status}/></td></tr>)}</tbody></table></div>
      </SectionCard>
      <p className="demo-disclaimer">Données fictives de démonstration — à remplacer par les données provenant de l'API.</p>
    </>
  );
}
