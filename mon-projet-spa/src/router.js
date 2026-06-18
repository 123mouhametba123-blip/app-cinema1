// src/router.js
// Association chemin → nom de page
const routes = {
  '/':            'Inscription',
  '/connexion':   'Connexion',
  '/principale':  'Principale',
  '/series':      'Series',
  '/reservation': 'Reservation',
  '/Acceuil':    'Acceuil',
};

const getRoutePath = (fullPath) => {
  return fullPath.split('?')[0] || '/';
};

const render = async (path) => {
  const app = document.getElementById('app');
  if (!app) return;

  const routePath = getRoutePath(path);
  const pageName = routes[routePath];

  let pageModule;

  try {
    if (!pageName) {
      pageModule = await import('./pages/NotFound/NotFound.js');
    } else {
      pageModule = await import(`./pages/${pageName}/${pageName}.js`);
    }

    const pageComponent = pageModule.default;
    app.innerHTML = pageComponent();

    if (pageComponent.afterRender) {
      pageComponent.afterRender();
    }

  } catch (error) {
    console.error(`Erreur de chargement : ${error}`);
    app.innerHTML = '<h1 style="color:white;padding:40px;">Erreur technique</h1>';
  }
};

export const navigate = (path) => {
  window.location.hash = path;
};

const handleHashChange = async () => {
  const path = window.location.hash.replace('#', '') || '/';
  await render(path);
};

export const initRouter = () => {
  window.addEventListener('hashchange', handleHashChange);
  handleHashChange();
};
