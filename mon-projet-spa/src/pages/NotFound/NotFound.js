// src/pages/NotFound/NotFound.js
import { injectStyles, cssCommun } from '../../styles.js';

const NotFound = () => {
  injectStyles('style-commun', cssCommun);

  return `
    <div style="
      min-height: 100vh;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      gap: 16px; color: #f0f0f5;
    ">
      <h1 style="font-size: 6rem; color: #e8000d; font-family: 'Bebas Neue', sans-serif; line-height:1;">404</h1>
      <p style="color: #8888aa; font-size: 1.1rem;">Page introuvable — la route demandée n'existe pas.</p>
      <button id="homeLink" style="
        margin-top: 8px; padding: 10px 28px;
        background: #e8000d; color: #fff; border: none;
        border-radius: 8px; font-size: 0.9rem; font-weight: 600;
        cursor: pointer;
      ">Retour à l'accueil</button>
    </div>
  `;
};

NotFound.afterRender = () => {
  document.getElementById('homeLink')?.addEventListener('click', () => {
    window.location.hash = '/';
  });
};

export default NotFound;

export default NotFound;
