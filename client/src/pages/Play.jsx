import { useState } from 'react';
import GamePlay, { shuffle } from '../components/GamePlay.jsx';
import { Icon } from '../components/Icons.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SitePage from '../components/SitePage.jsx';
import { TOPICS } from '../data/questions.js';

export default function Play() {
  const [game, setGame] = useState(null); // { title, questions }
  const start = (g) => { setGame(g); scrollTo({ top: 0, behavior: 'instant' }); };
  const surprise = () => start({ title: 'Surprise mix', questions: shuffle(TOPICS.flatMap((t) => t.questions)).slice(0, 5) });

  if (game) return <div className="sub"><SiteHeader /><main className="wrap sub-in"><GamePlay {...game} onExit={() => setGame(null)} /></main></div>;
  return (
    <SitePage title="Pick a curiosity topic" intro="Three quick questions, 20 seconds each. Answer fast for more XP. No account needed." art="video_game">
      <div className="topics">
        {TOPICS.map((t) => <button key={t.id} className={`t-${t.id}`} onClick={() => start({ title: t.name, questions: t.questions })}><strong>{t.name}</strong><Icon name={t.icon} /></button>)}
        <button className="mix" onClick={surprise}><strong>Surprise me</strong><Icon name="dice" /></button>
      </div>
    </SitePage>
  );
}
