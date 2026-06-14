// src/auth.js — utilitaires partagés d'authentification

const API_BASE = 'http://localhost:3001';

// ===== Session (toujours côté front) =====
export const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem('cp_session'));
  } catch {
    return null;
  }
};

export const setSession = (user) => {
  localStorage.setItem('cp_session', JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem('cp_session');
};

// ===== Auth (désormais côté serveur json-server) =====
export const apiListerUtilisateurs = async (query = '') => {
  const url = `${API_BASE}/utilisateurs${query ? `?${query}` : ''}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Erreur API (${res.status})`);
  return res.json();
};

export const apiCreerUtilisateur = async (utilisateur) => {
  const res = await fetch(`${API_BASE}/utilisateurs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(utilisateur),
  });
  if (!res.ok) throw new Error(`Erreur API (${res.status})`);
  return res.json();
};

// Helpers concrets pour Inscription/Connexion
export const apiEmailExiste = async (email) => {
  const liste = await apiListerUtilisateurs(`email=${encodeURIComponent(email)}`);
  return Array.isArray(liste) && liste.length > 0;
};

export const apiVerifierConnexion = async ({ email, mdp }) => {
  // json-server permet /utilisateurs?email=...&motdepasse=...
  const liste = await apiListerUtilisateurs(
    `email=${encodeURIComponent(email)}&motdepasse=${encodeURIComponent(mdp)}`
  );
  return Array.isArray(liste) ? liste[0] || null : null;
};

