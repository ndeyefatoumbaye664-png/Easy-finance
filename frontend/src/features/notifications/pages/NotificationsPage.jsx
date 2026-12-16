
import { useState } from "react";
import {
  Bell,
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle2,
  Check,
  Clock,
} from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "Paie mensuelle à échéance dans 5 jours",
    description:
      "Salaires Volkeno, Bakeli et Fashion Art Design (4 540 000 FCFA au total) prévus le 30/11/2026.",
    date: "25/11/2026 à 08:00",
    type: "danger",
    read: false,
  },
  {
    id: 2,
    title: "Écart de rapprochement détecté (25 000 FCFA)",
    description:
      "Le compte Volkeno — Orange Money Marchand présente un écart de 25 000 FCFA à justifier.",
    date: "25/11/2026 à 07:45",
    type: "warning",
    read: false,
  },
  {
    id: 3,
    title: "Compte non rapproché depuis plus de 7 jours",
    description:
      "Bakeli — Orange Money et Volkeno — Banque projets CBAO n'ont pas été vérifiés depuis plus de 10 jours.",
    date: "24/11/2026 à 18:10",
    type: "warning",
    read: false,
  },
  {
    id: 4,
    title: "Créances clients arrivées à échéance",
    description:
      "Plusieurs factures clients sont en retard de règlement. Consultez la balance âgée pour lancer les relances.",
    date: "24/11/2026 à 11:30",
    type: "danger",
    read: false,
  },
  {
    id: 5,
    title: "Transactions sans pièce justificative",
    description:
      "Des opérations récentes sont enregistrées sans justificatif PDF ou photo associé.",
    date: "23/11/2026 à 16:00",
    type: "info",
    read: true,
  },
  {
    id: 6,
    title: "Opérations en attente de validation",
    description:
      "Des transactions saisies par les assistants attendent la validation du RAF ou du DG.",
    date: "23/11/2026 à 09:20",
    type: "warning",
    read: false,
  },
];

const styles = {
  danger: {
    icon: AlertTriangle,
    color: "text-red-600",
  },
  warning: {
    icon: Bell,
    color: "text-amber-600",
  },
  info: {
    icon: Info,
    color: "text-blue-600",
  },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [threshold, setThreshold] = useState("5000000");
  const [delay, setDelay] = useState("7");
  const [alertEnabled, setAlertEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  const markAllAsRead = () => {
    setNotifications((items) =>
      items.map((item) => ({ ...item, read: true }))
    );
  };

  const markAsRead = (id) => {
    setNotifications((items) =>
      items.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  return (
    <div className="min-h-full space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Centre de notifications
          </h1>
          <p className="text-sm text-slate-500">
            Alertes financières prioritaires et configuration des seuils de vigilance
          </p>
        </div>

        <button
          onClick={markAllAsRead}
          className={
            "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 " +
            "py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          }
        >
          <Check size={16} />
          Tout marquer comme lu
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1.8fr_0.9fr]">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {notifications.map((notification) => {
            const config = styles[notification.type];
            const Icon = config.icon;

            return (
              <article
                key={notification.id}
                className={`flex gap-3 border-b border-slate-200 p-4 last:border-b-0 ${
                  !notification.read ? "bg-teal-50/40" : "bg-white"
                }`}
              >
                <Icon
                  size={20}
                  className={`mt-0.5 shrink-0 ${config.color}`}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-semibold text-slate-900">
                      {notification.title}
                    </h2>
                    {!notification.read && (
                      <span className="text-[11px] font-medium text-teal-700">
                        Non lu
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {notification.description}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {notification.date}
                  </p>
                </div>

                <div className="flex shrink-0 items-start gap-2">
                  {!notification.read && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      title="Marquer comme lu"
                      className="rounded-full p-1 text-slate-500 hover:bg-slate-100"
                    >
                      <CheckCircle2 size={17} />
                    </button>
                  )}

                  <button
                    onClick={() => markAsRead(notification.id)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Ouvrir
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-5 font-semibold text-slate-900">
            Seuils & préférences d’alerte
          </h2>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm text-slate-700">
                Plancher alerte déficit trésorerie (FCFA)
              </label>
              <input
                type="number"
                value={threshold}
                onChange={(e) => {
                  setThreshold(e.target.value);
                  setSaved(false);
                }}
                className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-700">
                Délai max compte non rapproché (jours)
              </label>
              <input
                type="number"
                value={delay}
                onChange={(e) => {
                  setDelay(e.target.value);
                  setSaved(false);
                }}
                className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <label className="flex items-start gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={alertEnabled}
                onChange={(e) => {
                  setAlertEnabled(e.target.checked);
                  setSaved(false);
                }}
                className="mt-1 accent-teal-600"
              />
              Alerter lorsqu’un compte passe sous son seuil minimal
            </label>

            <button
              onClick={() => setSaved(true)}
              className="w-full rounded-lg bg-teal-600 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Enregistrer les seuils
            </button>

            {saved && (
              <p className="text-sm text-green-600">
                Préférences enregistrées.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
