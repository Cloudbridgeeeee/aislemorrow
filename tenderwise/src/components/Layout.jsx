import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, Mail } from 'lucide-react';
import Linkedin from './LinkedinIcon.jsx';
import { Link, useRouter } from '../lib/router.jsx';
import { Logo } from './Logo.jsx';
import { useTheme } from '../lib/hooks.js';
import { company } from '../data/company.js';

const NAV = [
  { to: '/#problem', label: 'Problem' },
  { to: '/#product', label: 'Product' },
  { to: '/#scanner', label: 'Scan a tender' },
  { to: '/aws', label: 'AWS' },
  { to: '/#story', label: 'Our story' },
  { to: '/#pricing', label: 'Pricing' },
];

export function ThemeSwitch() {
  const [dark, toggle] = useTheme();
  return (
    <button onClick={toggle} role="switch" aria-checked={dark} aria-label="Switch to 11:40 pm night mode"
      className="group relative flex h-9 w-[86px] items-center rounded-full border border-line bg-card px-1 text-[11px] font-mono">
      <span className={`absolute top-1 h-7 w-9 rounded-full bg-ink transition-transform duration-500 [transition-timing-function:cubic-bezier(.23,1,.32,1)] ${dark ? 'translate-x-[40px]' : ''}`} />
      <span className={`relative z-10 grid w-9 place-items-center ${dark ? 'text-muted' : 'text-paper'}`}><Sun size={14} /></span>
      <span className={`relative z-10 grid w-9 place-items-center ${dark ? 'text-paper' : 'text-muted'}`}><Moon size={14} /></span>
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { path } = useRouter();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-line bg-paper/85 backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="Tenderwise home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={`rounded-full px-3 py-2 text-[14px] text-muted transition hover:bg-card hover:text-ink ${path === n.to ? 'text-ink' : ''}`}>{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeSwitch />
          <Link to="/#contact" className="btn-primary hidden !py-2.5 sm:inline-flex">Book a walkthrough</Link>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <div id="mobile-nav" className={`overflow-hidden border-line bg-paper transition-[max-height] duration-500 lg:hidden ${open ? 'max-h-[480px] border-b' : 'max-h-0'}`}>
        <nav aria-label="Mobile" className="wrap flex flex-col py-3">
          {NAV.map((n, i) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="border-b border-line/60 py-3.5 font-display text-2xl" style={{ transitionDelay: `${i * 40}ms` }}>{n.label}</Link>
          ))}
          <Link to="/#contact" onClick={() => setOpen(false)} className="btn-primary mt-4">Book a walkthrough</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-night text-[#ece9e0]">
      <div className="wrap grid gap-10 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="[&_span]:text-[#ece9e0]"><Logo /></div>
          <p className="mt-4 max-w-sm text-[15px] text-[#a0a69e]">Tender reading software for SMEs and contractors. Every requirement, every deadline, every document, linked to its page.</p>
          <div className="mt-6 flex gap-3">
            <a href={company.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Tenderwise on LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10"><Linkedin size={17} /></a>
            <a href={`mailto:${company.email}`} aria-label="Email Tenderwise" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10"><Mail size={17} /></a>
          </div>
        </div>
        {[
          ['Product', [['/#product', 'Workspace'], ['/#scanner', 'Tender scanner'], ['/#how', 'How it works'], ['/#pricing', 'Pricing']]],
          ['Solutions', [['/#who', 'Who it’s for'], ['/#compare', 'Compare'], ['/#problem', 'Why bids fail']]],
          ['Company', [['/aws', 'Technology'], ['/#team', 'Team'], ['/#story', 'Our story'], ['/#contact', 'Contact']]],
          ['Legal', [['/privacy', 'Privacy'], ['/terms', 'Terms']]],
        ].map(([h, links]) => (
          <div key={h} className="md:col-span-2 last:md:col-span-1">
            <h3 className="font-mono text-xs text-[#a0a69e]">{h}</h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {links.map(([to, l]) => <li key={to}><Link to={to} className="hover:text-[#f2cf3c]">{l}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap overflow-hidden pb-6">
        <p className="select-none whitespace-nowrap font-display text-[19vw] font-semibold leading-none tracking-tighter text-white/[.05] md:text-[15vw]" aria-hidden="true">tenderwise</p>
        <div className="flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-sm text-[#a0a69e] sm:flex-row">
          <p>{company.copyright}. All rights reserved.</p>
          <p>{company.promise}</p>
        </div>
      </div>
    </footer>
  );
}
