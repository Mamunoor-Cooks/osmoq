import { useState } from 'react';
import { Drip, Logo } from './Icons.jsx';

export const LINKS = [['play', 'Play'], ['olympiads', 'Olympiads'], ['join', 'Join'], ['how-it-works', 'How it works'], ['for-teachers', 'For teachers'], ['about', 'About']];

export default function SiteHeader() {
  const [open, setOpen] = useState(false); // the menu on small screens
  const here = location.hash.split('/')[1];
  return (
    <header className="site" onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}>
      <div className="wrap nav">
        <a href="#/" aria-label="Osmoq home"><Logo /></a>
        <button className="menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="site-menu" aria-label="Main" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {LINKS.map(([to, label]) => <a key={to} href={`#/${to}`} aria-current={here === to ? 'page' : undefined}>{label}</a>)}
        </nav>
        <a className="btn paper small" href="#/login">Log in</a>
      </div>
      <Drip />
    </header>
  );
}
