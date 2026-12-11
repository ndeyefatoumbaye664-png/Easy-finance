import { Landmark, LockKeyhole, Mail } from "lucide-react";
import { Button } from "../../../components/ui/Button";

export function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <span><Landmark size={25} /></span>
          <strong>easy finance</strong>
        </div>
        <h1>Bienvenue</h1>
        <p>Connectez-vous à votre espace financier.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label>
            Adresse e-mail
            <div className="input-wrap">
              <Mail size={17} />
              <input type="email" placeholder="nom@entreprise.com" />
            </div>
          </label>
          <label>
            Mot de passe
            <div className="input-wrap">
              <LockKeyhole size={17} />
              <input type="password" placeholder="Votre mot de passe" />
            </div>
          </label>
          <Button type="submit" variant="primary" className="w-full">Se connecter</Button>
        </form>
        <small>Accès réservé aux utilisateurs autorisés.</small>
      </section>
    </main>
  );
}
