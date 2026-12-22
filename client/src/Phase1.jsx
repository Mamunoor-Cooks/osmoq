import { useEffect, useState } from 'react';
import AboutContent from './components/AboutContent.jsx';
import Hero from './components/Hero.jsx';
import { Drip, Logo, Social } from './components/Icons.jsx';
import Steps from './components/Steps.jsx';
import { CONTACT, LANGUAGES, SOCIAL } from './config.js';

function Header() {
  const [open, setOpen] = useState(''); // '', 'menu' or 'language'
  const toggle = (name) => setOpen(open === name ? '' : name);
  return (
    <header className="site one" onKeyDown={(e) => { if (e.key === 'Escape') setOpen(''); }}>
      <div className="wrap nav">
        <a href="#home" aria-label="Osmoq home"><Logo /></a>
        <button className="menu" aria-expanded={open === 'menu'} aria-controls="site-menu" onClick={() => toggle('menu')}>{open === 'menu' ? 'Close' : 'Menu'}</button>
        <nav id="site-menu" aria-label="Main" className={open === 'menu' ? 'open' : ''} onClick={() => setOpen('')}>
          <a href="#home">Home</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <div className="language">
          <button aria-label="Choose language" aria-expanded={open === 'language'} aria-controls="language-list" onClick={() => toggle('language')}>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9.500" /><path d="M2.500 12h19M12 2.500c-6 6-6 13 0 19M12 2.500c6 6 6 13 0 19" /></svg>
          </button>
          {open === 'language' && <ul id="language-list">{LANGUAGES.map(([code, name]) => <li key={code}><button lang={code} aria-pressed={code === document.documentElement.lang} onClick={() => setOpen('')}>{name}</button></li>)}</ul>}
        </div>
      </div>
      <Drip />
    </header>
  );
}

const phoneLink = (n) => `tel:${n.replace(/[^\d+]/g, '')}`;

function Footer() {
  return (
    <footer id="contact">
      <div className="wrap foot">
        <div>
          <Logo />
          <ul className="social">{Object.entries(SOCIAL).map(([name, url]) => <li key={name}>{url ? <a href={url} target="_blank" rel="noreferrer" aria-label={`Osmoq on ${name}`}><Social name={name} /></a> : <span><Social name={name} /><span className="sr">{name}, coming soon</span></span>}</li>)}</ul>
          <p>© {new Date().getFullYear()} Osmoq. All rights reserved.</p>
        </div>
        <address>
          <h2>Contact</h2>
          {CONTACT.address && <p>Address: {CONTACT.address}</p>}
          {CONTACT.phone && <p>Phone: <a href={phoneLink(CONTACT.phone)}>{CONTACT.phone}</a></p>}
          {CONTACT.email && <p>Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>}
          {!Object.values(CONTACT).some(Boolean) && <p>Contact details coming soon.</p>}
        </address>
      </div>
    </footer>
  );
}

export default function Phase1() {
  // Go to the right section on arrival. Links shared before Phase 1, such as #/about, still work.
  useEffect(() => { document.getElementById(location.hash.replace(/^#\/?/, ''))?.scrollIntoView({ behavior: 'instant' }); }, []);
  return (
    <div className="page">
      <Header />
      <main>
        <div id="home"><Hero /></div>
        <section className="wrap section" id="about"><AboutContent /></section>
        <section className="wrap section" id="how-it-works"><h2>How Osmoq works</h2><Steps /></section>
      </main>
      <Footer />
    </div>
  );
}
