# CinéPrestige - SPA de Réservation de Films et Séries

## 🎬 Vue d'ensemble
CinéPrestige est une Single Page Application (SPA) qui permet aux utilisateurs de découvrir, filtrer et réserver des films et des séries.

## 📁 Structure du projet

```
mon-projet-spa/
├── index.html                 # Point d'entrée HTML
├── server/
│   └── db.json               # Base de données JSON-server
├── src/
│   ├── app.js                # Initialization de l'app
│   ├── auth.js               # Gestion de l'authentification
│   ├── data.js               # Données FILMS et SERIES
│   ├── router.js             # Routeur SPA
│   ├── styles.js             # Styles CSS partagés
│   └── pages/
│       ├── Acceuil/
│       ├── Inscription/
│       ├── Connexion/
│       ├── Principale/       # Page des Films
│       ├── Series/           # Page des Séries
│       ├── Reservation/      # Page de réservation
│       └── NotFound/         # Page 404
```

## 🛣️ Routes disponibles

| Route | Page | Description |
|-------|------|-------------|
| `/` | Inscription | Créer un compte |
| `/connexion` | Connexion | Se connecter |
| `/Acceuil` | Acceuil | Landing page avec films et séries |
| `/principale` | Principale | Tous les films avec filtres |
| `/series` | Series | Toutes les séries avec filtres |
| `/reservation` | Reservation | Réserver des places |

## 🎯 Fonctionnalités

### 1. Authentification
- Inscription (créer un compte)
- Connexion (validation via JSON-server)
- Déconnexion
- Session localStorage

### 2. Films et Séries
- **Acceuil**: Vue d'ensemble avec top films et top séries
- **Principale**: Catalog complet des films avec:
  - Recherche en temps réel
  - Filtrage par genre
  - Pagination ("Voir plus")
  - Grille responsive
- **Series**: Catalog complet des séries avec:
  - Recherche en temps réel
  - Filtrage par genre
  - Pagination ("Voir plus")
  - Grille responsive

### 3. Réservation
- Sélection du film/série
- Choix de la date et horaire
- Sélection des sièges
- Validation et confirmation

## 🚀 Démarrage

### Installation des dépendances
```bash
npm install
```

### Lancer le serveur backend
```bash
npm run server
```
(Démarre JSON-server sur le port 3001)

### Lancer le serveur frontend
```bash
cd mon-projet-spa
python3 -m http.server 8000
```

Accédez à l'app sur [http://localhost:8000](http://localhost:8000)

## 📊 Données

### FILMS (16 titres)
Genres: Sci-Fi, Drame, Action, Thriller, Horreur, Comédie, Fantasy
Exemples: "Nébuleuse Écarlate", "Vitesse Terminale", "L'Héritage d'Aethelgard"

### SERIES (12 titres)
Genres: Sci-Fi, Thriller, Drame, Action, Horreur, Comédie, Fantasy
Exemples: "Horizon Électrique", "Le Protocole Noir", "Mystères Anciens"

## 🎨 Styles

- **CSS Variables**: Thème dark avec accents rouges (#e8000d)
- **Design système**: 
  - Navbar sticky
  - Grille responsive (auto-fill, minmax)
  - Filtres interactifs
  - Cards avec hover effects

## 🔧 Technologies

- **Frontend**: HTML5, CSS3, JavaScript ES6+ (modules)
- **Backend**: JSON-server
- **Routing**: Hash-based (#/)
- **State Management**: localStorage + module state

## 📝 À faire

- [ ] Connexion persistante (session serveur)
- [ ] Paiement intégré
- [ ] Notifications en temps réel
- [ ] Ma Liste (favoris)
- [ ] Historique des réservations
- [ ] Admin panel

## 👨‍💻 Développeur
Mouhamadou Moustapha BA

---

**Dernier update**: 16 Juin 2026 - Films et Séries implémentés ✅
