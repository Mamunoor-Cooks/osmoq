import { useRef, useState } from 'react';
import { Icon, Mark } from './Icons.jsx';

const GROUNDS = [['Sunshine', '#ffc928'], ['Lagoon', '#8fe3da'], ['Sky', '#a9c4ff'], ['Blossom', '#ffc2d6'], ['Paper', '#ffffff']];
const STICKERS = ['globe', 'plane', 'rocket', 'car', 'temple', 'puzzle', 'heart', 'star', 'crown', 'palette', 'trophy', 'brain'];
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export default function Designer() {
  const [question, setQuestion] = useState('Which planet has the most famous rings?');
  const [answers, setAnswers] = useState(['Mars', 'Saturn', 'Venus', 'Mercury']);
  const [right, setRight] = useState(1);
  const [ground, setGround] = useState('#8fe3da');
  const [items, setItems] = useState([{ id: 1, name: 'globe', x: 14, y: 70 }, { id: 2, name: 'plane', x: 84, y: 26 }]);
  const [sel, setSel] = useState(null);
  const stage = useRef(null);
  const drag = useRef(null);
  const nextId = useRef(3);

  const move = (id, x, y) => setItems((l) => l.map((s) => (s.id === id ? { ...s, x: clamp(x, 7, 93), y: clamp(y, 12, 88) } : s)));
  const add = (name) => {
    const id = nextId.current++;
    setItems((l) => [...l, { id, name, x: 30 + ((id * 17) % 45), y: 74 }]);
    setSel(id);
  };
  const remove = (id) => { setItems((l) => l.filter((s) => s.id !== id)); setSel(null); };

  const down = (e, s) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const r = stage.current.getBoundingClientRect();
    drag.current = { r, dx: e.clientX - r.left - (s.x / 100) * r.width, dy: e.clientY - r.top - (s.y / 100) * r.height };
    setSel(s.id);
  };
  const onMove = (e, s) => {
    const d = drag.current;
    if (d) move(s.id, ((e.clientX - d.r.left - d.dx) / d.r.width) * 100, ((e.clientY - d.r.top - d.dy) / d.r.height) * 100);
  };
  const key = (e, s) => {
    const step = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key];
    if (step) { e.preventDefault(); move(s.id, s.x + step[0], s.y + step[1]); }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(s.id); }
  };

  return (
    <div className="designer">
      <div className="tools">
        <fieldset><legend>Background</legend>
          <div className="swatches">{GROUNDS.map(([n, c]) => <button key={c} aria-label={n} title={n} aria-pressed={ground === c} style={{ background: c }} onClick={() => setGround(c)} />)}</div>
        </fieldset>
        <fieldset><legend>Add a sticker</legend>
          <div className="stickers">{STICKERS.map((n) => <button key={n} aria-label={`Add ${n}`} onClick={() => add(n)}><Icon name={n} /></button>)}</div>
        </fieldset>
        <button className="remove" disabled={!sel} onClick={() => remove(sel)}>Remove sticker</button>
      </div>
      <div className="slide">
        <div className="stage" ref={stage} style={{ background: ground }} onPointerDown={(e) => e.target === e.currentTarget && setSel(null)}>
          <textarea id="designer-question" aria-label="Question" maxLength={90} rows={2} value={question} onChange={(e) => setQuestion(e.target.value)} />
          {items.map((s) => (
            <button key={s.id} className={`sticker ${sel === s.id ? 'on' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%` }} aria-label={`${s.name} sticker. Drag or use arrow keys to move, Delete to remove.`}
              onPointerDown={(e) => down(e, s)} onPointerMove={(e) => onMove(e, s)} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onFocus={() => setSel(s.id)} onKeyDown={(e) => key(e, s)}><Icon name={s.name} /></button>
          ))}
        </div>
        <div className="answers edit">
          {answers.map((a, i) => (
            <div key={i} className={`tile c${i}`}>
              <Mark i={i} />
              <input id={`designer-answer-${i}`} aria-label={`Answer ${i + 1}`} maxLength={40} value={a} onChange={(e) => setAnswers(answers.map((v, j) => (j === i ? e.target.value : v)))} />
              <label className="tick" title="Mark as the right answer"><input type="radio" name="designer-right" aria-label={`Answer ${i + 1} is right`} checked={right === i} onChange={() => setRight(i)} /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L20 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg></label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
