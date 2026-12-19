import { useState } from 'react';
import CodeForm from '../components/CodeForm.jsx';
import GamePlay from '../components/GamePlay.jsx';
import { Art } from '../components/Icons.jsx';
import { niceDate } from '../components/QuizTile.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { addResult, findByCode, status, toGame } from '../lib/store.js';

export default function Join({ code }) {
  const [quiz] = useState(() => (code ? findByCode(code) : null));
  const [name, setName] = useState('');
  const [playing, setPlaying] = useState(false);
  const state = quiz && status(quiz);
  const back = quiz?.kind === 'olympiad' ? 'olympiads' : 'olympiads/quizzes';

  if (playing) {
    return <div className="sub"><SiteHeader /><main className="wrap sub-in"><GamePlay title={quiz.title} questions={toGame(quiz)} seconds={quiz.seconds} player={name.trim()}
      onFinish={(r) => addResult({ quiz: quiz.id, name: name.trim(), ...r })} onExit={() => { location.hash = `#/${back}`; }} doneLabel="Find another" /></main></div>;
  }
  return (
    <div className="sub blue">
      <SiteHeader />
      <main className="wrap login-in">
        <Art file={quiz ? (quiz.kind === 'olympiad' ? 'trophy' : 'video_game') : 'student'} className="login-art" />
        <div className="login-card">
          {quiz && !state ? <>
            <h1>{quiz.title}</h1>
            <p>By {quiz.by}. {quiz.slides.length} question{quiz.slides.length === 1 ? '' : 's'}, {quiz.seconds} seconds each.</p>
            <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) setPlaying(true); }}>
              <label htmlFor="join-name">Choose a nickname</label>
              <input id="join-name" maxLength={16} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} placeholder="For example, Star Tiger" />
              <p className="note">Make one up. Don’t use your full name.</p>
              <button className="btn ink" disabled={!name.trim()}>Start playing</button>
            </form>
            <a href="#/join">Use a different code</a>
          </> : <>
            <h1>Join a quiz</h1>
            {code && <p className="error" role="alert">{state === 'soon' ? `“${quiz.title}” opens on ${niceDate(quiz.opens)}.` : state === 'closed' ? `“${quiz.title}” has closed.` : `We can’t find a quiz with the code ${code}. Check the numbers with your teacher.`}</p>}
            <CodeForm id="join-code" start={code} />
            <p className="note">In this demo, a quiz made by a teacher only opens in the same browser it was made in. To try it anywhere, use the code 246810.</p>
          </>}
        </div>
      </main>
    </div>
  );
}
