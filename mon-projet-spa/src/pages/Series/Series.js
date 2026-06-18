import { injectStyles, cssCommun, cssPrincipale } from '../../styles.js';
import { getSession, clearSession } from '../../auth.js';
import { navigate } from '../../router.js';
import { SERIES } from '../../data.js';

const PAR_PAGE = 10;
let genreActif     = 'Tous';
let rechercheActif = '';
let serieAffiches   = PAR_PAGE;

const seriesVisibles = () =>
  SERIES.filter(s => {
    const okGenre     = genreActif === 'Tous' || s.genre === genreActif;
    const okRecherche = s.titre.toLowerCase().includes(rechercheActif.toLowerCase());
    return okGenre && okRecherche;
  });

const renderSeries = () => {
  const grille  = document.getElementById('grille-series');
  const btnPlus = document.getElementById('btn-plus');
  if (!grille) return;

  const liste   = seriesVisibles();
  const tranche = liste.slice(0, serieAffiches);

  grille.innerHTML = tranche.map(s => `
    <div class="film">
      <div class="film-image">
        <img src="${s.image}" alt="${s.titre}" loading="lazy" />
        <span class="note">★ ${s.note.toFixed(1)}</span>
      </div>
      <div class="film-infos">
        <div class="film-titre">${s.titre}</div>
        <div class="film-meta">
          <span class="genre">${s.genre}</span>
          <span class="duree">${s.saisons}</span>
        </div>
        <button class="btn-reserver" data-film="${encodeURIComponent(s.titre)}">Regarder</button>
      </div>
    </div>
  `).join('');

  if (btnPlus) btnPlus.style.display = liste.length > serieAffiches ? 'block' : 'none';
};

const Series = () => {
  injectStyles('style-commun', cssCommun);
  injectStyles('style-principale', cssPrincipale);

  genreActif     = 'Tous';
  rechercheActif = '';
  serieAffiches   = PAR_PAGE;

  const session = getSession();
  const initiale = session ? session.prenom.charAt(0).toUpperCase() : 'U';
  const genres = ['Tous', ...new Set(SERIES.map(s => s.genre))];

  return `
    <div style="display: flex; flex-direction: column; min-height: 100vh; background: var(--bg);">
      <nav class="navbar">
        <a class="logo" href="#/Acceuil">CinéPrestige</a>
        <ul class="menu">
          <li><a href="#/Acceuil">Acceuil</a></li>
          <li><a href="#/principale">Films</a></li>
          <li><a href="#/series" class="actif">Séries</a></li>
          <li><a href="#">Ma Liste</a></li>
          <li><a href="#/reservation">Réserver</a></li>
        </ul>
        <div class="navbar-droite">
          <input class="recherche" id="champ-recherche" type="text" placeholder="Rechercher des séries…" />
          <button class="cloche" title="Notifications">🔔</button>
          <div class="profil">${initiale}</div>
          <button class="btn-deconnexion" id="btn-deconnexion">Déconnexion</button>
        </div>
      </nav>

      <main class="contenu" style="flex: 1;">
        <div class="titre-page">
          <h1>Découvrez nos Séries</h1>
          <p>Une sélection exclusive de séries captivantes. Binge-watch vos favoris et trouvez votre prochaine obsession.</p>
        </div>

        <div style="margin-bottom: 32px;">
          <div style="margin-bottom: 12px; color: var(--gris); font-size: 0.9rem; font-weight: 500;">Filtrer par genre:</div>
          <div class="filtres" id="filtres">
            ${genres.map(g => `<button class="filtre ${g === 'Tous' ? 'actif' : ''}" data-genre="${g}">${g}</button>`).join('')}
          </div>
        </div>

        <div class="grille" id="grille-series"></div>

        <div style="display: flex; justify-content: center; margin-top: 40px;">
          <button class="btn-voir-plus" id="btn-plus">Voir plus</button>
        </div>
      </main>

      <footer style="background: var(--surface); border-top: 1px solid var(--bordure); margin-top: 40px;">
        <div class="footer-contenu">
          <div class="footer-marque">
            <span class="logo-footer">CinéPrestige</span>
            <p>© 2026 CinéPrestige. Tous droits réservés.</p>
          </div>
          <nav class="footer-liens">
            <a href="#/Acceuil">Acceuil</a>
            <a href="#">À Propos</a>
            <a href="#">Conditions</a>
            <a href="#">Confidentialité</a>
            <a href="#">Aide</a>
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

Series.afterRender = () => {
  document.getElementById('btn-deconnexion')?.addEventListener('click', () => {
    clearSession();
    navigate('/');
  });

  // Filtres par genre
  document.querySelectorAll('.filtre').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.filtre').forEach(b => b.classList.remove('actif'));
      e.target.classList.add('actif');
      genreActif = e.target.dataset.genre;
      serieAffiches = PAR_PAGE;
      renderSeries();
    });
  });

  // Recherche
  document.getElementById('champ-recherche')?.addEventListener('input', (e) => {
    rechercheActif = e.target.value;
    serieAffiches = PAR_PAGE;
    renderSeries();
  });

  // Bouton "Afficher plus"
  document.getElementById('btn-plus')?.addEventListener('click', () => {
    serieAffiches += PAR_PAGE;
    renderSeries();
  });

  // Boutons réserver
  document.getElementById('grille-series')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-reserver');
    if (!btn) return;
    const serie = btn.dataset.film;
    if (serie) navigate(`/reservation?serie=${serie}`);
  });

  renderSeries();
};

export default Series;
