
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Download,
  Wallet,
  Clock,
  AlertCircle,
  CheckCircle2,
  X,
  Eye,
  Bell,
  CalendarDays,
  FileText,
  Building2,
  CreditCard,
  Send,
  History,
  ChevronDown,
} from "lucide-react";

const initialReceivables = [
  {
    id: 1,
    client: "Teranga Telecom SA",
    reference: "FAC-2026-211",
    description: "Prestation ingénierie & Licence Easy Suite #1",
    entreprise: "Volkeno",
    businessUnit: "Level Up",
    projet: "Portail Client Teranga Telecom",
    montant: 1050000,
    encaisse: 0,
    emission: "2026-11-18",
    echeance: "2026-12-25",
    certitude: "Certaine",
    status: "En attente",
    payments: [],
    promises: [],
    reminders: [
      {
        type: "Email",
        date: "18/11/2026",
        note: "Relance courtoise envoyée au service comptable.",
      },
    ],
  },
  {
    id: 2,
    client: "Banque Atlantique Dakar",
    reference: "FAC-2026-202",
    description: "Maintenance et assistance informatique",
    entreprise: "Volkeno",
    businessUnit: "RED Team",
    projet: "Audit Cybersécurité BOA",
    montant: 750000,
    encaisse: 340000,
    emission: "2026-10-15",
    echeance: "2026-11-20",
    certitude: "Probable",
    status: "Partiellement encaissée",
    payments: [],
    promises: [],
    reminders: [],
  },
  {
    id: 3,
    client: "Port Maritime du Sénégal",
    reference: "FAC-2026-198",
    description: "Développement logiciel",
    entreprise: "Volkeno",
    businessUnit: "Volkeno Studio",
    projet: "Application métier",
    montant: 2300000,
    encaisse: 0,
    emission: "2026-10-10",
    echeance: "2026-11-15",
    certitude: "Certaine",
    status: "En retard",
    payments: [],
    promises: [],
    reminders: [],
  },
  {
    id: 4,
    client: "Services Industriels",
    reference: "FAC-2026-187",
    description: "Formation professionnelle",
    entreprise: "Bakeli",
    businessUnit: "Bakeli School",
    projet: "Formation cadres",
    montant: 1200000,
    encaisse: 1200000,
    emission: "2026-10-05",
    echeance: "2026-11-10",
    certitude: "Certaine",
    status: "Soldée",
    payments: [],
    promises: [],
    reminders: [],
  },
  {
    id: 5,
    client: "Oumar Médina Services",
    reference: "FAC-2026-180",
    description: "Prestations de services",
    entreprise: "Bakeli",
    businessUnit: "Bakeli Work",
    projet: "Services numériques",
    montant: 850000,
    encaisse: 100000,
    emission: "2026-10-20",
    echeance: "2026-12-10",
    certitude: "Probable",
    status: "Partiellement encaissée",
    payments: [],
    promises: [],
    reminders: [],
  },
  {
    id: 6,
    client: "Fashion Art Design",
    reference: "FAC-2026-175",
    description: "Collection et création graphique",
    entreprise: "Fashion Art Design",
    businessUnit: "Atelier Couture Dakar",
    projet: "Collection Tabaski",
    montant: 950000,
    encaisse: 200000,
    emission: "2026-11-01",
    echeance: "2026-12-15",
    certitude: "Certaine",
    status: "Partiellement encaissée",
    payments: [],
    promises: [],
    reminders: [],
  },
];

const formatMoney = (value) =>
  `${Number(value || 0).toLocaleString("fr-FR")} FCFA`;

const formatDate = (value) => {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString("fr-FR");
};

const getRemaining = (item) =>
  Math.max(0, Number(item.montant) - Number(item.encaisse));

const getStatus = (item) => {
  const remaining = getRemaining(item);

  if (remaining === 0) return "Soldée";
  if (item.encaisse > 0) return "Partiellement encaissée";

  if (
    new Date(`${item.echeance}T23:59:59`).getTime() <
    new Date().setHours(0, 0, 0, 0)
  ) {
    return "En retard";
  }

  return "En attente";
};

