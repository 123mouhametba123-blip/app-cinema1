// src/styles.js — styles partagés injectés dynamiquement

export const injectStyles = (id, css) => {
  if (document.getElementById(id)) return; // éviter les doublons
  const style = document.createElement('style');
  style.id = id;
  style.textContent = css;
  document.head.appendChild(style);
};

export const cssCommun = `
  :root {
    --bg:          #0a0a0f;
    --surface:     #111118;
    --card:        #16161f;
    --rouge:       #e8000d;
    --rouge-hover: #ff1a24;
    --or:          #f0c040;
    --texte:       #f0f0f5;
    --gris:        #8888aa;
    --bordure:     #222230;
  }
  body {
    background: var(--bg);
    color: var(--texte);
    font-family: 'Inter', sans-serif;
    min-height: 100vh;
  }
`;

export const cssAuth = `
  .page-auth {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg);
  }
  .auth-card {
    width: 360px;
    border: 1px solid var(--rouge);
    border-radius: 20px;
    padding: 32px 28px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .logo-titre {
    font-family: 'Bebas Neue', sans-serif;
    color: var(--rouge);
    text-align: center;
    font-size: 2.6rem;
    letter-spacing: 1px;
    margin-bottom: 4px;
  }
  .champ { display: flex; flex-direction: column; gap: 5px; }
  .champ label {
    color: var(--rouge);
    font-size: 0.75rem;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: .5px;
  }
  .champ input {
    height: 40px;
    background: transparent;
    border: 1px solid var(--rouge);
    border-radius: 8px;
    color: var(--texte);
    padding: 0 12px;
    font-size: 0.9rem;
    outline: none;
    transition: box-shadow .2s;
  }
  .champ input::placeholder { color: var(--gris); }
  .champ input:focus { box-shadow: 0 0 8px rgba(232,0,13,.5); }
  .msg-erreur {
    color: var(--rouge);
    font-size: 0.78rem;
    text-align: center;
    min-height: 16px;
  }
  .btn-principal {
    width: 100%; height: 38px;
    background: var(--rouge);
    color: #fff; border: none;
    border-radius: 10px;
    font-weight: 700; font-size: 0.88rem;
    cursor: pointer;
    transition: background .2s, box-shadow .2s;
  }
  .btn-principal:hover {
    background: var(--rouge-hover);
    box-shadow: 0 0 12px rgba(232,0,13,.45);
  }
  .lien-bas { text-align: center; color: var(--rouge); font-size: 0.78rem; }
  .lien-bas a { color: #fff; text-decoration: none; cursor: pointer; }
  .lien-bas a:hover { text-decoration: underline; }
`;

