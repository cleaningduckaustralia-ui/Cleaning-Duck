import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Pre-rendered pages are hydrated. Anything else (404s, new blog posts) renders from scratch.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const here = window.location.pathname.slice(base.length).replace(/\/$/, '') || '/';
if (root.dataset.path === here) {
  ReactDOM.hydrateRoot(root, app);
} else {
  document.head.querySelectorAll('title, meta[name="description"], meta[name="robots"]').forEach((tag) => tag.remove());
  root.replaceChildren();
  ReactDOM.createRoot(root).render(app);
}
