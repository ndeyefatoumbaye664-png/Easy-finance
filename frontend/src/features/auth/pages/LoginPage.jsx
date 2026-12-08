import { Landmark, LockKeyhole, Mail } from "lucide-react";
export function LoginPage() {
  return <main className="login-page"><section className="login-card"><div className="login-brand"><span><Landmark size={25}/></span><strong>easy finance</strong></div><h1>Bienvenue</h1><p>Connectez-vous à votre espace financier.</p><form onSubmit={(e)=>e.preventDefault()}><label>Adresse e-mail<div className="input-wrap"><Mail size={17}/><input type="email" placeholder="nom@entreprise.com"/></div></label><label>Mot de passe<div className="input-wrap"><LockKeyhole size={17}/><input type="password" placeholder="Votre mot de passe"/></div></label><button className="button button-primary full-width">Se connecter</button></form><small>Accès réservé aux utilisateurs autorisés.</small></section></main>;
}
