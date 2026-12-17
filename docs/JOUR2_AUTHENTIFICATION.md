# Jour 2 — Authentification entre le frontend et le backend

Ce document explique uniquement les quatre exercices du Jour 2 :

1. créer un utilisateur ;
2. se connecter avec JWT ;
3. se déconnecter ;
4. demander puis effectuer une réinitialisation du mot de passe.

## 1. Démarrer les deux applications

### Backend

Dans un terminal :

```powershell
cd Easy-finance\backend
npm run dev
```

Le backend écoute sur `http://localhost:5000` par défaut. Il doit pouvoir se connecter à MongoDB.

### Frontend

Dans un autre terminal :

```powershell
cd Easy-finance\frontend
npm run dev
```

Vite démarre sur `http://localhost:5173`.

## 2. Configurer les adresses et les secrets

Copiez `backend/.env.example` vers `backend/.env`, puis remplacez les valeurs de démonstration. Ne partagez pas le contenu de `.env`.

Les variables importantes pour l'authentification sont :

| Variable | Rôle |
|---|---|
| `MONGODB_URI` | Connexion à MongoDB. |
| `CLIENT_URL` | Origine du frontend autorisée par CORS, par exemple `http://localhost:5173`. |
| `FRONTEND_URL` | Adresse utilisée dans le lien de réinitialisation envoyé par e-mail. |
| `JWT_ACCESS_SECRET` | Secret qui signe les jetons d'accès. Choisir une valeur longue et aléatoire. |
| `JWT_REFRESH_SECRET` | Secret distinct pour les jetons de renouvellement. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Identifiants du premier administrateur créé par le script. |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASSWORD`, `MAIL_FROM` | Configuration SMTP nécessaire à l'envoi du lien de réinitialisation. |

Le frontend lit les variables Vite depuis la racine `frontend`. Le fichier `frontend/.env.example` indique l'adresse locale de l'API :

```text
VITE_API_URL=http://localhost:5000/api/v1
```

Après avoir copié ce fichier vers `frontend/.env` ou défini cette variable, redémarrez Vite.

## 3. Créer le premier administrateur

La route de création des utilisateurs est protégée : un administrateur doit être connecté pour créer les comptes suivants.

Pour créer le tout premier administrateur, configurez `ADMIN_EMAIL` et `ADMIN_PASSWORD` (12 caractères minimum) dans `backend/.env`, puis exécutez une fois :

```powershell
cd Easy-finance\backend
npm run create-admin
```

Ensuite, ouvrez le frontend et connectez-vous avec ces identifiants.

## 4. Comment le lien frontend/backend fonctionne

Le client Axios du frontend utilise `VITE_API_URL` comme adresse de base. Par exemple :

```text
VITE_API_URL = http://localhost:5000/api/v1
```

Le frontend ajoute ensuite le chemin de l'endpoint. Pour se connecter, il envoie donc une requête à :

```text
POST http://localhost:5000/api/v1/auth/login
```

`withCredentials` permet au navigateur d'envoyer et de recevoir le cookie HTTP-only du jeton de renouvellement. Côté backend, CORS doit autoriser exactement l'origine du frontend dans `CLIENT_URL`.

## 5. Exercice 1 — Création d'un utilisateur

Un utilisateur ne peut pas s'inscrire librement depuis l'écran de connexion. C'est volontaire : le backend réserve la création au rôle `admin`.

Après connexion en tant qu'administrateur :

1. Ouvrez **Administration > Utilisateurs**.
2. Remplissez prénom, nom, adresse e-mail, mot de passe temporaire et rôle.
3. Cliquez sur **Créer l'utilisateur**.

Le frontend envoie :

```text
POST /api/v1/auth/register
```

avec un corps JSON comme :

```json
{
  "firstName": "Aminata",
  "lastName": "Ndiaye",
  "email": "aminata@example.com",
  "password": "un-mot-de-passe",
  "role": "accountant"
}
```

Le mot de passe doit avoir au moins 8 caractères. Les rôles créables par cette route sont `manager`, `accountant` et `user`. Un admin ne peut pas créer un autre admin avec cette route.

## 6. Exercice 2 — Connexion JWT

Sur `/login`, entrez l'adresse e-mail et le mot de passe d'un utilisateur actif.

Le frontend envoie :

```text
POST /api/v1/auth/login
```

Si les identifiants sont valides, le backend renvoie l'utilisateur et un `accessToken`. Le frontend garde ce jeton en mémoire et l'ajoute aux prochaines requêtes protégées :

```text
Authorization: Bearer <accessToken>
```

Le jeton d'accès expire après une durée définie par `JWT_ACCESS_EXPIRES` (15 minutes par défaut). Le jeton de renouvellement est dans un cookie HTTP-only : le JavaScript du navigateur ne peut pas le lire directement.

Au chargement de l'application, le frontend appelle `/api/v1/auth/refresh` avec le cookie. Si le renouvellement réussit, il appelle `/api/v1/auth/me` pour récupérer le profil connecté. Les pages de l'application sont protégées : sans session valide, l'utilisateur revient à `/login`.

## 7. Exercice 3 — Déconnexion

Dans le menu du profil, cliquez sur **Déconnexion**.

Le frontend appelle :

```text
POST /api/v1/auth/logout
```

avec le jeton Bearer. Le backend invalide le jeton de renouvellement enregistré et efface le cookie. Le frontend efface aussi le jeton d'accès en mémoire et renvoie vers `/login`.

## 8. Exercice 4 — Mot de passe oublié et réinitialisation

### Demander un lien

Sur l'écran de connexion, cliquez sur **Mot de passe oublié ?**, saisissez l'adresse e-mail et envoyez le formulaire.

Le frontend appelle :

```text
POST /api/v1/auth/forgot-password
```

avec :

```json
{
  "email": "aminata@example.com"
}
```

Si l'adresse correspond à un compte actif et que SMTP est configuré, le backend envoie un lien. Le lien mène à :

```text
http://localhost:5173/reset-password/<token>
```

Le message de succès ne confirme pas si l'adresse existe : cela évite de révéler les comptes enregistrés.

### Choisir un nouveau mot de passe

La page ouverte depuis le lien demande le nouveau mot de passe deux fois. Il faut au moins 8 caractères et les deux saisies doivent correspondre.

Le frontend appelle :

```text
POST /api/v1/auth/reset-password/<token>
```

avec :

```json
{
  "password": "nouveau-mot-de-passe"
}
```

Le lien expire après 15 minutes et ne peut être utilisé qu'une fois. Après succès, retournez à l'écran de connexion et connectez-vous avec le nouveau mot de passe.

## 9. Tester le parcours complet

1. Démarrez MongoDB, le backend et le frontend.
2. Connectez-vous avec le premier compte admin.
3. Créez un utilisateur depuis **Administration > Utilisateurs**.
4. Déconnectez-vous, puis connectez-vous avec le nouvel utilisateur.
5. Rechargez la page : la session doit être restaurée avec le cookie de renouvellement.
6. Déconnectez-vous et demandez un lien de réinitialisation pour un compte de test.
7. Ouvrez le lien reçu, changez le mot de passe et reconnectez-vous.

Pour les étapes 6 et 7, un serveur SMTP de test ou un compte e-mail de développement doit être configuré. N'utilisez pas un compte de production pour ces essais.

## Dépannage

- **`401 Authentification requise` lors de la création d'un utilisateur** : vérifiez que vous êtes connecté et que le frontend envoie `Authorization: Bearer ...`.
- **`403` lors de la création** : seul un utilisateur avec le rôle `admin` peut utiliser cette fonction.
- **Connexion refusée** : vérifiez l'adresse, le mot de passe, que le compte existe et qu'il est actif.
- **`secretOrPrivateKey must have a value` pendant la connexion** : ajoutez `JWT_ACCESS_SECRET` et `JWT_REFRESH_SECRET` à `backend/.env`, avec deux valeurs longues, aléatoires et différentes. Redémarrez ensuite le backend.
- **Erreur CORS** : vérifiez `CLIENT_URL` côté backend et l'adresse utilisée par Vite; elles doivent correspondre.
- **E-mail de réinitialisation non reçu** : vérifiez les variables `MAIL_*`, les indésirables et les journaux du backend.
- **Le frontend appelle le mauvais port** : vérifiez `frontend/.env` et redémarrez Vite après modification.

## Fichiers principaux concernés

- Client HTTP et envoi du jeton : `frontend/src/services/api/client.js`
- Fonctions d'authentification : `frontend/src/services/api/auth.api.js`
- Session utilisateur : `frontend/src/context/AuthContext.jsx`
- Connexion et demande de réinitialisation : `frontend/src/features/auth/pages/LoginPage.jsx`
- Formulaire de création : `frontend/src/features/administration/pages/UsersPage.jsx`
- Nouvelle saisie du mot de passe : `frontend/src/features/auth/pages/ResetPasswordPage.jsx`
- Routes et protection des pages : `frontend/src/app/router.jsx`
- Routes backend : `backend/src/modules/auth/auth.routes.js`
