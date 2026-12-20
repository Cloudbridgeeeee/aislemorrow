import { Component, useEffect } from 'react';
import { Router, useRouter } from './lib/router.jsx';
import { Header, Footer } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Aws from './pages/Aws.jsx';
import Kit from './pages/Kit.jsx';
import { Privacy, Terms, NotFound } from './pages/Legal.jsx';
import { useRevealAll } from './lib/hooks.js';
import { ROUTES } from './data/routes.js';

class Boundary extends Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (this.state.err) return <div className="wrap py-24 text-center"><h1 className="h-display text-4xl">Something went wrong on this page.</h1><p className="mt-3 text-muted">Reload the page, or email ojoo@tenderwise.site if it keeps happening.</p></div>;
    return this.props.children;
  }
}

const PAGES = { '/': Home, '/aws': Aws, '/app': Kit, '/privacy': Privacy, '/terms': Terms };

function Routes() {
  const { path } = useRouter();
  const Page = PAGES[path] || NotFound;
  useRevealAll(path);
  useEffect(() => {
    const meta = ROUTES[path] || ROUTES['/404'];
    document.title = meta.title;
  }, [path]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <Header />
      <main id="main"><Boundary key={path}><Page /></Boundary></main>
      <Footer />
    </>
  );
}

export default function App({ path }) {
  return <Router initialPath={path}><Routes /></Router>;
}
