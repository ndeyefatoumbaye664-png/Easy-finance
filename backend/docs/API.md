# Tester l'API Easy Finance

Ce guide explique comment envoyer des requêtes à l'API avec Postman. Les exemples utilisent le serveur local et un compte administrateur.

## 1. Démarrer le serveur

Dans un terminal, ouvrez le dossier `Easy-finance\backend`, puis lancez :

```text
npm run dev
```

Le serveur utilise `http://localhost:5000` par défaut. MongoDB doit être configuré dans le fichier `.env`.

Pour créer le premier compte administrateur, configurez `ADMIN_EMAIL` et `ADMIN_PASSWORD` dans `.env` (12 caractères minimum), puis lancez une fois :

```text
npm run create-admin
```

## 2. Vérifier que le serveur répond

Dans Postman :

1. Créez une requête **GET**.
2. Saisissez `http://localhost:5000/`.
3. Cliquez sur **Send**.

Une réponse avec `"success": true` indique que le serveur répond.

## 3. Se connecter

Créez une requête **POST** vers :

```text
http://localhost:5000/api/v1/auth/login
```

Dans **Body > raw > JSON**, mettez les identifiants de l'administrateur :

```json
{
  "email": "votre-email",
  "password": "votre-mot-de-passe"
}
```

Une connexion réussie renvoie `data.accessToken`. Copiez cette valeur.

Pour les autres requêtes protégées :

1. Ouvrez l'onglet **Authorization**.
2. Choisissez **Bearer Token**.
3. Collez le jeton dans le champ du token.

Vous pouvez aussi ajouter l'en-tête suivant :

```text
Authorization: Bearer VOTRE_JETON
```

## Important : ordre des middlewares

La route de connexion `/api/v1/auth/login` est chargée après les lecteurs JSON et cookie : elle peut donc lire le corps JSON. Si elle renvoie `401`, vérifiez les identifiants et le statut du compte.

Les autres routeurs (comptes, transactions, organisations, etc.) sont chargés avant le lecteur JSON. Après vous être authentifié, leurs requêtes POST/PATCH peuvent donc échouer à lire leur corps JSON. Ce problème est distinct de `Authentification requise` : cette réponse signifie d'abord que le jeton Bearer manque ou n'est pas valide.

## 4. Créer les données de test

Utilisez une base de données de test : certaines requêtes ajoutent des données ou modifient des soldes.

### Créer une organisation

Cette route nécessite un jeton Bearer d'un administrateur. Dans Postman, configurez **Authorization > Bearer Token** avec le jeton obtenu à l'étape 3.

Requête : **POST** `http://localhost:5000/api/v1/organizations`

Dans **Body > raw > JSON** :

```json
{
  "name": "Organisation de test",
  "code": "ORG-TEST"
}
```

Copiez `_id` dans la réponse : il servira pour créer un compte. Le code `ORG-TEST` doit être unique.

### Créer un compte

Requête : **POST** `http://localhost:5000/api/v1/accounts`

Remplacez `ID_ORGANISATION` par l'identifiant reçu à l'étape précédente :

```json
{
  "organization": "ID_ORGANISATION",
  "name": "Caisse de test",
  "code": "CAISSE-TEST",
  "type": "cash",
  "openingBalance": 100000
}
```

Copiez `_id` de la réponse : il servira pour les transactions. Le solde est un nombre entier en FCFA.

## 5. Essayer les routes principales

Pour chaque route ci-dessous, utilisez **Authorization > Bearer Token** avec votre jeton. Pour les routes POST ou PATCH, choisissez **Body > raw > JSON**.

### Comptes

- **GET** `http://localhost:5000/api/v1/accounts` — lister les comptes.
- **GET** `http://localhost:5000/api/v1/accounts/ID_COMPTE` — consulter un compte.
- **GET** `http://localhost:5000/api/v1/accounts/summary` — voir les soldes.
- **PATCH** `http://localhost:5000/api/v1/accounts/ID_COMPTE/status` avec :

  ```json
  {
    "status": "active"
  }
  ```

### Transactions

Créez une transaction avec **POST** `http://localhost:5000/api/v1/transactions` :

```json
{
  "organization": "ID_ORGANISATION",
  "account": "ID_COMPTE",
  "type": "incoming",
  "amount": 25000,
  "category": "Vente",
  "paymentMethod": "cash"
}
```

Copiez l'identifiant `_id` de la réponse, puis essayez :

