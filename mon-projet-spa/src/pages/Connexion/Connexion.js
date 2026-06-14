// src/pages/Connexion/Connexion.js
import { injectStyles, cssCommun, cssAuth } from '../../styles.js';
import { apiVerifierConnexion, setSession } from '../../auth.js';
import { navigate } from '../../router.js';


const Connexion = () => {
  injectStyles('style-commun', cssCommun);
  injectStyles('style-auth', cssAuth);

  return `
    <div class="page-auth">
      <div class="auth-card">
        <h1 class="logo-titre">CINÉPRESTIGE</h1>

        <div class="champ">
          <label>Email</label>
          <input type="email" id="con-email" placeholder="adresse email" />
        </div>
        <div class="champ">
          <label>Mot de passe</label>
          <input type="password" id="con-mdp" placeholder="••••••" />
        </div>

        <div id="err-connexion" class="msg-erreur"></div>

        <button class="btn-principal" id="btn-connecter">SE CONNECTER</button>

        <p class="lien-bas">
          Pas encore de compte ?
          <a id="lien-inscription">S'inscrire</a>
        </p>
      </div>
    </div>
  `;
};

Connexion.afterRender = () => {
  document.getElementById('lien-inscription')?.addEventListener('click', () => {
    navigate('/');
  });

  document.getElementById('btn-connecter')?.addEventListener('click', async () => {
    const email  = document.getElementById('con-email').value.trim();
    const mdp    = document.getElementById('con-mdp').value;
    const errEl  = document.getElementById('err-connexion');

    errEl.textContent = '';

    if (!email || !mdp) {
      errEl.textContent = 'Veuillez remplir tous les champs.'; return;
    }

    try {
      const user = await apiVerifierConnexion({ email, mdp });
      if (!user) {
        errEl.textContent = 'Email ou mot de passe incorrect.'; return;
      }

      // Note: json-server renvoie aussi un champ `id`, mais la session utilise seulement les infos utiles
      setSession(user);
      navigate('/principale');
    } catch (e) {
      errEl.textContent = "Erreur serveur lors de la connexion.";
      console.error(e);
    }
  });

};

export default Connexion;
