import { useState } from 'react';
import CodeForm from '../components/CodeForm.jsx';
import { Art } from '../components/Icons.jsx';
import QuizTile from '../components/QuizTile.jsx';
import SitePage from '../components/SitePage.jsx';
import { LEVELS, account, listed } from '../lib/store.js';

const Podium = () => (
  <div className="podium" aria-hidden="true">
    <Art file="party_popper" className="p-pop" /><Art file="star" className="p-star bob" />
    <div className="p2"><Art file="sports_medal" /><b>2</b></div>
    <div className="p1"><Art file="trophy" /><b>1</b></div>
    <div className="p3"><Art file="crown" /><b>3</b></div>
  </div>
);

export default function Explore({ kind }) {
  const [quizzes] = useState(listed);
  const [find, setFind] = useState('');
  const [level, setLevel] = useState('');
  const [from, setFrom] = useState('');
  const word = find.trim().toLowerCase();
  const ofKind = quizzes.filter((q) => q.kind === kind);
  const shown = ofKind.filter((q) => (!from || (from === 'org') === Boolean(q.org)) && (!level || q.level === level || q.level === LEVELS[0]) && `${q.title} ${q.by} ${q.about}`.toLowerCase().includes(word));
  const olympiad = kind === 'olympiad';
  return (
    <SitePage title={olympiad ? 'Olympiads' : 'Quizzes'} intro={olympiad ? 'Structured challenges set by teachers and organisations, for students preparing for their next big competition and anyone who wants to test their knowledge.' : 'Quick quizzes published by teachers and organisations.'}
      art={olympiad ? <Podium /> : 'video_game'} extra={<CodeForm id="explore-code" />}>
      <div className="filters">
        <nav className="seg" aria-label="What to show"><a href="#/olympiads" aria-current={olympiad ? 'page' : undefined}>Olympiads</a><a href="#/olympiads/quizzes" aria-current={olympiad ? undefined : 'page'}>Quizzes</a></nav>
        <input id="explore-search" type="search" aria-label="Search" placeholder="Search by name or organiser" value={find} onChange={(e) => setFind(e.target.value)} />
        <select id="explore-from" aria-label="Made by" value={from} onChange={(e) => setFrom(e.target.value)}><option value="">Made by anyone</option><option value="org">Organisations and their teachers</option><option value="teacher">Independent teachers</option></select>
        <select id="explore-level" aria-label="Age" value={level} onChange={(e) => setLevel(e.target.value)}><option value="">Any age</option>{LEVELS.slice(1).map((l) => <option key={l}>{l}</option>)}</select>
      </div>
      {shown.length ? <div className="quizzes">{shown.map((q) => <QuizTile key={q.id} quiz={q} />)}</div>
        : <div className="empty"><Art file="telescope" /><p>{ofKind.length ? 'Nothing matches your search.' : `No ${olympiad ? 'Olympiads' : 'quizzes'} have been published yet.`}</p></div>}
      <div className="host"><div><h2>Run your own</h2><p>Teachers and organisations can create an Olympiad, set its dates and share the code.</p></div><a className="btn ink" href={`#/${account() ?? 'teacher'}/olympiads`}>Create an Olympiad</a></div>
    </SitePage>
  );
}
