import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Landmark,
  Lock,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/Button";
import { useAuth } from "../../../context/AuthContext";
import { authApi } from "../../../services/api/auth.api";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, sessionError } = useAuth();
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(
    location.state?.logoutError ?? ""
  );
  const [messageType, setMessageType] = useState("error");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (sessionError) {
      setMessage(sessionError);
    }
  }, [sessionError]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage("");
    setMessageType("error");
    setIsSubmitting(true);

    try {
      await login({ email: email.trim().toLowerCase(), password });
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setMessage(
        error.response?.data?.message ??
          error.message ??
          "La connexion a échoué."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async (event) => {
    event.preventDefault();
    setMessage("");
    setMessageType("error");
    setIsSubmitting(true);

    try {
      const response = await authApi.forgotPassword({
        email: email.trim().toLowerCase(),
      });
      setMessageType("success");
      setMessage(
        response.data?.message ??
          "Si cette adresse est associée à un compte, un e-mail sera envoyé."
      );
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.message ??
          error.message ??
          "La demande de réinitialisation a échoué."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main
      className="flex min-h-screen items-start justify-center
        bg-[#f8fafc] px-4 py-8 sm:py-14"
    >
      <div className="w-full max-w-[448px]">
        <section
          className="rounded-2xl border border-slate-200 bg-white
            px-7 py-8 shadow-sm sm:px-8"
        >
          <div className="mb-7 flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center
                rounded-xl bg-teal-600 text-white"
            >
              <Landmark size={21} />
            </div>

            <div>
              <h1
                className="text-lg font-bold tracking-tight text-slate-900"
              >
                Easy Finance
              </h1>
              <p className="text-xs text-slate-500">
                Un produit Easy Suite · Volkeno Group
              </p>
            </div>
          </div>

          {!isForgotPassword ? (
            <>
              <div className="mb-6">
                <h2 className="text-base font-semibold text-slate-900">
                  Connexion sécurisée
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Accès réservé aux collaborateurs et associés invités par un
                  administrateur.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-2 block text-xs font-medium text-slate-800"
                  >
                    Adresse email professionnelle{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <div
                    className="flex h-10 items-center rounded-lg border
                      border-slate-200 px-3 focus-within:border-teal-500
                      focus-within:ring-2 focus-within:ring-teal-100"
                  >
                    <Mail size={16} className="text-slate-400" />
                    <input
                      id="login-email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="nom@entreprise.com"
                      className="h-full w-full bg-transparent pl-3 text-sm
                        text-slate-800 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="text-xs font-medium text-slate-800"
                    >
                      Mot de passe
                    </label>
                    <Button
                      type="button"
                      variant="text"
                      size="auto"
                      onClick={() => {
                        setIsForgotPassword(true);
                        setMessage("");
                        setMessageType("error");
                      }}
                      className="text-xs"
                    >
                      Mot de passe oublié ?
                    </Button>
                  </div>

                  <div
                    className="flex h-10 items-center rounded-lg border
                      border-slate-200 px-3 focus-within:border-teal-500
                      focus-within:ring-2 focus-within:ring-teal-100"
                  >
                    <LockKeyhole size={16} className="text-slate-400" />
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Votre mot de passe"
                      className="h-full w-full bg-transparent pl-3 text-sm
                        text-slate-800 outline-none"
                    />
                    <Button
                      type="button"
                      variant="icon"
                      size="icon"
                      aria-label={
                        showPassword
                          ? "Masquer le mot de passe"
                          : "Afficher le mot de passe"
                      }
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </Button>
                  </div>
                </div>

                {message && (
                  <p
                    role="alert"
                    className={`rounded-lg p-3 text-xs ${
                      messageType === "success"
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
                  className="h-11 w-full"
                  disabled={isSubmitting}
                >
                  <Lock size={16} />
                  {isSubmitting ? "Connexion..." : "Continuer"}
                </Button>
              </form>

              <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500">
                Les comptes sont créés par un administrateur.
              </p>
            </>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-base font-semibold text-slate-900">
                  Réinitialisation du mot de passe
                </h2>
                <p className="mt-4 text-xs leading-relaxed text-slate-500">
                  Saisissez votre adresse email professionnelle pour recevoir
                  les instructions de réinitialisation.
                </p>
              </div>

              <form
                onSubmit={handleForgotPassword}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="reset-email"
                    className="mb-2 block text-xs font-medium text-slate-800"
                  >
                    Adresse email professionnelle
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="nom@entreprise.com"
                    className="h-10 w-full rounded-lg border border-slate-200
                      px-3 text-sm outline-none focus:border-teal-500
                      focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                {message && (
                  <p
                    role="alert"
                    className={`rounded-lg p-3 text-xs ${
                      messageType === "success"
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
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Envoi..." : "Envoyer le lien sécurisé"}
                </Button>
              </form>

              <Button
                type="button"
                variant="text"
                size="auto"
                onClick={() => {
                  setIsForgotPassword(false);
                  setMessage("");
                  setMessageType("error");
                }}
                className="mt-6 flex w-full items-center justify-center gap-2
                  py-2 text-sm text-slate-500 hover:text-teal-700"
              >
                <ArrowLeft size={16} />
                Retour à la connexion
              </Button>
            </>
          )}
        </section>

        <p
          className="mx-auto mt-4 max-w-[390px] text-center text-[11px]
            leading-relaxed text-slate-500"
        >
          Easy Finance — Accès protégé par authentification.
          Aucun identifiant bancaire ou code PIN Mobile Money n’est jamais
          demandé.
        </p>
      </div>
    </main>
  );
}