export const cssPrincipale = `
  /* ── Navbar ── */
  .navbar {
    background: rgba(10,10,15,.95);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--bordure);
    position: sticky; top: 0; z-index: 100;
    padding: 0 40px;
    display: flex; align-items: center;
    height: 60px; gap: 36px;
  }
  .logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.9rem; letter-spacing: 1px;
    color: var(--rouge); text-decoration: none; flex-shrink: 0;
  }
  .menu { display: flex; gap: 28px; list-style: none; }
  .menu a {
    color: var(--texte); text-decoration: none;
    font-size: 0.92rem; font-weight: 500;
    border-bottom: 2px solid transparent; padding-bottom: 2px;
    transition: color .2s, border-color .2s;
  }
  .menu a.actif, .menu a:hover { color: #fff; border-bottom-color: var(--rouge); }
  .navbar-droite { margin-left: auto; display: flex; align-items: center; gap: 14px; }
  .recherche {
    background: var(--surface); border: 1px solid var(--bordure);
    border-radius: 6px; padding: 6px 14px; color: var(--texte);
    font-size: 0.85rem; width: 210px; outline: none;
    transition: border-color .2s;
  }
  .recherche::placeholder { color: var(--gris); }
  .recherche:focus { border-color: var(--rouge); }
  .cloche {
    background: none; border: none; color: var(--gris);
    cursor: pointer; font-size: 1.15rem; transition: color .2s;
  }
  .cloche:hover { color: var(--texte); }
  .profil {
    width: 34px; height: 34px; border-radius: 50%;
    background: var(--rouge);
    display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 0.85rem; cursor: pointer; flex-shrink: 0;
  }
  .btn-deconnexion {
    background: transparent; border: 1px solid var(--bordure);
    border-radius: 8px; color: var(--texte);
    padding: 0 14px; height: 34px; font-size: 0.8rem;
    cursor: pointer; transition: border-color .2s, background .2s;
  }
  .btn-deconnexion:hover { border-color: var(--rouge); background: rgba(232,0,13,.08); }

  /* ── Contenu ── */
  .contenu { padding: 48px 40px 60px; max-width: 1200px; margin: 0 auto; }
  .titre-page { margin-bottom: 28px; }
  .titre-page h1 { font-size: 1.85rem; font-weight: 700; margin-bottom: 4px; }
  .titre-page p { color: var(--gris); font-size: 0.9rem; }

  /* ── Filtres ── */
  .filtres { display: flex; gap: 8px; margin-bottom: 36px; flex-wrap: wrap; }
  .filtre {
    padding: 6px 18px; border-radius: 20px;
    font-size: 0.82rem; font-weight: 500; cursor: pointer;
    border: 1px solid var(--bordure); background: var(--surface);
    color: var(--gris); user-select: none;
    transition: background .2s, border-color .2s, color .2s;
  }
  .filtre.actif { background: var(--rouge); color: #fff; border-color: var(--rouge); }
  .filtre:not(.actif):hover { border-color: var(--rouge); color: var(--texte); }

  /* ── Grille films ── */
  .grille {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 24px;
  }
  .film {
    background: var(--card); border-radius: 12px; overflow: hidden;
    border: 1px solid var(--bordure); transition: transform .2s, border-color .2s;
  }
  .film:hover { transform: translateY(-4px); border-color: var(--rouge); }
  .film-image { position: relative; aspect-ratio: 2/3; overflow: hidden; }
  .film-image img {
    width: 100%; height: 100%; object-fit: cover; display: block;
    transition: transform .3s;
  }
  .film:hover .film-image img { transform: scale(1.05); }
  .note {
    position: absolute; top: 8px; right: 8px;
    background: rgba(0,0,0,.75); color: var(--or);
    font-size: 0.75rem; font-weight: 600;
    padding: 3px 8px; border-radius: 20px;
  }
  .film-infos { padding: 14px; }
  .film-titre { font-weight: 600; font-size: 0.92rem; margin-bottom: 6px; }
  .film-meta {
    display: flex; align-items: center; gap: 8px;
    font-size: 0.78rem; color: var(--gris); margin-bottom: 12px;
  }
  .genre {
    background: rgba(232,0,13,.15); color: var(--rouge);
    padding: 2px 8px; border-radius: 4px; font-weight: 500;
  }
  .btn-reserver {
    width: 100%; padding: 8px; background: var(--rouge); color: #fff;
    border: none; border-radius: 6px; font-size: 0.82rem; font-weight: 600;
    cursor: pointer; transition: background .2s, box-shadow .2s;
  }
  .btn-reserver:hover { background: var(--rouge-hover); box-shadow: 0 0 12px rgba(232,0,13,.4); }
  .btn-voir-plus {
    display: block; margin: 40px auto 0; padding: 11px 36px;
    background: transparent; color: var(--texte);
    border: 1px solid var(--bordure); border-radius: 8px;
    font-size: 0.9rem; font-weight: 500; cursor: pointer;
    transition: border-color .2s, background .2s;
  }
  .btn-voir-plus:hover { border-color: var(--rouge); background: rgba(232,0,13,.07); }

  /* ── Footer ── */
  footer { background: var(--surface); border-top: 1px solid var(--bordure); padding: 36px 40px; }
  .footer-contenu {
    max-width: 1200px; margin: 0 auto;
    display: flex; align-items: flex-start; gap: 40px; flex-wrap: wrap;
  }
  .logo-footer {
    font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem;
    color: var(--rouge); display: block; margin-bottom: 6px;
  }
  .footer-marque p { color: var(--gris); font-size: 0.78rem; }
  .footer-liens { margin-left: auto; display: flex; gap: 28px; flex-wrap: wrap; align-items: center; }
  .footer-liens a { color: var(--gris); text-decoration: none; font-size: 0.82rem; transition: color .2s; }
  .footer-liens a:hover { color: var(--texte); }
  .footer-icones { display: flex; gap: 14px; align-items: center; }
  .footer-icones a { color: var(--gris); font-size: 1.1rem; text-decoration: none; transition: color .2s; }
  .footer-icones a:hover { color: var(--rouge); }

  @media (max-width: 640px) {
    .navbar { padding: 0 16px; gap: 16px; }
    .menu { display: none; }
    .recherche { width: 130px; }
    .contenu { padding: 28px 16px 40px; }
    footer { padding: 24px 16px; }
    .footer-liens { margin-left: 0; }
  }
`;
