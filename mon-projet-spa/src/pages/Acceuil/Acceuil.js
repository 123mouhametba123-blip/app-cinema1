import { injectStyles, cssCommun, cssPrincipale } from '../../styles.js';
import { FILMS, SERIES } from '../../data.js';
import { getSession, clearSession } from '../../auth.js';
import { navigate } from '../../router.js';

const PAR_PAGE = 6;

const cssAcceuil = `
  .landing-wrap { background: var(--bg); display: flex; flex-direction: column; min-height: 100vh; }
  .landing { flex: 1; }
  
  
  .landing .hero {
    max-width: 1200px;
    margin: 0 auto;
    padding: 60px 40px;
    display: grid;
    grid-template-columns: 1.15fr .85fr;
    gap: 28px;
    align-items: center;
  }
  .landing .hero h1 {
    font-size: 2.6rem;
    line-height: 1.1;
    margin-bottom: 16px;
    font-weight: 800;
    background: linear-gradient(135deg, #f0f0f5 0%, #e8000d 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .landing .hero p {
    color: var(--gris);
    line-height: 1.65;
    margin-bottom: 28px;
    max-width: 560px;
    font-size: 1rem;
  }
  .landing .cta { display: flex; gap: 14px; flex-wrap: wrap; }
  .landing .btn-primary {
    background: var(--rouge);
    color: #fff;
    border: none;
    border-radius: 12px;
    padding: 13px 32px;
    font-weight: 800;
    cursor: pointer;
    transition: background .2s, box-shadow .2s, transform .2s;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.95rem;
  }
  .landing .btn-primary:hover { 
    background: var(--rouge-hover); 
    box-shadow: 0 0 16px rgba(232,0,13,.45);
    transform: translateY(-2px);
  }
  .landing .btn-ghost {
    background: transparent;
    border: 1px solid var(--bordure);
    color: var(--texte);
    border-radius: 12px;
    padding: 13px 32px;
    font-weight: 700;
    cursor: pointer;
    transition: border-color .2s, background .2s, transform .2s;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.95rem;
  }
  .landing .btn-ghost:hover { 
    border-color: var(--rouge); 
    background: rgba(232,0,13,.08);
    transform: translateY(-2px);
  }

  .landing .hero-card {
    background: rgba(17,17,24,.6);
    border: 1px solid var(--bordure);
    border-radius: 18px;
    padding: 24px;
    backdrop-filter: blur(8px);
  }
  .landing .hero-card h3 { margin-bottom: 18px; font-size: 1.2rem; font-weight: 700; }
  .landing .hero-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .landing .stat {
    background: rgba(22,22,31,.8);
    border: 1px solid var(--bordure);
    border-radius: 14px;
    padding: 16px;
    text-align: center;
  }
  .landing .stat strong { display: block; font-size: 1.35rem; color: var(--rouge); margin-bottom: 6px; }
  .landing .stat span { color: var(--gris); font-size: .8rem; }

  /* ── SECTIONS ── */
  .landing-section { 
    padding: 48px 40px; 
    max-width: 1200px; 
    margin: 0 auto; 
    width: 100%;
    border-top: 1px solid var(--bordure);
  }
  .landing-section:first-of-type { border-top: none; }
  .landing-section h2 { 
    font-size: 1.6rem; 
    margin-bottom: 8px; 
    font-weight: 700;
  }
  .landing-section .subtitle {
    color: var(--gris); 
    margin-bottom: 28px; 
    max-width: 720px; 
    line-height: 1.6; 
    font-size: 0.95rem;
  }
  .landing-section .subtitle a {
    color: var(--rouge);
    text-decoration: none;
    font-weight: 600;
    transition: color .2s;
  }
  .landing-section .subtitle a:hover {
    color: var(--rouge-hover);
  }

  /* ── GRILLE ── */
  .landing-grid { 
    display: grid; 
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); 
    gap: 20px;
  }
  .landing-film { 
    background: var(--card); 
    border: 1px solid var(--bordure); 
    border-radius: 12px; 
    overflow: hidden; 
    transition: transform .2s, border-color .2s; 
    cursor: pointer;
  }
  .landing-film:hover { 
    transform: translateY(-6px); 
    border-color: var(--rouge); 
  }
  .landing-film .img { 
    aspect-ratio: 2/3; 
    position: relative; 
    overflow: hidden; 
    background: var(--surface);
  }
  .landing-film img { 
    width: 100%; 
    height: 100%; 
    object-fit: cover; 
    display: block;
    transition: transform .3s;
  }
  .landing-film:hover img { transform: scale(1.08); }
  .landing-film .note { 
    position: absolute; 
    top: 8px; 
    right: 8px; 
    background: rgba(0,0,0,.85); 
    color: var(--or); 
    font-size: 0.72rem; 
    font-weight: 700; 
    padding: 4px 10px; 
    border-radius: 20px;
  }
  .landing-film .body { 
    padding: 14px; 
  }
  .landing-film .title { 
    font-weight: 650; 
    font-size: .9rem; 
    margin-bottom: 8px;
    line-height: 1.3;
  }
  .landing-film .meta { 
    display: flex; 
    gap: 8px; 
    align-items: center; 
    color: var(--gris); 
    font-size: .75rem; 
    margin-bottom: 12px;
    flex-wrap: wrap;
  }
  .landing-film .genre { 
    background: rgba(232,0,13,.15); 
    color: var(--rouge); 
    padding: 3px 8px; 
    border-radius: 4px; 
    font-weight: 600;
  }
  .landing-film button {
    width: 100%; 
    padding: 9px;
    background: var(--rouge); 
    color: #fff;
    border: none; 
    border-radius: 8px;
    font-size: 0.8rem; 
    font-weight: 650;
    cursor: pointer; 
    transition: background .2s, box-shadow .2s;
  }
  .landing-film button:hover { 
    background: var(--rouge-hover); 
    box-shadow: 0 0 12px rgba(232,0,13,.45);
  }

  .landing-footer {
    margin-top: auto;
    background: var(--surface);
    border-top: 1px solid var(--bordure);
    padding: 40px;
  }
  .landing-footer-content {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
    gap: 40px;
  }
  .landing-footer-brand {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .landing-footer-brand .logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.6rem;
    color: var(--rouge);
    font-weight: 800;
  }
  .landing-footer-brand p {
    color: var(--gris);
    font-size: 0.85rem;
    line-height: 1.6;
  }
  .landing-footer-links {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  .landing-footer-links h4 {
    font-size: 0.9rem;
    margin-bottom: 10px;
    font-weight: 600;
  }
  .landing-footer-links a {
    color: var(--gris);
    text-decoration: none;
    font-size: 0.85rem;
    transition: color .2s;
    display: block;
    margin-bottom: 8px;
  }
  .landing-footer-links a:hover {
    color: var(--texte);
  }
  .landing-footer-social {
    display: flex;
    gap: 14px;
    align-items: flex-start;
    flex-direction: column;
  }
  .landing-footer-social span {
    color: var(--gris);
    font-size: 0.85rem;
    font-weight: 600;
  }
  .landing-footer-icons {
    display: flex;
    gap: 12px;
  }
  .landing-footer-icons a {
    font-size: 1.3rem;
    text-decoration: none;
    transition: transform .2s;
  }
  .landing-footer-icons a:hover {
    transform: translateY(-3px);
  }

  @media (max-width: 768px) {
    .landing .hero {
      grid-template-columns: 1fr;
      padding: 40px 20px;
    }
    .landing .hero h1 {
      font-size: 2rem;
    }
    .landing-section {
      padding: 32px 20px;
    }
    .landing-grid {
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 14px;
    }
    .landing-footer-content {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }
`;