function StatusBadge({ status }) {
  const styles = {
    Soldée: "bg-green-50 text-green-700",
    "En attente": "bg-blue-50 text-blue-700",
    "En retard": "bg-red-50 text-red-700",
    "Partiellement encaissée": "bg-amber-50 text-amber-700",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-slate-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100";

function StatCard({ label, value, icon: Icon, color = "slate", subtitle }) {
  const colors = {
    teal: "bg-teal-50 text-teal-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-600",
    slate: "bg-slate-100 text-slate-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">{label}</span>
        <span className={`rounded-lg p-2 ${colors[color]}`}>
          <Icon size={17} />
        </span>
      </div>
      <p className="mt-3 text-xl font-bold text-slate-900">
        {value}
      </p>
      {subtitle && (
        <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
      )}
    </div>
  );
}

export function ReceivablesPage() {
  const [receivables, setReceivables] = useState(initialReceivables);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedReceivable, setSelectedReceivable] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [companyFilter, setCompanyFilter] = useState("Toutes");

  const [newReceivable, setNewReceivable] = useState({
    client: "Teranga Telecom SA",
    entreprise: "Volkeno",
    businessUnit: "",
    projet: "",
    reference: "",
    montant: "",
    certitude: "Certaine",
    dateEmission: "2026-11-25",
    dateEcheance: "2026-12-25",
    description: "",
  });

  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentAccount, setPaymentAccount] = useState(
    "Volkeno — Banque principale"
  );
  const [promiseDate, setPromiseDate] = useState("2026-12-02");
  const [promiseAmount, setPromiseAmount] = useState("");
  const [reminderType, setReminderType] = useState("Email");
  const [reminderNote, setReminderNote] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [dueReason, setDueReason] = useState("");

  const totals = useMemo(() => {
    const total = receivables.reduce(
      (sum, item) => sum + Number(item.montant),
      0
    );

    const collected = receivables.reduce(
      (sum, item) => sum + Number(item.encaisse),
      0
    );

    const remaining = total - collected;

    const late = receivables
      .filter((item) => getStatus(item) === "En retard")
      .reduce((sum, item) => sum + getRemaining(item), 0);

    return { total, collected, remaining, late };
  }, [receivables]);

  const filteredReceivables = receivables.filter((item) => {
    const query = search.toLowerCase();

    const matchesSearch =
      item.client.toLowerCase().includes(query) ||
      item.reference.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "Tous" || getStatus(item) === statusFilter;

    const matchesCompany =
      companyFilter === "Toutes" || item.entreprise === companyFilter;

    return matchesSearch && matchesStatus && matchesCompany;
  });

  const updateReceivable = (id, updates) => {
    setReceivables((current) =>
      current.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );

    setSelectedReceivable((current) =>
      current?.id === id ? { ...current, ...updates } : current
    );
  };

  const handleCreate = (e) => {
    e.preventDefault();

    const amount = Number(newReceivable.montant);

    if (!newReceivable.client.trim() || !newReceivable.reference.trim()) {
      alert("Veuillez renseigner le client et la référence.");
      return;
    }

    if (!amount || amount <= 0) {
      alert("Veuillez saisir un montant valide.");
      return;
    }

    if (newReceivable.dateEcheance < newReceivable.dateEmission) {
      alert("La date d'échéance doit être postérieure à la date d'émission.");
      return;
    }

    const created = {
      id: Date.now(),
      client: newReceivable.client,
      reference: newReceivable.reference,
      description: newReceivable.description,
      entreprise: newReceivable.entreprise,
      businessUnit: newReceivable.businessUnit,
      projet: newReceivable.projet,
      montant: amount,
      encaisse: 0,
      emission: newReceivable.dateEmission,
      echeance: newReceivable.dateEcheance,
      certitude: newReceivable.certitude,
      status: "En attente",
      payments: [],
      promises: [],
      reminders: [],
    };

    setReceivables((current) => [created, ...current]);
    setShowCreateModal(false);

    setNewReceivable({
      client: "",
      entreprise: "Volkeno",
      businessUnit: "",
      projet: "",
      reference: "",
      montant: "",
      certitude: "Certaine",
      dateEmission: "2026-11-25",
      dateEcheance: "2026-12-25",
      description: "",
    });
  };

  const openDetails = (item) => {
    setSelectedReceivable(item);
    setPaymentAmount("");
    setPromiseAmount("");
    setReminderNote("");
    setNewDueDate(item.echeance);
    setDueReason("");
  };

  const handlePayment = (e) => {
    e.preventDefault();

    if (!selectedReceivable) return;

    const amount = Number(paymentAmount);
    const remaining = getRemaining(selectedReceivable);

    if (!amount || amount <= 0 || amount > remaining) {
      alert("Veuillez saisir un montant valide, inférieur ou égal au reste à encaisser.");
      return;
    }

    const payment = {
      id: Date.now(),
      amount,
      account: paymentAccount,
      date: new Date().toLocaleDateString("fr-FR"),
    };

    const updates = {
      encaisse: Number(selectedReceivable.encaisse) + amount,
      payments: [...(selectedReceivable.payments || []), payment],
    };

    updateReceivable(selectedReceivable.id, updates);
    setPaymentAmount("");
  };

  const handlePromise = (e) => {
    e.preventDefault();

    const amount = Number(promiseAmount);

    if (!amount || amount <= 0 || !promiseDate) {
      alert("Veuillez renseigner la date et le montant de la promesse.");
      return;
    }

    const updates = {
      promises: [
        ...(selectedReceivable.promises || []),
        {
          id: Date.now(),
          date: promiseDate,
          amount,
        },
      ],
    };

    updateReceivable(selectedReceivable.id, updates);
    setPromiseAmount("");
  };

  const handleReminder = (e) => {
    e.preventDefault();

    if (!reminderNote.trim()) {
      alert("Veuillez saisir une note de relance.");
      return;
    }

    const updates = {
      reminders: [
        ...(selectedReceivable.reminders || []),
        {
          type: reminderType,
          date: new Date().toLocaleDateString("fr-FR"),
          note: reminderNote,
        },
      ],
    };

    updateReceivable(selectedReceivable.id, updates);
    setReminderNote("");
  };

  const handleDueDate = (e) => {
    e.preventDefault();

    if (!newDueDate || !dueReason.trim()) {
      alert("La nouvelle échéance et le motif sont obligatoires.");
      return;
    }

    updateReceivable(selectedReceivable.id, {
      echeance: newDueDate,
      dueReason,
    });

    setDueReason("");
  };

  const closeDetails = () => setSelectedReceivable(null);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      {/* En-tête */}
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Créances clients
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Suivez les factures clients, les encaissements et les échéances.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => alert("Fonction d'export à connecter.")}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download size={16} />
            Exporter
          </button>

          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
          >
            <Plus size={17} />
            Nouvelle créance
          </button>
        </div>
      </div>

      {/* Indicateurs */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total des créances"
          value={formatMoney(totals.total)}
          icon={FileText}
          color="teal"
          subtitle={`${receivables.length} factures enregistrées`}
        />
        <StatCard
          label="Déjà encaissé"
          value={formatMoney(totals.collected)}
          icon={CheckCircle2}
          color="green"
          subtitle="Encaissements réellement reçus"
        />
        <StatCard
          label="Reste à encaisser"
          value={formatMoney(totals.remaining)}
          icon={Wallet}
          color="amber"
          subtitle="Solde des factures clients"
        />
        <StatCard
          label="Créances en retard"
          value={formatMoney(totals.late)}
          icon={AlertCircle}
          color="red"
          subtitle="Montant restant hors échéance"
        />
      </div>

      {/* Recherche et filtres */}
      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un client, une facture..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={companyFilter}
            onChange={(e) => setCompanyFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500"
          >
            <option value="Toutes">Toutes les entreprises</option>
            <option value="Volkeno">Volkeno</option>
            <option value="Bakeli">Bakeli</option>
            <option value="Fashion Art Design">Fashion Art Design</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500"
          >
            <option value="Tous">Tous statuts</option>
            <option value="En attente">En attente</option>
            <option value="Partiellement encaissée">Partiellement encaissée</option>
            <option value="En retard">En retard</option>
            <option value="Soldée">Soldée</option>
          </select>

          <button
            onClick={() => {
              setSearch("");
              setStatusFilter("Tous");
              setCompanyFilter("Toutes");
            }}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
          >
            <Filter size={15} />
            Réinitialiser
          </button>
        </div>
      </div>

      {/* Tableau des créances */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Balance âgée des créances clients
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Cliquez sur une ligne pour consulter les détails et gérer les règlements.
            </p>
          </div>
          <span className="text-xs text-slate-500">
            {filteredReceivables.length} résultat(s)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Client / Facture</th>
                <th className="px-4 py-3 font-medium">Entreprise / Projet</th>
                <th className="px-4 py-3 text-right font-medium">Montant total</th>
                <th className="px-4 py-3 text-right font-medium">Encaissé</th>
                <th className="px-4 py-3 text-right font-medium">Reste à encaisser</th>
                <th className="px-4 py-3 font-medium">Échéance</th>
                <th className="px-5 py-3 font-medium">Statut</th>
                <th className="px-5 py-3 text-right font-medium">Détails</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredReceivables.map((item) => {
                const status = getStatus(item);

                return (
                  <tr
                    key={item.id}
                    onClick={() => openDetails(item)}
                    className="cursor-pointer transition hover:bg-teal-50/40"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-800">
                        {item.client}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.reference}
                      </p>
                      <p className="mt-1 max-w-52 truncate text-xs text-slate-400">
                        {item.description}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-sm text-slate-700">
                        {item.entreprise}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.projet || "Aucun projet"}
                      </p>
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-medium text-slate-800">
                      {formatMoney(item.montant)}
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-semibold text-green-600">
                      {formatMoney(item.encaisse)}
                    </td>

                    <td className="px-4 py-4 text-right text-sm font-semibold text-slate-800">
                      {formatMoney(getRemaining(item))}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {formatDate(item.echeance)}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={status} />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openDetails(item);
                        }}
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
                        aria-label="Voir les détails"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredReceivables.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center">
                    <FileText
                      size={30}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="font-medium text-slate-700">
                      Aucune créance trouvée
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Modifiez vos filtres ou créez une nouvelle créance.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* MODALE : NOUVELLE CRÉANCE */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Enregistrer une nouvelle créance client
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  La création d’une créance n’augmente pas le solde des comptes financiers avant encaissement réel.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="overflow-y-auto px-5 py-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Client" required>
                  <input
                    required
                    value={newReceivable.client}
                    onChange={(e) =>
                      setNewReceivable({
                        ...newReceivable,
                        client: e.target.value,
                      })
                    }
                    className={inputClass}
                    placeholder="Nom du client"
                  />
                </Field>

                <Field label="Entreprise concernée" required>
                  <select
                    required
                    value={newReceivable.entreprise}
                    onChange={(e) =>
                      setNewReceivable({
                        ...newReceivable,
                        entreprise: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>Volkeno</option>
                    <option>Bakeli</option>
                    <option>Fashion Art Design</option>
                    <option>Autres activités</option>
                  </select>
                </Field>

                <Field label="Business unit">
                  <select
                    value={newReceivable.businessUnit}
                    onChange={(e) =>
                      setNewReceivable({
                        ...newReceivable,
                        businessUnit: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option value="">Aucune</option>
                    <option>Level Up</option>
                    <option>RED Team</option>
                    <option>Volkeno Studio</option>
                    <option>Easy Suite</option>
                    <option>Bakeli School</option>
                    <option>Bakeli Work</option>
                  </select>
                </Field>

                <Field label="Projet">
                  <select
                    value={newReceivable.projet}
                    onChange={(e) =>
                      setNewReceivable({
                        ...newReceivable,
                        projet: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option value="">Aucun</option>
                    <option>Portail Client Teranga Telecom</option>
                    <option>Développement plateforme client</option>
                    <option>Audit Cybersécurité BOA</option>
                    <option>Projet Bakeli</option>
                  </select>
                </Field>

                <Field label="Référence facture" required>
                  <input
                    required
                    value={newReceivable.reference}
                    onChange={(e) =>
                      setNewReceivable({
                        ...newReceivable,
                        reference: e.target.value,
                      })
                    }
                    className={inputClass}
                    placeholder="FAC-2026-305"
                  />
                </Field>

                <Field label="Montant total (FCFA)" required>
                  <input
                    required
                    type="number"
                    min="1"
                    value={newReceivable.montant}
                    onChange={(e) =>
                      setNewReceivable({
                        ...newReceivable,
                        montant: e.target.value,
                      })
                    }
                    className={inputClass}
                    placeholder="Ex : 1050000"
                  />
                </Field>

                <Field label="Certitude d’encaissement">
                  <select
                    value={newReceivable.certitude}
                    onChange={(e) =>
                      setNewReceivable({
                        ...newReceivable,
                        certitude: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>Certaine</option>
                    <option>Probable</option>
                    <option>Incertaine</option>
                  </select>
                </Field>

                <div className="hidden sm:block" />

                <Field label="Date d’émission" required>
                  <input
                    required
                    type="date"
                    value={newReceivable.dateEmission}
                    onChange={(e) =>
                      setNewReceivable({
                        ...newReceivable,
                        dateEmission: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </Field>

                <Field label="Date d’échéance" required>
                  <input
                    required
                    type="date"
                    min={newReceivable.dateEmission}
                    value={newReceivable.dateEcheance}
                    onChange={(e) =>
                      setNewReceivable({
                        ...newReceivable,
                        dateEcheance: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Description">
                    <input
                      value={newReceivable.description}
                      onChange={(e) =>
                        setNewReceivable({
                          ...newReceivable,
                          description: e.target.value,
                        })
                      }
                      className={inputClass}
                      placeholder="Ex : Lot 2 développement plateforme client"
                    />
                  </Field>
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
                >
                  Créer la créance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PANNEAU DÉTAILS DE LA CRÉANCE */}
      {selectedReceivable && (
        <div
          className="fixed inset-0 z-[110] flex justify-end bg-slate-950/40 backdrop-blur-[2px]"
          onClick={closeDetails}
        >
          <aside
            className="flex h-full w-full max-w-[590px] flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <h2 className="truncate text-lg font-bold text-slate-900">
                  {selectedReceivable.client} — {selectedReceivable.reference}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedReceivable.description}
                </p>
              </div>

              <button
                onClick={closeDetails}
                className="ml-3 rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {/* Montants */}
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div>
                  <p className="text-xs text-slate-500">Montant dû</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {formatMoney(selectedReceivable.montant)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Déjà encaissé</p>
                  <p className="mt-1 text-sm font-bold text-green-600">
                    {formatMoney(selectedReceivable.encaisse)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Reste à encaisser</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {formatMoney(getRemaining(selectedReceivable))}
                  </p>
                </div>
              </div>

              <StatusBadge status={getStatus(selectedReceivable)} />

              {/* Informations */}
              <section className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-4 font-semibold text-slate-900">
                  Informations de la créance
                </h3>

                <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-400">Entreprise</p>
                    <p className="mt-1 font-medium text-slate-800">
                      {selectedReceivable.entreprise}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Business unit</p>
                    <p className="mt-1 font-medium text-slate-800">
                      {selectedReceivable.businessUnit || "Aucune"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Projet</p>
                    <p className="mt-1 font-medium text-slate-800">
                      {selectedReceivable.projet || "Aucun"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Certitude</p>
                    <p className="mt-1 font-medium text-slate-800">
                      {selectedReceivable.certitude}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Date d’émission</p>
                    <p className="mt-1 font-medium text-slate-800">
                      {formatDate(selectedReceivable.emission)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Date d’échéance</p>
                    <p className="mt-1 font-medium text-slate-800">
                      {formatDate(selectedReceivable.echeance)}
                    </p>
                  </div>
                </div>
              </section>

              {/* Enregistrer un règlement */}
              {getRemaining(selectedReceivable) > 0 && (
                <section className="rounded-xl border border-slate-200 p-4">
                  <h3 className="mb-4 font-semibold text-slate-900">
                    Enregistrer un règlement
                  </h3>

                  <form onSubmit={handlePayment} className="space-y-3">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Field label="Montant encaissé (FCFA)">
                        <input
                          required
                          type="number"
                          min="1"
                          max={getRemaining(selectedReceivable)}
                          value={paymentAmount}
                          onChange={(e) => setPaymentAmount(e.target.value)}
                          className={inputClass}
                          placeholder="Montant"
                        />
                      </Field>

                      <Field label="Compte crédité">
                        <select
                          value={paymentAccount}
                          onChange={(e) => setPaymentAccount(e.target.value)}
                          className={inputClass}
                        >
                          <option>Volkeno — Banque principale</option>
                          <option>Volkeno — Wave Business</option>
                          <option>Volkeno — Orange Money</option>
                          <option>Bakeli — Caisse Dakar</option>
                        </select>
                      </Field>
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
                    >
                      <CheckCircle2 size={16} />
                      Valider le règlement
                    </button>
                  </form>
                </section>
              )}

              {/* Historique des paiements */}
              <section className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-900">
                  <History size={17} className="text-teal-600" />
                  Historique des règlements
                </h3>

                {selectedReceivable.payments?.length ? (
                  <div className="space-y-3">
                    {selectedReceivable.payments.map((payment) => (
                      <div
                        key={payment.id}
                        className="flex justify-between border-b border-slate-100 pb-3 text-sm last:border-0"
                      >
                        <div>
                          <p className="font-medium text-slate-800">
                            {payment.account}
                          </p>
                          <p className="text-xs text-slate-400">
                            {payment.date}
                          </p>
                        </div>
                        <strong className="text-green-600">
                          +{formatMoney(payment.amount)}
                        </strong>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-400">
                    Aucun règlement enregistré.
                  </p>
                )}
              </section>

              {/* Promesses de paiement */}
              <section className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-4 font-semibold text-slate-900">
                  Promesses de paiement
                </h3>

                <form
                  onSubmit={handlePromise}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]"
                >
                  <input
                    required
                    type="date"
                    value={promiseDate}
                    onChange={(e) => setPromiseDate(e.target.value)}
                    className={inputClass}
                  />
                  <input
                    required
                    type="number"
                    min="1"
                    value={promiseAmount}
                    onChange={(e) => setPromiseAmount(e.target.value)}
                    placeholder="Montant"
                    className={inputClass}
                  />
                  <button
                    type="submit"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50"
                  >
                    Ajouter
                  </button>
                </form>

                <div className="mt-3 space-y-2">
                  {selectedReceivable.promises?.map((promise) => (
                    <div
                      key={promise.id}
                      className="flex justify-between rounded-lg bg-slate-50 p-3 text-sm"
                    >
                      <span className="text-slate-600">
                        {formatDate(promise.date)}
                      </span>
                      <strong className="text-slate-800">
                        {formatMoney(promise.amount)}
                      </strong>
                    </div>
                  ))}
                </div>
              </section>

              {/* Historique des relances */}
              <section className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
                  <Bell size={17} className="text-teal-600" />
                  Historique des relances ({selectedReceivable.reminders?.length || 0})
                </h3>

                {selectedReceivable.reminders?.map((reminder, index) => (
                  <div
                    key={index}
                    className="mb-3 border-b border-slate-100 pb-3 text-sm last:border-0"
                  >
                    <p className="font-medium text-slate-800">
                      {reminder.type} · {reminder.date}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {reminder.note}
                    </p>
                  </div>
                ))}

                <form onSubmit={handleReminder} className="mt-3 space-y-2">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
                    <select
                      value={reminderType}
                      onChange={(e) => setReminderType(e.target.value)}
                      className={inputClass}
                    >
                      <option>Email</option>
                      <option>Téléphone</option>
                      <option>SMS</option>
                    </select>

                    <input
                      value={reminderNote}
                      onChange={(e) => setReminderNote(e.target.value)}
                      placeholder="Note de relance..."
                      className={inputClass}
                    />

                    <button
                      type="submit"
                      className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50"
                    >
                      <Send size={14} />
                      Relancer
                    </button>
                  </div>
                </form>
              </section>

              {/* Modifier échéance */}
              <section className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
                  <CalendarDays size={17} className="text-teal-600" />
                  Modifier l’échéance (avec traçabilité)
                </h3>

                <form onSubmit={handleDueDate} className="space-y-3">
                  <input
                    required
                    type="date"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className={inputClass}
                  />

                  <input
                    required
                    value={dueReason}
                    onChange={(e) => setDueReason(e.target.value)}
                    placeholder="Motif du report..."
                    className={inputClass}
                  />

                  <button
                    type="submit"
                    className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Enregistrer la nouvelle échéance
                  </button>
                </form>
              </section>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default ReceivablesPage;
