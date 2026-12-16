import { Clock } from "lucide-react";
import { stats } from "../data/dashboardData";

export function CashSummary() {
  return (
    <>
      <section
        className="grid gap-5 rounded-xl border border-slate-200 bg-white p-6
          shadow-sm lg:grid-cols-2"
      >
        <div className="border-b border-slate-100 pb-5 lg:border-b-0 lg:border-r lg:pb-0">
          <p className="mb-3 text-sm text-slate-500">
            Trésorerie totale enregistrée
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-800 md:text-4xl">
            18 450 000 FCFA
          </h2>

          <p className="mt-3 flex items-center gap-2 text-xs text-amber-600">
            <Clock size={14} />
            Partiellement rapprochés (9/15 comptes)
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:pl-5">
          <div>
            <p className="text-xs text-slate-500">
              Trésorerie non affectée (disponible)
            </p>

            <p className="mt-2 text-xl font-bold text-emerald-600">
              15 450 000 FCFA
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Utilisable immédiatement
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Fonds réservés ou affectés
            </p>

            <p className="mt-2 text-xl font-bold text-slate-800">
              3 000 000 FCFA
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Provisions salaires et impôts
            </p>
          </div>
        </div>
      </section>

      <div
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3
          2xl:grid-cols-4"
      >
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-200 bg-white p-4
              shadow-sm transition hover:shadow-md"
          >
            <p className="text-xs text-slate-500">
              {stat.title}
            </p>

            <h3
              className={`mt-3 break-words text-xl font-bold
                ${stat.color}`}
            >
              {stat.value}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              {stat.note}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
