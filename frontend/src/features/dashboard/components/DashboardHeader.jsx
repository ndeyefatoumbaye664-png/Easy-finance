import { Download, Plus, RefreshCw } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { PageHeader } from "../../../components/ui/PageHeader";

export function DashboardHeader({ onNewOperation }) {
  return (
    <PageHeader
      compact
      eyebrow="Vue d'ensemble"
      title="Bonjour, Abdoulaye"
      description="Situation financière de Volk﻿eno Group · Actualisé le 25/11/2026 à 09:14"
      action={
        <div className="flex flex-wrap gap-2">
          <Button size="md">
            <RefreshCw size={15} />
            Actualiser
          </Button>
          <Button size="md">
            <Download size={15} />
            Exporter
          </Button>
          <Button variant="primary" size="md" onClick={onNewOperation}>
            <Plus size={16} />
            Nouvelle opération
          </Button>
        </div>
      }
    />
  );
}