const Acceuil = () => {
  injectStyles('style-commun', cssCommun);
  injectStyles('style-principale', cssPrincipale);
  injectStyles('style-acceuil', cssAcceuil);

  const session = getSession();
  const initiale = session ? session.prenom?.charAt(0)?.toUpperCase?.() : 'U';

  const topFilms = FILMS.slice(0, PAR_PAGE);
  const topSeries = SERIES.slice(0, PAR_PAGE);

  const grilleFilms = topFilms
    .map(
      (f) => `
      <div class="landing-film">
        <div class="img">
          <img src="${f.image}" alt="${f.titre}" loading="lazy" />
          <span class="note">★ ${f.note.toFixed(1)}</span>
        </div>
        <div class="body">
          <div class="title">${f.titre}</div>
          <div class="meta">
            <span class="genre">${f.genre}</span>
            <span>${f.duree}</span>
          </div>
          <button class="btn-reserver" data-film="${encodeURIComponent(f.titre)}">Réserver</button>
        </div>
      </div>
    `
    )
    .join('');

  const grilleSeries = topSeries
    .map(
      (s) => `
      <div class="landing-film">
        <div class="img">
          <img src="${s.image}" alt="${s.titre}" loading="lazy" />
          <span class="note">★ ${s.note.toFixed(1)}</span>
        </div>
        <div class="body">
          <div class="title">${s.titre}</div>
          <div class="meta">
            <span class="genre">${s.genre}</span>
            <span>${s.saisons}</span>
          </div>
          <button class="btn-reserver" data-serie="${encodeURIComponent(s.titre)}">Regarder</button>
        </div>
      </div>
    `
    )
    .join('');

  return `
    <div class="landing-wrap">
      <div class="landing">
        <nav class="navbar">
          <a class="logo" href="#/Acceuil">CinéPrestige</a>
          <ul class="menu">
            <li><a href="#/principale">Films</a></li>
            <li><a href="#/series">Séries</a></li>
            <li><a href="#">Ma Liste</a></li>
            <li><a href="#/reservation">Réserver</a></li>
          </ul>
          <div class="navbar-droite">
            <button class="cloche" title="Notifications">🔔</button>
            <div class="profil">${initiale}</div>
            <button class="btn-deconnexion" id="btn-deconnexion">Déconnexion</button>
          </div>
        </nav>

        <header class="hero">
          <div>
            <h1>Films & séries premium — tout en un.</h1>
            <p>
              Découvrez une sélection exclusive, réservez vos sièges et plongez dans l’expérience CinéPrestige.
            </p>
            <div class="cta">
              <a class="btn-primary" href="#/principale">Voir les films</a>
              <a class="btn-ghost" href="#/connexion">Se connecter</a>
            </div>
          </div>

          <div class="hero-card">
            <h3>Pourquoi CinéPrestige ?</h3>
            <div class="hero-stats">
              <div class="stat"><strong>${FILMS.length}</strong><span>titres</span></div>
              <div class="stat"><strong>10</strong><span>places / séance</span></div>
              <div class="stat"><strong>★ 4.8</strong><span>moyenne</span></div>
              <div class="stat"><strong>4K</strong><span>qualité visuelle</span></div>
            </div>
          </div>
        </header>

        <section class="landing-section">
          <h2>Films les plus appréciés</h2>
          <p class="subtitle">Découvrez nos chefs-d'œuvre cinématographiques. <a href="#/principale">Voir tous les films →</a></p>
          <div class="landing-grid" id="landing-grid-films">${grilleFilms}</div>
        </section>

        <section class="landing-section">
          <h2>Séries exclusives</h2>
          <p class="subtitle">Binge-watch nos séries captivantes en toute tranquillité. <a href="#/series">Voir toutes les séries →</a></p>
          <div class="landing-grid" id="landing-grid-series">${grilleSeries}</div>
        </section>
      </div>

      <footer class="landing-footer">
        <div class="landing-footer-content">
          <div class="landing-footer-brand">
            <div class="logo">CinéPrestige</div>
            <p>Votre plateforme de streaming cinématographique. Réservez vos places et profitez du meilleur du cinéma.</p>
          </div>
          
          <div class="landing-footer-links">
            <div>
              <h4>Navigation</h4>
              <a href="#/principale">Films</a>
              <a href="#/series">Séries</a>
              <a href="#">Ma Liste</a>
              <a href="#/reservation">Réserver</a>
            </div>
            <div>
              <h4>Ressources</h4>
              <a href="#">À Propos</a>
              <a href="#">Conditions d'utilisation</a>
              <a href="#">Confidentialité</a>
              <a href="#">Aide & Support</a>
            </div>
          </div>

          <div class="landing-footer-social">
            <span>Nous suivre</span>
            <div class="landing-footer-icons">
              <a href="https://www.facebook.com/" title="Facebook">📘</a>
              <a href="https://x.com/home?lang=fr" title="Twitter">𝕏</a>
              <a href="https://www.instagram.com/" title="Instagram">📷</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `;
};

Acceuil.afterRender = () => {
  document.getElementById('btn-deconnexion')?.addEventListener('click', () => {
    clearSession();
    navigate('/');
  });

  // Films
  document.getElementById('landing-grid-films')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-reserver');
    if (!btn) return;
    const film = btn.dataset.film;
    if (film) navigate(`/reservation?film=${film}`);
  });

  // Séries
  document.getElementById('landing-grid-series')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-reserver');
    if (!btn) return;
    const serie = btn.dataset.serie;
    if (serie) navigate(`/reservation?serie=${serie}`);
  });
};

export default Acceuil;

