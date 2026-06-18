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

  .contenu { padding: 48px 40px 60px; max-width: 1200px; margin: 0 auto; width: 100%; }
  .titre-page { margin-bottom: 36px; }
  .titre-page h1 { font-size: 1.9rem; font-weight: 700; margin-bottom: 8px; }
  .titre-page p { color: var(--gris); font-size: 0.95rem; line-height: 1.6; }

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

  footer { background: var(--surface); border-top: 1px solid var(--bordure); padding: 40px; }
  .footer-contenu {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr 1fr;
    gap: 40px;
  }
  .footer-marque { }
  .logo-footer {
    font-family: 'Bebas Neue', sans-serif; font-size: 1.4rem;
    color: var(--rouge); display: block; margin-bottom: 8px; font-weight: 800;
  }
  .footer-marque p { color: var(--gris); font-size: 0.8rem; line-height: 1.6; }
  .footer-liens { 
    display: flex; gap: 20px; align-items: flex-start; justify-content: center;
  }
  .footer-liens a { 
    color: var(--gris); text-decoration: none; font-size: 0.85rem; 
    transition: color .2s; 
  }
  .footer-liens a:hover { color: var(--texte); }
  .footer-icones { 
    display: flex; gap: 14px; align-items: center; justify-content: flex-end;
  }
  .footer-icones a { 
    color: var(--gris); font-size: 1.2rem; text-decoration: none; 
    transition: transform .2s, color .2s; 
  }
  .footer-icones a:hover { color: var(--rouge); transform: translateY(-3px); }

  @media (max-width: 768px) {
    footer { padding: 28px 16px; }
    .footer-contenu { grid-template-columns: 1fr; gap: 24px; text-align: center; }
    .footer-liens { justify-content: center; }
    .footer-icones { justify-content: center; }
    
  }
`;

export const cssReservation = `
  .page-reservation {
    min-height: 100vh;
    padding: 40px 30px 60px;
    background: var(--bg);
    max-width: 1120px;
    margin: 0 auto;
  }
  .reservation-entete {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 28px;
  }
  .reservation-entete h1 {
    font-size: 2rem;
    margin: 0;
  }
  .reservation-entete p {
    color: var(--gris);
    max-width: 720px;
    line-height: 1.6;
  }
  .reservation-contenu {
    display: grid;
    grid-template-columns: 1.1fr 420px;
    gap: 30px;
  }
  .reservation-card,
  .reservation-sidebar {
    background: var(--surface);
    border: 1px solid var(--bordure);
    border-radius: 20px;
    padding: 24px;
  }
  .reservation-card h2,
  .reservation-sidebar h2 {
    margin-top: 0;
    margin-bottom: 18px;
    font-size: 1.25rem;
  }
  .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 18px;
  }
  .form-group label {
    font-size: 0.85rem;
    color: var(--gris);
    font-weight: 600;
  }
  .form-group select,
  .form-group input {
    height: 44px;
    border-radius: 12px;
    border: 1px solid var(--bordure);
    background: var(--card);
    color: var(--texte);
    padding: 0 14px;
    outline: none;
    font-size: 0.95rem;
  }
  .form-group input:focus,
  .form-group select:focus {
    border-color: var(--rouge);
    box-shadow: 0 0 14px rgba(232,0,13,.15);
  }
  .reservation-grid {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 10px;
    margin-top: 14px;
  }
  .siege {
    width: 100%;
    aspect-ratio: 1 / 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    border: 1px solid var(--bordure);
    background: var(--card);
    color: var(--texte);
    cursor: pointer;
    transition: transform .2s, border-color .2s, background .2s;
    font-size: 0.85rem;
  }
  .siege:hover { transform: translateY(-1px); border-color: var(--rouge); }
  .siege.selected {
    background: var(--rouge);
    color: #fff;
    border-color: var(--rouge);
  }
  .siege.indisponible {
    background: #272733;
    color: #666;
    cursor: not-allowed;
    border-color: #3a3a4f;
  }
  .legende {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 12px;
    color: var(--gris);
    font-size: 0.9rem;
  }
  .legende span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .legende .puce {
    width: 12px; height: 12px;
    border-radius: 50%;
    display: inline-block;
  }
  .legende .puce.disponible { background: #252533; }
  .legende .puce.selected { background: var(--rouge); }
  .legende .puce.indisponible { background: #555769; }
  .reservation-summary {
    margin-top: 20px;
    padding: 16px;
    border: 1px solid var(--bordure);
    border-radius: 16px;
    background: #0f0f16;
  }
  .reservation-summary p {
    margin: 0 0 10px;
    color: var(--gris);
  }
  .reservation-summary strong {
    color: var(--texte);
  }
  .btn-principal {
    width: 100%;
    padding: 14px 0;
    margin-top: 14px;
    background: var(--rouge);
    color: #fff;
    border: none;
    border-radius: 12px;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    transition: background .2s, box-shadow .2s;
  }
  .btn-principal:hover { background: var(--rouge-hover); box-shadow: 0 0 14px rgba(232,0,13,.45); }
  .success-message {
    margin-top: 18px;
    padding: 16px;
    background: rgba(46,147,98,.14);
    border: 1px solid rgba(46,147,98,.35);
    border-radius: 14px;
    color: #8fd4a2;
    font-weight: 600;
  }
  @media (max-width: 860px) {
    .reservation-contenu { grid-template-columns: 1fr; }
    .reservation-sidebar { order: -1; }
  }
`;
