import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const RouterCtx = createContext({ path: '/', navigate: () => {} });

export function Router({ initialPath = '/', children }) {
  const [path, setPath] = useState(initialPath);
  useEffect(() => {
    const onPop = () => setPath(normalize(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const navigate = useCallback((to) => {
    const [p, hash] = to.split('#');
    const next = normalize(p || window.location.pathname);
    if (next !== path) {
      window.history.pushState({}, '', to);
      setPath(next);
      if (!hash) window.scrollTo({ top: 0 });
    } else {
      window.history.pushState({}, '', to);
    }
    if (hash) requestAnimationFrame(() => setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 30));
  }, [path]);
  return <RouterCtx.Provider value={{ path, navigate }}>{children}</RouterCtx.Provider>;
}

export const normalize = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/';
export const useRouter = () => useContext(RouterCtx);

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
