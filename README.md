# TaskFlow

TaskFlow est une application full-stack de gestion de projets et de taches avec authentification JWT.

Le projet est compose de:
- un backend `Node.js + Express + TypeScript + Prisma + PostgreSQL`
- un frontend `React + TypeScript + Vite + Tailwind CSS`

## Apercu des fonctionnalites

- Authentification: inscription, connexion, deconnexion
- Gestion des projets: creer, lister, afficher, modifier, supprimer
- Gestion des taches: creer, modifier le statut/priorite, supprimer
- Interface dark mode premium type SaaS (dashboard, cartes, modales, badges)

## Stack technique

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT (`jsonwebtoken`)

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios

## Structure du projet

```txt
Gestionnaire de tâches/
|- backend/
|  |- prisma/
|  |- src/
|  |  |- controllers/
|  |  |- middlewares/
|  |  |- repos/
|  |  |- routes/
|  |  |- services/
|  |  |- utils/
|  |  `- app.ts
|  |- package.json
|  `- .env
|- frontend/
|  |- src/
|  |  |- components/
|  |  |- context/
|  |  |- hooks/
|  |  |- pages/
|  |  |- router/
|  |  |- services/
|  |  |- types/
|  |  `- main.tsx
|  |- package.json
|  `- .env
`- README.md
```

## Prerequis

- Node.js 20+ (recommande)
- npm 10+ (ou version compatible avec Node installe)
- PostgreSQL (instance locale ou distante)

## Installation

Depuis la racine du projet:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Configuration des variables d'environnement

### 1) Backend

Creer (ou completer) le fichier `backend/.env`:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/DBNAME?schema=public"
JWT_SECRET="REMPLACE_PAR_UN_SECRET_LONG_ET_COMPLEXE_MIN_32_CARACTERES"
PORT=4545
```

Notes:
- `PORT` est optionnel (par defaut: `4545`)
- `JWT_SECRET` doit etre suffisamment long (min 32 caracteres recommande)

### 2) Frontend

Copier `frontend/.env.example` vers `frontend/.env`, puis verifier:

```env
VITE_API_URL=http://localhost:4545
```

## Base de donnees (Prisma)

Depuis le dossier `backend`:

```bash
npx prisma generate
npx prisma migrate dev
```

Si tu as deja des migrations, `prisma migrate dev` applique le schema a ta base locale.

## Demarrage en developpement

Lancer le backend:

```bash
cd backend
npm start
```

Lancer le frontend (dans un second terminal):

```bash
cd frontend
npm run dev
```

Acces:
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:4545](http://localhost:4545) (ou le `PORT` defini)

## Scripts utiles

### Backend (`backend/package.json`)
- `npm start` -> demarre l'API avec `tsx`

### Frontend (`frontend/package.json`)
- `npm run dev` -> serveur de dev Vite
- `npm run build` -> build de production (TypeScript + Vite)
- `npm run preview` -> preview local du build
- `npm run lint` -> verification ESLint

## API - routes principales

### Auth
- `POST /auth/register`
- `POST /auth/login`

### Projets (routes protegees)
- `GET /me/projects`
- `GET /me/project/:id`
- `POST /me/project`
- `PUT /me/project/:id`
- `DELETE /me/project/:id`

### Taches (routes protegees)
- `POST /me/project/:projectId/task`
- `PUT /me/task/:id`
- `DELETE /me/task/:id`

## Securite (deja integree dans le projet)

- Hash des mots de passe avec `bcrypt`
- JWT avec verification cote serveur
- Headers de securite (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`)
- Rate limiting basique sur l'API
- Validation d'entrees sur les endpoints principaux

## Build production

Frontend:

```bash
cd frontend
npm run build
```

Le build est genere dans `frontend/dist`.

Backend:
- Le backend est execute en TypeScript via `tsx` dans l'etat actuel.
- Pour une mise en production, tu peux ajouter un pipeline de build TypeScript (`tsc`) si besoin.

## Depannage rapide

- **Le frontend n'atteint pas l'API**  
  Verifier `frontend/.env` (`VITE_API_URL`) et que le backend tourne.

- **Erreur JWT secret**  
  Verifier que `backend/.env` contient `JWT_SECRET` avec une valeur robuste.

- **Erreur base de donnees / Prisma**  
  Verifier `DATABASE_URL`, puis relancer:
  - `npx prisma generate`
  - `npx prisma migrate dev`

- **Port deja utilise**  
  Changer `PORT` dans `backend/.env` puis mettre a jour `VITE_API_URL` cote frontend.

## Auteur

Projet realise pour apprendre et deployer une architecture full-stack moderne autour d'un gestionnaire de taches type SaaS.
