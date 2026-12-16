import { useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Landmark,
  Lock,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { Button } from "../../../components/ui/Button";

const demoUsers = [
  ["Abdoulaye Khouma Diop", "Directeur général"],
  ["Aminata Ndiaye", "Super administrateur"],
  ["Samba Thiam", "Responsable"],
  ["Ndeye Fatou Seck", "Assistant"],
];

export function LoginPage() {
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("akd@volkeno.sn");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage(
        "Veuillez renseigner votre adresse e-mail et votre mot de passe."
      );
      return;
    }

    setMessage(
      "La connexion doit être reliée à votre service d'authentification."
    );
  };

  const handleForgotPassword = (event) => {
    event.preventDefault();
    setMessage("");

    if (!email.trim()) {
      setMessage("Veuillez saisir votre adresse e-mail professionnelle.");
      return;
    }

    setMessage(
      "La demande doit être reliée à votre service de réinitialisation."
    );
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
                    className="rounded-lg bg-amber-50 p-3 text-xs text-amber-700"
                  >
                    {message}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  className="h-11 w-full"
                >
                  <Lock size={16} />
                  Continuer
                </Button>
              </form>

              <div className="my-5 border-t border-slate-200" />
              <p className="mb-3 text-xs text-slate-500">
                Comptes de démonstration disponibles :
              </p>

              <div className="space-y-2">
                {demoUsers.map(([name, role]) => (
                  <button
                    type="button"
                    key={name}
                    onClick={() => setEmail("akd@volkeno.sn")}
                    className={
                      "flex w-full items-center justify-between rounded-lg " +
                      "border border-slate-200 px-3 py-2 text-left " +
                      "transition hover:border-teal-300 hover:bg-teal-50"
                    }
                  >
                    <span className="text-xs font-medium text-slate-800">
                      {name}
                    </span>
                    <span className="text-[11px] text-slate-500">{role}</span>
                  </button>
                ))}
              </div>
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
                    className="rounded-lg bg-amber-50 p-3 text-xs text-amber-700"
                  >
                    {message}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                >
                  Envoyer le lien sécurisé
                </Button>
              </form>

              <Button
                type="button"
                variant="text"
                size="auto"
                onClick={() => {
                  setIsForgotPassword(false);
                  setMessage("");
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
          Easy Finance V1 — Prototype fonctionnel avec données fictives.
          Aucun identifiant bancaire ou code PIN Mobile Money n’est jamais
          demandé.
        </p>
      </div>
    </main>
  );
}
