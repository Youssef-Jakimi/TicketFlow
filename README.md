# TicketFlow — Frontend React + TypeScript

Ce frontend Create React App (CRA) en TypeScript conserve le layout, le menu latéral, le thème clair/sombre et le CRUD des tickets. Il communique avec l’API Express/MongoDB du dossier voisin `tp5_mern` et utilise des jetons JWT.

## Prérequis

- Node.js 18 ou plus et npm
- MongoDB local ou une URI MongoDB Atlas

## Configuration et lancement

1. Dans `tp5_mern`, copiez `.env.example` vers `.env`, puis renseignez `MONGO_URI` et remplacez `JWT_SECRET` par une valeur aléatoire longue. `PORT` vaut 5000 par défaut et `CLIENT_ORIGIN` vaut `http://localhost:3000`.
2. Dans un terminal, démarrez l’API :
   - `cd tp5_mern`
   - `npm install`
   - `npm run dev`
3. Dans un second terminal, démarrez CRA :
   - `cd tp4_ts_react`
   - `npm install`
   - `npm start`
4. Ouvrez `http://localhost:3000`, créez un compte, puis accédez aux tickets.

Le frontend utilise `REACT_APP_API_URL` si elle est définie, sinon l’API par défaut est `http://localhost:5000/api`. Vous pouvez copier `.env.example` en `.env` dans ce dossier pour remplacer l’URL. Les variables CRA sont injectées au build; redémarrez le serveur après un changement.

## Scripts frontend

- `npm start` : serveur de développement CRA
- `npm run build` : build de production
- `npm test` : tests CRA en mode interactif

Le backend doit être connecté à MongoDB avant de démarrer ses routes. `npm run dev` démarre avec nodemon; `npm start` démarre le serveur de production. `node seed.js` remplace les tickets de la base par le jeu d’exemples; à utiliser uniquement dans une base de développement.
