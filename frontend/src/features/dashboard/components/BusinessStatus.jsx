import { AlertTriangle, Building2, Clock, Landmark } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { DashboardSection } from "./DashboardSection";

export function BusinessStatus() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <DashboardSection
        title="Situation par entreprise"
        description="Synthèse calculée à partir des comptes et opérations validées"
        action={
          <Button variant="text" size="auto">
            Rapport complet
          </Button>
        }
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 py-4">
          <div className="flex items-center gap-3">
            <Building2 className="text-teal-600" size={20} />

            <div>
              <p className="text-sm font-semibold text-slate-700">
                Volkeno Group
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Entreprise principale
              </p>
            </div>
          </div>

          <strong className="text-sm text-slate-700">
            18 450 000 FCFA
          </strong>
        </div>

        <div className="flex items-center justify-between gap-3 py-4">
          <div className="flex items-center gap-3">
            <Landmark className="text-teal-600" size={20} />

            <div>
              <p className="text-sm font-semibold text-slate-700">
                Volkeno Services
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Filiale opérationnelle
              </p>
            </div>
          </div>

          <strong className="text-sm text-slate-700">
            8 250 000 FCFA
          </strong>
        </div>
      </DashboardSection>

      <DashboardSection
        title="Alertes financières"
        description="Éléments nécessitant votre attention"
        action={
          <Button variant="text" size="auto">
            Tout voir
          </Button>
        }
      >
        <div className="flex items-start gap-3 border-b border-slate-100 py-4">
          <AlertTriangle
            className="shrink-0 text-amber-500"
            size={19}
          />

          <div>
            <p className="text-sm font-semibold text-slate-700">
              Créances en retard
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Plusieurs factures nécessitent un suivi.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 py-4">
          <Clock
            className="shrink-0 text-amber-500"
            size={19}
          />

          <div>
            <p className="text-sm font-semibold text-slate-700">
              Rapprochements à terminer
            </p>

            <p className="mt-1 text-xs text-slate-400">
              6 comptes restent à vérifier.
            </p>
          </div>
        </div>
      </DashboardSection>
    </div>
  );
}
