import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Landmark, LockKeyhole } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { authApi } from "../../../services/api/auth.api";

export function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (password !== confirmation) {
      setMessage("Les deux mots de passe ne correspondent pas.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await authApi.resetPassword(token, { password });
      setIsSuccess(true);
      setMessage(response.data?.message ?? "Votre mot de passe a été modifié.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ??
          error.message ??
          "La réinitialisation du mot de passe a échoué."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4 py-8">
      <section className="w-full max-w-[448px] rounded-2xl border border-slate-200 bg-white px-7 py-8 shadow-sm sm:px-8">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
            <Landmark size={21} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              Easy Finance
            </h1>
            <p className="text-xs text-slate-500">Réinitialisation sécurisée</p>
          </div>
        </div>

        <h2 className="text-base font-semibold text-slate-900">
          Choisir un nouveau mot de passe
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Utilisez au moins 8 caractères.
        </p>

        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block text-xs font-medium text-slate-800">
              Nouveau mot de passe
              <span className="mt-2 flex h-10 items-center rounded-lg border border-slate-200 px-3 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100">
                <LockKeyhole size={16} className="shrink-0 text-slate-400" />
                <input
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-full w-full bg-transparent pl-3 text-sm text-slate-800 outline-none"
                />
              </span>
            </label>

            <label className="block text-xs font-medium text-slate-800">
              Confirmer le mot de passe
              <span className="mt-2 flex h-10 items-center rounded-lg border border-slate-200 px-3 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100">
                <LockKeyhole size={16} className="shrink-0 text-slate-400" />
                <input
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                  className="h-full w-full bg-transparent pl-3 text-sm text-slate-800 outline-none"
                />
              </span>
            </label>

            {message && (
              <p role="alert" className="rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
                {message}
              </p>
            )}

            <Button type="submit" variant="primary" className="h-11 w-full" disabled={isSubmitting}>
              {isSubmitting ? "Enregistrement..." : "Enregistrer le mot de passe"}
            </Button>
          </form>
        ) : (
          <div className="mt-6 space-y-4">
            <p role="status" className="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700">
              {message}
            </p>
            <Button
              type="button"
              variant="primary"
              className="h-11 w-full"
              onClick={() => navigate("/login", { replace: true })}
            >
              Retour à la connexion
            </Button>
          </div>
        )}

        {!isSuccess && (
          <Link
            to="/login"
            className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-teal-700"
          >
            <ArrowLeft size={16} />
            Retour à la connexion
          </Link>
        )}
      </section>
    </main>
  );
}
