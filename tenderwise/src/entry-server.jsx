import { renderToString } from 'react-dom/server';
import App from './App.jsx';
export { ROUTES, canonical } from './data/routes.js';
export { company, founders } from './data/company.js';
export function render(path) { return renderToString(<App path={path} />); }
