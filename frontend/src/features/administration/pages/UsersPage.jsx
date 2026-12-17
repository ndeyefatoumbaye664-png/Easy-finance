import { useState } from "react";
import { PageHeader } from "../../../components/ui/PageHeader";
import { SectionCard } from "../../../components/ui/SectionCard";
import { Button } from "../../../components/ui/Button";
import { useAuth } from "../../../context/AuthContext";
import { authApi } from "../../../services/api/auth.api";

export function UsersPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "user",
  });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsSuccess(false);
    setIsSubmitting(true);

    try {
      const response = await authApi.register({
        ...form,
        email: form.email.trim().toLowerCase(),
      });
      setIsSuccess(true);
      setMessage(response.data?.message ?? "Utilisateur créé avec succès.");
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        role: "user",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ??
          error.message ??
          "La création de l'utilisateur a échoué."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Utilisateurs et accès"
        description="Créez un accès pour un collaborateur."
      />
      <SectionCard title="Créer un utilisateur">
        {user?.role === "admin" ? (
          <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
            <p className="text-sm text-slate-500">
              Seul un administrateur peut créer des comptes. Un mot de passe
              d'au moins 8 caractères est requis.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                Prénom
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  autoComplete="given-name"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-teal-500"
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Nom
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                  autoComplete="family-name"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-teal-500"
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Adresse e-mail
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-teal-500"
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Rôle
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
                >
                  <option value="user">Utilisateur</option>
                  <option value="accountant">Comptable</option>
                  <option value="manager">Responsable</option>
                </select>
              </label>
            </div>

            <label className="block max-w-sm text-sm font-medium text-slate-700">
              Mot de passe temporaire
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={8}
                autoComplete="new-password"
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-teal-500"
              />
            </label>

            {message && (
              <p
                role={isSuccess ? "status" : "alert"}
                className={`rounded-lg p-3 text-sm ${
                  isSuccess
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {message}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Création..." : "Créer l'utilisateur"}
            </Button>
          </form>
        ) : (
          <p role="alert" className="text-sm text-amber-700">
            Seul un administrateur peut créer un utilisateur.
          </p>
        )}
      </SectionCard>
    </>
  );
}
