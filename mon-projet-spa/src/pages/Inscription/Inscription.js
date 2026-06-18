// src/pages/Inscription/Inscription.js
import { injectStyles, cssCommun, cssAuth } from '../../styles.js';
import { apiCreerUtilisateur, apiEmailExiste } from '../../auth.js';
import { navigate } from '../../router.js';


const Inscription = () => {
  injectStyles('style-commun', cssCommun);
  injectStyles('style-auth', cssAuth);

  return `
    <div class="page-auth">
      <div class="auth-card">
        <h1 class="logo-titre">CINÉPRESTIGE</h1>

        <div class="champ">
          <label>Nom</label>
          <input type="text" id="ins-nom" placeholder="Ba" />
        </div>
        <div class="champ">
          <label>Prénom</label>
          <input type="text" id="ins-prenom" placeholder="Mouhamed" />
        </div>
        <div class="champ">
          <label>Email</label>
          <input type="email" id="ins-email" placeholder="adresse email" />
        </div>
        <div class="champ">
          <label>Mot de passe</label>
          <input type="password" id="ins-mdp" placeholder="••••••" />
        </div>
        <div class="champ">
          <label>Confirmer le mot de passe</label>
          <input type="password" id="ins-confirm" placeholder="••••••" />
        </div>

        <div id="err-inscription" class="msg-erreur"></div>

        <button class="btn-principal" id="btn-inscrire">SOUMETTRE</button>

        <p class="lien-bas">
          Déjà un compte ?
          <a id="lien-connexion">Se connecter</a>
        </p>
      </div>
    </div>
    
  `;
};

Inscription.afterRender = () => {
  document.getElementById('lien-connexion')?.addEventListener('click', () => {
    navigate('/connexion');
  });

  document.getElementById('btn-inscrire')?.addEventListener('click', async () => {
    const nom     = document.getElementById('ins-nom').value.trim();
    const prenom  = document.getElementById('ins-prenom').value.trim();
    const email   = document.getElementById('ins-email').value.trim();
    const mdp     = document.getElementById('ins-mdp').value;
    const confirm = document.getElementById('ins-confirm').value;
    const errEl   = document.getElementById('err-inscription');

    errEl.textContent = '';

    if (!nom || !prenom || !email || !mdp || !confirm) {
      errEl.textContent = 'Veuillez remplir tous les champs.'; return;
    }
    if (mdp.length < 6) {
      errEl.textContent = 'Le mot de passe doit contenir au moins 6 caractères.'; return;
    }
    if (mdp !== confirm) {
      errEl.textContent = 'Les mots de passe ne correspondent pas.'; return;
    }

    try {
      const existe = await apiEmailExiste(email);
      if (existe) { errEl.textContent = 'Cet email est déjà utilisé.'; return; }

      await apiCreerUtilisateur({ nom, prenom, email, motdepasse: mdp });
      navigate('/connexion');
    } catch (e) {
      errEl.textContent = "Erreur serveur lors de l'inscription.";
      console.error(e);
    }
  });

};

export default Inscription;
