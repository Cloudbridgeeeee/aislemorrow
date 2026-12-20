import { useEffect, useRef, useState } from 'react';

// Adds .is-in to every .reveal* element (and [data-reveal]) once it scrolls into view.
export function useRevealAll(dep) {
  useEffect(() => {
    document.documentElement.classList.remove('no-js');
    let els = [...document.querySelectorAll('.reveal, .reveal-x, .reveal-scale, [data-reveal]')].filter((e) => !e.classList.contains('is-in'));
    let raf = 0;
    // Reveal anything whose top has entered the viewport, including elements skipped by a fast scroll.
    const check = () => {
      raf = 0;
      const limit = window.innerHeight * 0.92;
      els = els.filter((e) => { if (e.getBoundingClientRect().top < limit) { e.classList.add('is-in'); return false; } return true; });
      if (!els.length) cleanup();
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    const cleanup = () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    const t = setTimeout(check, 60);
    return () => { cleanup(); clearTimeout(t); cancelAnimationFrame(raf); };
  }, [dep]);
}

export function useInView(options = { threshold: 0.3 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, options);
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

export function useCountUp(target, run, ms = 1400) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(target); return; }
    let raf; const t0 = performance.now();
    const tick = (t) => { const p = Math.min(1, (t - t0) / ms); setV(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);
  return v;
}

export function useScrollProgress(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / (total || 1))));
    };
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return p;
}

export function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains('dark')); }, []);
  const toggle = () => {
    const next = !dark; setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('tw-theme', next ? 'dark' : 'light'); } catch {}
  };
  return [dark, toggle];
}
