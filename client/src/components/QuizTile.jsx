import { SlideArt } from './SlideArt.jsx';
import { status } from '../lib/store.js';

// `today` is a date like 2026-12-19, read as a local day.
export const niceDate = (d) => new Date(`${d}T00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'long' });

export default function QuizTile({ quiz }) {
  const state = status(quiz);
  return (
    <article className="quiz-card">
      <SlideArt slide={quiz.slides[0]} className="thumb" />
      <div className="quiz-info">
        <h3>{quiz.title}</h3>
        <p className="by">By {quiz.by}{quiz.sample && <span className="pill">Sample</span>}</p>
        {quiz.about && <p>{quiz.about}</p>}
        <p className="facts"><span>{quiz.level}</span><span>{quiz.slides.length} question{quiz.slides.length === 1 ? '' : 's'}</span><span>{quiz.seconds} seconds each</span></p>
        {state === 'soon' ? <p className="when">Opens {niceDate(quiz.opens)}</p> : state === 'closed' ? <p className="when">Closed {niceDate(quiz.closes)}</p>
          : <div className="enter"><a className="btn ink" href={`#/join/${quiz.code}`}>Enter</a><span>Code <strong>{quiz.code}</strong>{quiz.closes && <><br />Closes {niceDate(quiz.closes)}</>}</span></div>}
      </div>
    </article>
  );
}