- **GET** `http://localhost:5000/api/v1/transactions`
- **GET** `http://localhost:5000/api/v1/transactions/ID_TRANSACTION`
- **PATCH** `http://localhost:5000/api/v1/transactions/ID_TRANSACTION/validate`

La validation modifie le solde du compte. Les routes de transaction sont réservées à l'administrateur.

### Transferts

Un transfert nécessite deux comptes différents dans la même organisation. Envoyez **POST** `http://localhost:5000/api/v1/transfers` :

```json
{
  "organization": "ID_ORGANISATION",
  "sourceAccount": "ID_COMPTE_SOURCE",
  "destinationAccount": "ID_AUTRE_COMPTE",
  "amount": 1000
}
```

Vous pouvez ensuite utiliser **GET** `/api/v1/transfers`, **GET** `/api/v1/transfers/ID_TRANSFERT` ou **PATCH** `/api/v1/transfers/ID_TRANSFERT/validate`. La validation modifie les deux soldes.

### Créances et dettes

Pour créer une créance client, envoyez **POST** `http://localhost:5000/api/v1/receivables`. Pour une dette fournisseur, utilisez `/api/v1/payables`.

```json
{
  "organization": "ID_ORGANISATION",
  "contactName": "Client de test",
  "totalAmount": 5000,
  "dueDate": "2027-12-31"
}
```

Les routes GET permettent de consulter la liste et un élément par son identifiant. Pour enregistrer un paiement, utilisez **POST** `/api/v1/receivables/ID/payments` ou **POST** `/api/v1/payables/ID/payments`, avec :

```json
{
  "account": "ID_COMPTE",
  "amount": 1000,
  "paymentMethod": "cash"
}
```

Un paiement ou règlement modifie le solde du compte. Ces routes sont réservées à l'administrateur.

### Utilisateurs

- **GET** `http://localhost:5000/api/v1/users` — lister les utilisateurs.
- **GET** `http://localhost:5000/api/v1/users/ID_UTILISATEUR` — consulter un utilisateur.
- **PATCH** `http://localhost:5000/api/v1/users/ID_UTILISATEUR` avec `{"firstName":"Nouveau prénom"}` — modifier son prénom.

La gestion des rôles et des statuts est réservée aux comptes ayant la permission `users:manage`.

## 6. Autres routes disponibles

Toutes les routes ci-dessous commencent par `http://localhost:5000`.

| Fonction | Routes |
|---|---|
| Authentification | `/api/v1/auth/login`, `/api/v1/auth/logout`, `/api/v1/auth/me`, `/api/v1/auth/refresh`, `/api/v1/auth/forgot-password`, `/api/v1/auth/reset-password/:token` |
| Comptes | `/api/v1/accounts`, `/api/v1/accounts/:id`, `/api/v1/accounts/:id/history`, `/api/v1/accounts/summary` |
| Transactions | `/api/v1/transactions`, `/api/v1/transactions/:id`, `/api/v1/transactions/:id/validate`, `/api/v1/transactions/:id/reject` |
| Transferts | `/api/v1/transfers`, `/api/v1/transfers/:id`, `/api/v1/transfers/:id/validate`, `/api/v1/transfers/:id/reject` |
| Créances | `/api/v1/receivables`, `/api/v1/receivables/:id`, `/api/v1/receivables/:id/payments` |
| Dettes | `/api/v1/payables`, `/api/v1/payables/:id`, `/api/v1/payables/:id/payments` |
| Structures | `/api/v1/organizations`, `/api/v1/entities`, `/api/v1/business-units`, `/api/v1/projects` |
| Utilisateurs | `/api/v1/users`, `/api/v1/users/:id`, `/api/v1/users/:id/role`, `/api/v1/users/:id/status` |

`:id` et `:token` sont des valeurs à remplacer, pas du texte à envoyer tel quel. Par exemple, remplacez `:id` par l'identifiant reçu dans une réponse.

Les routes du tableau de bord, des rapports, des imports et de plusieurs autres modules ne sont pas connectées au serveur actuel : leurs fichiers existent, mais ils ne sont pas testables avec cette API pour le moment.

## 7. Comprendre les réponses

- **200** : requête réussie.
- **201** : ressource créée.
- **400** : données incorrectes ou règle métier non respectée.
- **401** : jeton manquant ou invalide.
- **403** : votre rôle n'a pas accès à cette route.
- **404** : élément introuvable.
- **409** : doublon, par exemple un code déjà utilisé.

Le projet ne contient pas encore de tests automatisés configurés avec `npm test`.
