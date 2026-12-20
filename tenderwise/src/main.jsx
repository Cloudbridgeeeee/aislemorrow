import { hydrateRoot, createRoot } from 'react-dom/client';
import App from './App.jsx';
import { normalize } from './lib/router.jsx';
import './styles/index.css';

const root = document.getElementById('root');
const path = normalize(window.location.pathname.replace(/\.html$/, '').replace(/\/index$/, ''));
const app = <App path={path} />;
// Hydrate only when the server HTML was rendered for this route (a host's SPA fallback may serve another page's HTML).
const rendered = root.dataset.route;
const routes = ['/', '/aws', '/app', '/privacy', '/terms'];
const expected = routes.includes(path) ? path : '/__missing';
if (root.hasChildNodes() && rendered === expected) hydrateRoot(root, app);
else { root.innerHTML = ''; createRoot(root).render(app); }
