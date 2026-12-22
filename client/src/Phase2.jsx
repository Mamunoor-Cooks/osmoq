import { useEffect, useState } from 'react';
import About from './pages/About.jsx';
import ForTeachers from './pages/ForTeachers.jsx';
import Home from './pages/Home.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import Play from './pages/Play.jsx';
import Explore from './pages/Explore.jsx';
import Join from './pages/Join.jsx';
import Login from './pages/Login.jsx';
import Panel from './pages/Panel.jsx';
import { account } from './lib/store.js';

// Page addresses start with "#/", such as #/login. Plain hashes such as #play are old links to sections that are now pages.
// Hash addresses work on GitHub Pages, which cannot send unknown paths back to this app.
const OLD = { '#play': '#/play', '#how': '#/how-it-works', '#teachers': '#/for-teachers', '#olympiads': '#/olympiads', '#about': '#/about' };
const PAGES = { play: Play, 'how-it-works': HowItWorks, 'for-teachers': ForTeachers, about: About };
const TITLES = { play: 'Play', 'how-it-works': 'How it works', 'for-teachers': 'For teachers', about: 'About', olympiads: 'Olympiads', join: 'Join a quiz', login: 'Log in', teacher: 'Teacher panel', org: 'Organisation panel' };
const read = () => {
  if (OLD[location.hash]) history.replaceState(null, '', OLD[location.hash]);
  return location.hash.startsWith('#/') ? location.hash.slice(2).split('/').filter(Boolean) : [];
};

export default function Phase2() {
  const [path, setPath] = useState(read);
  useEffect(() => {
    const on = () => {
      setPath(read());
      scrollTo({ top: 0, behavior: 'instant' });
    };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);

  const [page, ...rest] = path;
  useEffect(() => { document.title = TITLES[page] ? `${TITLES[page]} | Osmoq` : 'Osmoq'; }, [page]);
  // Each panel needs its own kind of account.
  if (page === 'teacher' || page === 'org') return account() === page ? <Panel key={page} role={page} path={rest} /> : <Login key={page} start={page} />;
  if (page === 'login') return <Login />;
  if (page === 'join') return <Join key={rest[0]} code={rest[0]} />;
  if (page === 'olympiads') return <Explore key={rest[0]} kind={rest[0] === 'quizzes' ? 'quiz' : 'olympiad'} />;
  const Page = PAGES[page] ?? Home;
  return <Page />;
}
