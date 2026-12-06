# Maintenance informatique — QCM

Jeu de QCM par niveaux (un chapitre = un niveau), évaluation générale, classement et résumé du cours.

## Lancer en local
```bash
cd server && cp .env.example .env   # puis renseigner MONGODB_URI
npm install && npm start            # http://localhost:3000
```
Sans serveur, le jeu s'ouvre aussi (index.html) en mode hors ligne, sans classement.

## Déploiement
`render.yaml` décrit le service Render. Renseigner `MONGODB_URI` dans le tableau de bord Render (jamais dans le dépôt).

## Photos
Photos issues de Wikimedia Commons (licences libres), crédits dans `js/photos.js` et affichés dans les cours.
