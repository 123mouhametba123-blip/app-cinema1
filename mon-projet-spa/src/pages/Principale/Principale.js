// src/pages/Principale/Principale.js
import { injectStyles, cssCommun, cssPrincipale } from '../../styles.js';
import { getSession, clearSession } from '../../auth.js';
import { navigate } from '../../router.js';
import { FILMS } from '../../data.js';
 
const PAR_PAGE = 10;
let genreActif     = 'Tous';
let rechercheActif = '';
let filmAffiches   = PAR_PAGE;
 
const filmsVisibles = () =>
  FILMS.filter(f => {
    const okGenre     = genreActif === 'Tous' || f.genre === genreActif;
    const okRecherche = f.titre.toLowerCase().includes(rechercheActif.toLowerCase());
    return okGenre && okRecherche;
  });

const renderFilms = () => {
  const grille  = document.getElementById('grille-films');
  const btnPlus = document.getElementById('btn-plus');
  if (!grille) return;

  const liste   = filmsVisibles();
  const tranche = liste.slice(0, filmAffiches);

  grille.innerHTML = tranche.map(f => `
    <div class="film">
      <div class="film-image">
        <img src="${f.image}" alt="${f.titre}" loading="lazy" />
        <span class="note">★ ${f.note.toFixed(1)}</span>
      </div>
      <div class="film-infos">
        <div class="film-titre">${f.titre}</div>
        <div class="film-meta">
          <span class="genre">${f.genre}</span>
          <span class="duree">${f.duree}</span>
        </div>
        <button class="btn-reserver">Réserver</button>
      </div>
    </div>
  `).join('');

  if (btnPlus) btnPlus.style.display = liste.length > filmAffiches ? 'block' : 'none';
};

const Principale = () => {
  injectStyles('style-commun', cssCommun);
  injectStyles('style-principale', cssPrincipale);

  // Réinitialiser l'état à chaque chargement de la page
  genreActif     = 'Tous';
  rechercheActif = '';
  filmAffiches   = PAR_PAGE;

  const session = getSession();
  const initiale = session ? session.prenom.charAt(0).toUpperCase() : 'U';

  return `
    <div>
      <nav class="navbar">
        <a class="logo" href="#">CinéPrestige</a>
        <ul class="menu">
          <li><a href="#" class="actif">Films</a></li>
          <li><a href="#">Séries</a></li>
          <li><a href="#">Ma Liste</a></li>
        </ul>
        <div class="navbar-droite">
          <input class="recherche" id="champ-recherche" type="text" placeholder="Rechercher des films…" />
          <button class="cloche" title="Notifications">🔔</button>
          <div class="profil">${initiale}</div>
          <button class="btn-deconnexion" id="btn-deconnexion">Déconnexion</button>
        </div>
      </nav>

      <main class="contenu">
        <div class="titre-page">
          <h1>Films et séries disponibles</h1>
          <p>Explorez notre sélection exclusive de chefs-d'œuvre cinématographiques.</p>
        </div>

        <div class="filtres" id="filtres">
          <span class="filtre actif" data-genre="Tous">Tous</span>
          <span class="filtre" data-genre="Action">Action</span>
          <span class="filtre" data-genre="Sci-Fi">Sci-Fi</span>
          <span class="filtre" data-genre="Drame">Drame</span>
          <span class="filtre" data-genre="Comédie">Comédie</span>
          <span class="filtre" data-genre="Horreur">Horreur</span>
          <span class="filtre" data-genre="Thriller">Thriller</span>
          <span class="filtre" data-genre="Fantasy">Fantasy</span>
        </div>

        <div class="grille" id="grille-films"></div>

        <button class="btn-voir-plus" id="btn-plus">Voir plus</button>
      </main>

      <footer>
        <div class="footer-contenu">
          <div class="footer-marque">
            <span class="logo-footer">CinéPrestige</span>
            <p>© 2026 CinéPrestige. Tous droits réservés.</p>
          </div>
          <nav class="footer-liens">
            <a href="#">À Propos</a>
            <a href="#">Conditions d'utilisation</a>
            <a href="#">Confidentialité</a>
            <a href="#">Aide</a>
            <a href="#">Contact</a>
          </nav>
          <div class="footer-icones">
            <a href="#" title="Globe">🌐</a>
            <a href="#" title="Vidéo">📺</a>
            <a href="#" title="Podcast">🎙️</a>
          </div>
        </div>
      </footer>
    </div>
  `;
}; 

Principale.afterRender = () => {
  // Vérifier la session
  if (!getSession()) { navigate('/connexion'); return; }
   
  // Afficher les films initiaux
  renderFilms();
  
  // Déconnexion
  document.getElementById('btn-deconnexion')?.addEventListener('click', () => {
    clearSession();
    navigate('/');
  });

  // Recherche
  document.getElementById('champ-recherche')?.addEventListener('input', (e) => {
    rechercheActif = e.target.value;
    filmAffiches   = PAR_PAGE;
    renderFilms();
  });

  // Filtres genre
  document.getElementById('filtres')?.addEventListener('click', (e) => {
    const filtre = e.target.closest('.filtre');
    if (!filtre) return;

    document.querySelectorAll('.filtre').forEach(f => f.classList.remove('actif'));
    filtre.classList.add('actif');

    genreActif   = filtre.dataset.genre;
    filmAffiches = PAR_PAGE;
    renderFilms();
  });

  // Voir plus
  document.getElementById('btn-plus')?.addEventListener('click', () => {
    filmAffiches += PAR_PAGE;
    renderFilms();
  });
};

export default Principale;
