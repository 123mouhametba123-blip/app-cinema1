# TODO - CinéPrestige

## ✅ Complété - Phase 1: Authentification
- [x] Créer `server/db.json` avec la collection `utilisateurs`
- [x] Ajouter le script npm `server` pour lancer json-server sur le port 3001
- [x] Mettre à jour `src/auth.js` pour appeler l'API json-server (POST/GET /utilisateurs)
- [x] Mettre à jour `Inscription.js` pour POST au serveur
- [x] Mettre à jour `Connexion.js` pour valider via le serveur

## ✅ Complété - Phase 2: Pages Films et Séries
- [x] Comprendre la structure existante (pages, router, styles)
- [x] Ajouter données SERIES dans `src/data.js` (12 séries)
- [x] Créer page `src/pages/Series/Series.js` avec filtres et recherche
- [x] Ajouter route `/series` dans le router
- [x] Améliorer page Acceuil pour afficher Films ET Séries
- [x] Corriger la navigation et les liens dans navbar
- [x] Ajouter support film ET série dans `Reservation.js`
- [x] Créer `README.md` avec documentation
- [x] Ajouter export default à `NotFound.js`
- [x] Corriger la logique apiVerifierConnexion dans auth.js

## ✅ Complété - Phase 3: Organisation et Layout Cohérent
- [x] Ajouter navbar sticky sur TOUTES les pages (Acceuil, Principale, Series, Reservation)
- [x] Améliorer Acceuil avec hero + 2 sections films/séries + footer élégant
- [x] Améliorer Principale avec meilleure structure (navbar → titre → filtres → grille → footer)
- [x] Améliorer Series avec meilleure structure (identique à Principale)
- [x] Améliorer Reservation avec navbar + layout responsive + meilleur récapitulatif + footer
- [x] Ajouter les boutons Déconnexion partout
- [x] Améliorer les styles CSS pour cohérence globale
- [x] Layout flexbox pour que footer reste en bas sur pages courtes
- [x] Responsive design amélioré pour mobile

## 📋 À faire - Phase 4: Fonctionnalités Avancées
- [ ] Tester l'app complète de bout en bout
- [ ] Ajouter page "Ma Liste" (favoris)
- [ ] Implémenter les statistiques de réservation
- [ ] Ajouter notifications toast
- [ ] Intégrer paiement (Stripe/Paypal)
- [ ] Admin panel pour gérer films/séries
- [ ] Session persistante côté serveur
- [ ] Historique des réservations

---
**Status**: Phase 3 ✅ Complétée - Pages organisées logiquement et cohérentes
**Architecture**: Toutes les pages suivent le même pattern: Navbar sticky → Contenu flexible → Footer fixe
