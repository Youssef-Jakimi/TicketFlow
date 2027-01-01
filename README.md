# TicketFlow — Frontend React + TypeScript

Ce dépôt contient le frontend Create React App (CRA) en TypeScript à sa racine et l’API Express/MongoDB dans `tp5_mern`. L’application conserve le layout, le menu latéral, le thème clair/sombre et le CRUD des tickets, avec authentification par jetons JWT.

## Prérequis

- Node.js 18 ou plus et npm
- MongoDB local ou une URI MongoDB Atlas

## Configuration et lancement

1. Dans `tp5_mern`, copiez `.env.example` vers `.env`, puis renseignez `MONGO_URI` et remplacez `JWT_SECRET` par une valeur aléatoire longue. `PORT` vaut 5000 par défaut et `CLIENT_ORIGIN` vaut `http://localhost:3000`.
2. Dans un terminal, démarrez l’API :
   - `cd tp5_mern` (depuis la racine du dépôt)
   - `npm install`
   - `npm run dev`
3. Dans un second terminal, démarrez CRA :
   - `npm install`
   - `npm start`
4. Ouvrez `http://localhost:3000`, créez un compte, puis accédez aux tickets.

Le frontend utilise `REACT_APP_API_URL` si elle est définie, sinon l’API par défaut est `http://localhost:5000/api`. Vous pouvez copier `.env.example` en `.env` dans ce dossier pour remplacer l’URL. Les variables CRA sont injectées au build; redémarrez le serveur après un changement.

## Scripts frontend

- `npm start` : serveur de développement CRA
- `npm run build` : build de production
- `npm test` : tests CRA en mode interactif

Le backend doit être connecté à MongoDB avant de démarrer ses routes. `npm run dev` démarre avec nodemon; `npm start` démarre le serveur de production. `node seed.js` remplace les tickets de la base par le jeu d’exemples; à utiliser uniquement dans une base de développement.

## Déploiement séparé

- **Frontend sur Vercel** : conserver la racine du dépôt comme répertoire du projet et définir `REACT_APP_API_URL` avec l’URL publique de l’API suivie de `/api`.
- **Backend** : connecter le même dépôt à un hébergeur Node.js et définir `tp5_mern` comme répertoire racine du service. Configurer `MONGO_URI`, `JWT_SECRET` et `CLIENT_ORIGIN` dans les variables d’environnement de cet hébergeur; ne jamais publier le fichier `.env`.
- **Base de données** : créer une base MongoDB Atlas, autoriser l’accès réseau du serveur backend et utiliser son URI de connexion comme `MONGO_URI`.
