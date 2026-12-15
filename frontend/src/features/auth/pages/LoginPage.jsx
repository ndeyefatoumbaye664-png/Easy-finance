
import { useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowLeft,
  Lock,
} from "lucide-react";
import { Link } from "react-router-dom";

export function LoginPage() {
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("akd@volkeno.sn");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Veuillez renseigner votre adresse e-mail et votre mot de passe.");
      return;
    }

    // À connecter à ton système d'authentification.
    setMessage("La connexion doit être reliée à votre service d'authentification.");
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim()) {
      setMessage("Veuillez saisir votre adresse e-mail professionnelle.");
      return;
    }

    // À connecter à ton API d'envoi du lien de réinitialisation.
    setMessage("La demande doit être reliée à votre service de réinitialisation.");
  };

  return (
    <main className="min-h-screen bg-[#f8fafc] flex items-start justify-center px-4 py-8 sm:py-14">
      <div className="w-full max-w-[448px]">

        <section className="rounded-2xl border border-slate-200 bg-white px-7 py-8 shadow-sm sm:px-8">

          {/* Logo */}
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-sm font-bold text-white">
              EF
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                Easy Finance
              </h1>
              <p className="text-xs text-slate-500">
                Un produit Easy Suite · Volkeno Group
              </p>
            </div>
          </div>

          {!isForgotPassword ? (
            <>
              {/* CONNEXION */}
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

                {/* Email */}
                <div>
                  <label className="mb-2 block text-xs font-medium text-slate-800">
                    Adresse email professionnelle <span className="text-red-500">*</span>
                  </label>

                  <div className="flex h-10 items-center rounded-lg border border-slate-200 px-3 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100">
                    <Mail size={16} className="text-slate-400" />

                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@entreprise.com"
                      className="h-full w-full bg-transparent pl-3 text-sm text-slate-800 outline-none"
                    />
                  </div>
                </div>

                {/* Mot de passe */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-800">
                      Mot de passe
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotPassword(true);
                        setMessage("");
                      }}
                      className="text-xs font-medium text-teal-600 hover:text-teal-700"
                    >
                      Mot de passe oublié ?
                    </button>
                  </div>

                  <div className="flex h-10 items-center rounded-lg border border-slate-200 px-3 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100">
                    <LockKeyhole size={16} className="text-slate-400" />

                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Votre mot de passe"
                      className="h-full w-full bg-transparent pl-3 text-sm text-slate-800 outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-slate-600"
                      aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                {message && (
                  <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-600 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  <Lock size={16} />
                  Continuer
                </button>
              </form>

              {/* Comptes de démonstration */}
              <div className="my-5 border-t border-slate-200" />

              <p className="mb-3 text-xs text-slate-500">
                Comptes de démonstration disponibles :
              </p>

              <div className="space-y-2">
                {[
                  ["Abdoulaye Khouma Diop", "Directeur général"],
                  ["Aminata Ndiaye", "Super administrateur"],
                  ["Samba Thiam", "Responsable"],
                  ["Ndeye Fatou Seck", "Assistant"],
                ].map(([name, role]) => (
                  <button
                    type="button"
                    key={name}
                    onClick={() => setEmail("akd@volkeno.sn")}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left transition hover:border-teal-300 hover:bg-teal-50"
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
              {/* MOT DE PASSE OUBLIÉ */}
              <div className="mb-6">
                <h2 className="text-base font-semibold text-slate-900">
                  Réinitialisation du mot de passe
                </h2>

                <p className="mt-4 text-xs leading-relaxed text-slate-500">
                  Saisissez votre adresse email professionnelle pour recevoir
                  les instructions de réinitialisation.
                </p>
              </div>

              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-medium text-slate-800">
                    Adresse email professionnelle
                  </label>

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@entreprise.com"
                    className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                {message && (
                  <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  className="h-10 w-full rounded-lg bg-teal-600 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  Envoyer le lien sécurisé
                </button>
              </form>

              <button
                type="button"
                onClick={() => {
                  setIsForgotPassword(false);
                  setMessage("");
                }}
                className="mt-6 flex w-full items-center justify-center gap-2 py-2 text-sm font-medium text-slate-500 hover:text-teal-700"
              >
                <ArrowLeft size={16} />
                Retour à la connexion
              </button>
            </>
          )}
        </section>

        <p className="mx-auto mt-4 max-w-[390px] text-center text-[11px] leading-relaxed text-slate-500">
          Easy Finance V1 — Prototype fonctionnel avec données fictives.
          Aucun identifiant bancaire ou code PIN Mobile Money n’est jamais demandé.
        </p>
      </div>
    </main>
  );
}
