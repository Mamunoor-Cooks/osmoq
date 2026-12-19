import { useCallback, useEffect, useRef, useState } from 'react';
import { TOPICS } from '../data/questions.js';
import { Art, Icon, Mark, Prop, Wave } from './Icons.jsx';

const SECONDS = 20;

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const deal = (questions) => shuffle(questions).map((x) => ({ ...x, right: x.a[0], options: shuffle(x.a) }));

const BADGES = ['Brave Beginner', 'Fact Finder', 'Sharp Thinker', 'Curiosity Hero'];

export default function QuizGame() {
  const [game, setGame] = useState(null); // { topic, cards }
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState(null); // answer text, or '' when time ran out
  const [left, setLeft] = useState(SECONDS);
  const [xp, setXp] = useState(0);
  const [gain, setGain] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hits, setHits] = useState(0);
  const panel = useRef(null);
  const nextBtn = useRef(null);

  const card = game?.cards[at];
  const done = game && !card;
  const playing = Boolean(card) && picked === null;

  const start = (topic) => {
    const questions = topic ? topic.questions : shuffle(TOPICS.flatMap((t) => t.questions)).slice(0, 5);
    setGame({ topic, cards: deal(questions) });
    setAt(0); setPicked(null); setLeft(SECONDS); setXp(0); setGain(0); setStreak(0); setHits(0);
  };

  const answer = useCallback((text) => {
    if (!playing) return;
    const ok = text === card.right;
    const won = ok ? 50 + Math.round((left / SECONDS) * 50) + streak * 10 : 0;
    setPicked(text); setGain(won); setXp((v) => v + won);
    setStreak(ok ? streak + 1 : 0);
    if (ok) setHits((v) => v + 1);
  }, [playing, card, left, streak]);

  const next = () => { setAt(at + 1); setPicked(null); setLeft(SECONDS); };

  // Countdown, measured from the clock so a slow tab cannot stretch it.
  useEffect(() => {
    if (!playing) return;
    const end = performance.now() + SECONDS * 1000;
    const id = setInterval(() => setLeft(Math.max(0, (end - performance.now()) / 1000)), 100);
    return () => clearInterval(id);
  }, [playing, at, game]);
  useEffect(() => { if (playing && left === 0) answer(''); }, [playing, left, answer]);

  // Keep keyboard focus inside the game as the screens change.
  useEffect(() => { if (game && picked === null) panel.current?.focus({ preventScroll: true }); }, [game, at, picked]);
  useEffect(() => { if (picked !== null) nextBtn.current?.focus({ preventScroll: true }); }, [picked]);

  const onKey = (e) => {
    const i = ['1', '2', '3', '4'].indexOf(e.key);
    if (playing && i >= 0) answer(card.options[i]);
  };

  return (
    <section className="band play" id="play">
      <Wave /><Prop name="backpack" at="left" />
      <div className="wrap">
        {!game && <>
          <div className="head"><h2>Pick a curiosity topic</h2><p>Three quick questions, 20 seconds each. Answer fast for more XP. No account needed.</p></div>
          <div className="topics">
            {TOPICS.map((t) => <button key={t.id} className={`t-${t.id}`} onClick={() => start(t)}><strong>{t.name}</strong><Icon name={t.icon} /></button>)}
            <button className="mix" onClick={() => start(null)}><strong>Surprise me</strong><Icon name="dice" /></button>
          </div>
        </>}

        {card && (
          <div className="game" ref={panel} tabIndex={-1} onKeyDown={onKey}>
            <div className="bar">
              <span>{game.topic?.name ?? 'Surprise mix'}, question {at + 1} of {game.cards.length}</span>
              <span>Streak {streak}</span><strong>{xp} XP</strong>
              <button className="quit" onClick={() => setGame(null)}>Quit</button>
            </div>
            <div className="timer" aria-hidden="true"><i style={{ width: `${(left / SECONDS) * 100}%` }} /><b>{Math.ceil(left)}</b></div>
            <h3>{card.q}</h3>
            <div className="answers">
              {card.options.map((o, i) => {
                const state = picked === null ? '' : o === card.right ? 'right' : o === picked ? 'wrong' : 'faded';
                return <button key={o} className={`tile c${i} ${state}`} disabled={picked !== null} onClick={() => answer(o)}><Mark i={i} /><span>{o}</span>{state === 'right' && <em>Correct</em>}{state === 'wrong' && <em>Your pick</em>}</button>;
              })}
            </div>
            <div className="result" aria-live="polite">
              {picked === null ? <p className="hint">Tap an answer, or press 1 to 4.</p> : <>
                <p><strong>{picked === card.right ? `Yes! +${gain} XP` : picked === '' ? "Time's up!" : 'Not this time.'}</strong> {card.fact}</p>
                <button ref={nextBtn} className="btn sun-b" onClick={next}>{at + 1 < game.cards.length ? 'Next question' : 'See my score'}</button>
              </>}
            </div>
          </div>
        )}

        {done && (
          <div className="game end" ref={panel} tabIndex={-1}>
            <Art file="sports_medal" className="badge" />
            <div>
              <h2>{xp} XP earned</h2>
              <p>You got {hits} of {game.cards.length} right and unlocked the <strong>{BADGES[Math.floor((hits / game.cards.length) * 3)]}</strong> badge.</p>
              <div className="row"><button className="btn sun-b" onClick={() => start(game.topic)}>Play again</button><button className="btn paper" onClick={() => setGame(null)}>Pick another topic</button></div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
