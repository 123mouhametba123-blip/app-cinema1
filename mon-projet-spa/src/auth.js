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
  // Filtrer par email d'abord, puis vérifier le mdp
  const liste = await apiListerUtilisateurs(
    `email=${encodeURIComponent(email)}`
  );
  
  if (!Array.isArray(liste) || liste.length === 0) return null;
  
  const user = liste[0];
  // Vérifier le mot de passe
  return user.motdepasse === mdp ? user : null;
};

