import { useRef, useState } from 'react';
import { Art, Mark } from './Icons.jsx';
import { ANIMATIONS, BOXES, FONTS, ItemArt, QUESTION_ANIMATIONS, SHAPES, groundStyle, itemStyle, questionStyle } from './SlideArt.jsx';
import { STICKERS, STICKER_GROUPS } from '../data/stickers.js';
import { readPhoto } from '../lib/photo.js';

const dots = (c, d) => `radial-gradient(${d} 12%, transparent 13%) 0 0 / 34px 34px, ${c}`;
const GROUNDS = [
  ['Sunshine', '#ffc928'], ['Lagoon', '#8fe3da'], ['Sky', '#a9c4ff'], ['Blossom', '#ffc2d6'], ['Paper', '#ffffff'], ['Night', '#2a2870'],
  ['Sunset', 'linear-gradient(160deg, #ffb347, #ff6f91)'], ['Ocean', 'linear-gradient(180deg, #a5e8ff, #3a7bd5)'], ['Meadow', 'linear-gradient(180deg, #bfe9ff 55%, #8fd16a 55%)'],
  ['Candy dots', dots('#ffe0ec', '#ff8fb5')], ['Mint dots', dots('#d8f7ec', '#58c9a3')], ['Stripes', 'repeating-linear-gradient(45deg, #fff0b8 0 22px, #ffe07a 22px 44px)'],
];
const TABS = ['Background', 'Icons', 'Photos', 'Text', 'Shapes', 'Question'];
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const nameOf = (i) => (i.kind ? i.kind : i.name.replaceAll('_', ' '));

const Pick = ({ id, label, value, options, onChange }) => (
  <label htmlFor={id}>{label}<select id={id} value={value} onChange={(e) => onChange(e.target.value)}>{Object.entries(options).map(([k, v]) => <option key={k} value={k}>{Array.isArray(v) ? v[0] : v}</option>)}</select></label>
);
const Slider = ({ id, label, ...rest }) => <label htmlFor={id}>{label}<input id={id} type="range" {...rest} /></label>;
const Color = ({ id, label, value, onChange }) => <label htmlFor={id}>{label}<input id={id} type="color" value={value} onChange={(e) => onChange(e.target.value)} /></label>;

// Edits one slide. `onChange` gets a function that takes the slide and returns the new one.
export default function Designer({ slide, onChange }) {
  const { question, answers, right, items } = slide;
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState('Background');
  const [find, setFind] = useState('');
  const [error, setError] = useState('');
  const [history, setHistory] = useState({ past: [], next: [] });
  const stage = useRef(null);
  const drag = useRef(null);
  const lastEdit = useRef(0);
  const chosen = items.find((i) => i.id === sel);

  // Quick edits in a row, such as typing or dragging, undo as one step.
  const change = (fn) => {
    const now = performance.now();
    if (now - lastEdit.current > 700) setHistory((h) => ({ past: [...h.past.slice(-39), slide], next: [] }));
    lastEdit.current = now;
    onChange(fn);
  };
  const step = (from, to) => {
    if (!history[from].length) return;
    const target = history[from].at(-1);
    setHistory((h) => ({ ...h, [from]: h[from].slice(0, -1), [to]: [...h[to], slide] }));
    lastEdit.current = 0;
    onChange(() => target);
  };

  const set = (patch) => change((s) => ({ ...s, ...patch }));
  const setItem = (id, patch) => change((s) => ({ ...s, items: s.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) }));
  const move = (id, x, y) => setItem(id, { x: clamp(x, 3, 97), y: clamp(y, 5, 95) });
  const add = (item) => {
    lastEdit.current = 0;
    const id = Math.max(0, ...items.map((i) => i.id)) + 1;
    change((s) => ({ ...s, items: [...s.items, { id, x: 22 + ((id * 17) % 56), y: 78, size: 14, ...item }] }));
    setSel(id);
  };
  const remove = (id) => { lastEdit.current = 0; change((s) => ({ ...s, items: s.items.filter((i) => i.id !== id) })); setSel(null); };
  const layer = (front) => change((s) => { const i = s.items.find((x) => x.id === sel), rest = s.items.filter((x) => x.id !== sel); return { ...s, items: front ? [...rest, i] : [i, ...rest] }; });

  const upload = async (e, max, then) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    try { then(await readPhoto(file, max)); } catch (err) { setError(err.message); }
  };

  const box = () => stage.current.getBoundingClientRect();
  const down = (e, i) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const r = box();
    drag.current = { r, dx: e.clientX - r.left - (i.x / 100) * r.width, dy: e.clientY - r.top - (i.y / 100) * r.height };
    setSel(i.id);
  };
  const onMove = (e, i) => {
    const d = drag.current;
    if (d) move(i.id, ((e.clientX - d.r.left - d.dx) / d.r.width) * 100, ((e.clientY - d.r.top - d.dy) / d.r.height) * 100);
  };
  const reach = (e, i, r) => Math.hypot(e.clientX - r.left - (i.x / 100) * r.width, e.clientY - r.top - (i.y / 100) * r.height);
  const grab = (e, i) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    const r = box();
    drag.current = { r, from: Math.max(8, reach(e, i, r)), size: i.size ?? 14 };
  };
  const onGrab = (e, i) => { const d = drag.current; if (d) setItem(i.id, { size: clamp((d.size * reach(e, i, d.r)) / d.from, 5, 80) }); };
  const drop = () => { drag.current = null; };
  const key = (e, i) => {
    const by = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
    if (by) { e.preventDefault(); move(i.id, i.x + by[0], i.y + by[1]); }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(i.id); }
  };

  const wanted = find.trim().toLowerCase();
  const shown = STICKERS.filter((s) => s.label.includes(wanted) || s.group.toLowerCase().includes(wanted));
  const ground = slide.photo ? '' : slide.ground;

  return (
    <div className="designer">
      <div className="tools">
        <div className="tool-tabs" role="group" aria-label="Design tools">{TABS.map((t) => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>

        {tab === 'Background' && <>
          <div className="swatches">{GROUNDS.map(([n, c]) => <button key={n} aria-label={n} title={n} aria-pressed={ground === c} style={{ background: c }} onClick={() => set({ ground: c, photo: undefined })} />)}</div>
          <Color id="ground-color" label="Any colour" value={/^#[0-9a-f]{6}$/i.test(slide.ground) ? slide.ground : '#ffffff'} onChange={(c) => set({ ground: c, photo: undefined })} />
          <label className="file" htmlFor="ground-photo">Use a photo<input id="ground-photo" type="file" accept="image/*" onChange={(e) => upload(e, 960, (photo) => set({ photo }))} /></label>
          {slide.photo && <button className="soft" onClick={() => set({ photo: undefined })}>Remove background photo</button>}
        </>}

        {tab === 'Icons' && <>
          <input id="sticker-search" type="search" aria-label="Search icons" placeholder="Search icons" value={find} onChange={(e) => setFind(e.target.value)} />
          <div className="sticker-list">
            {STICKER_GROUPS.map((g) => { const list = shown.filter((s) => s.group === g); return list.length > 0 && <div key={g}><h4>{g}</h4><div className="stickers">{list.map((s) => <button key={s.name} title={s.label} aria-label={`Add ${s.label}`} onClick={() => add({ name: s.name })}><Art file={s.name} /></button>)}</div></div>; })}
            {!shown.length && <p>No icons match “{find}”.</p>}
          </div>
        </>}

        {tab === 'Photos' && <>
          <label className="file" htmlFor="add-photo">Upload a photo<input id="add-photo" type="file" accept="image/*" onChange={(e) => upload(e, 480, (src) => add({ kind: 'photo', src, size: 22, frame: 'rounded' }))} /></label>
          <p className="tip">Only use pictures you have the right to use. Please don’t add photos of children.</p>
        </>}

        {tab === 'Text' && Object.entries(FONTS).map(([id, [label, family]]) => <button key={id} className="soft" style={{ fontFamily: family, fontSize: 20 }} onClick={() => add({ kind: 'text', text: 'Your text', font: id, color: '#32309a', y: 16 })}>Add {label.toLowerCase()} text</button>)}

        {tab === 'Shapes' && <div className="stickers">{Object.keys(SHAPES).map((s) => <button key={s} title={s} aria-label={`Add ${s}`} onClick={() => add({ kind: 'shape', shape: s, color: '#e0487f' })}><svg viewBox="0 0 100 100" fill="#32309a">{SHAPES[s]}</svg></button>)}</div>}

        {tab === 'Question' && <>
          <Pick id="question-font" label="Font" value={slide.font ?? 'bubblegum'} options={FONTS} onChange={(font) => set({ font })} />
          <Pick id="question-box" label="Box" value={slide.box ?? 'white'} options={BOXES} onChange={(b) => set({ box: b, ink: undefined })} />
          <Pick id="question-anim" label="Animation" value={slide.qAnim ?? ''} options={QUESTION_ANIMATIONS} onChange={(qAnim) => set({ qAnim })} />
          <Color id="question-color" label="Text colour" value={questionStyle(slide).color} onChange={(ink) => set({ ink })} />
        </>}
        {error && <p className="error" role="alert">{error}</p>}
      </div>

      <div className="slide">
        <div className="tool-bar">
          {chosen ? <>
            {chosen.kind === 'text' && <input id="item-text" aria-label="Text" maxLength={60} value={chosen.text} onChange={(e) => setItem(sel, { text: e.target.value })} />}
            {chosen.kind === 'text' && <Pick id="item-font" label="Font" value={chosen.font} options={FONTS} onChange={(font) => setItem(sel, { font })} />}
            {(chosen.kind === 'text' || chosen.kind === 'shape') && <Color id="item-color" label="Colour" value={chosen.color} onChange={(color) => setItem(sel, { color })} />}
            {chosen.kind === 'photo' && <Pick id="item-frame" label="Shape" value={chosen.frame} options={{ rounded: 'Rounded', round: 'Circle', polaroid: 'Photo print', plain: 'Plain' }} onChange={(frame) => setItem(sel, { frame })} />}
            <Pick id="item-anim" label="Animation" value={chosen.anim ?? ''} options={ANIMATIONS} onChange={(anim) => setItem(sel, { anim })} />
            <Slider id="item-size" label="Size" min="5" max="80" value={chosen.size ?? 14} onChange={(e) => setItem(sel, { size: +e.target.value })} />
            <Slider id="item-rot" label="Turn" min="-180" max="180" value={chosen.rot ?? 0} onChange={(e) => setItem(sel, { rot: +e.target.value })} />
            <button onClick={() => setItem(sel, { flip: !chosen.flip })}>Flip</button>
            <button onClick={() => layer(true)}>To front</button><button onClick={() => layer(false)}>To back</button>
            <button onClick={() => { const { id, ...copy } = chosen; add({ ...copy, x: clamp(chosen.x + 6, 3, 97), y: clamp(chosen.y + 6, 5, 95) }); }}>Duplicate</button>
            <button className="danger" onClick={() => remove(sel)}>Remove</button>
          </> : <p className="tip">Select anything on the slide to resize, turn or animate it.</p>}
          <span className="undo"><button disabled={!history.past.length} onClick={() => step('past', 'next')}>Undo</button><button disabled={!history.next.length} onClick={() => step('next', 'past')}>Redo</button></span>
        </div>

        <div className="stage" ref={stage} style={groundStyle(slide)} onPointerDown={(e) => e.target === e.currentTarget && setSel(null)}>
          <textarea id="designer-question" className={`q box-${slide.box ?? 'white'} ${slide.qAnim ? `an-${slide.qAnim}` : ''}`} key={slide.qAnim} style={questionStyle(slide)} aria-label="Question" placeholder="Type your question" maxLength={90} rows={2} value={question} onFocus={() => setSel(null)} onChange={(e) => set({ question: e.target.value })} />
          {items.map((i) => (
            <div key={i.id} className={`sticker ${sel === i.id ? 'on' : ''}`} style={itemStyle(i)}>
              <button aria-label={`${nameOf(i)} on the slide. Drag or use arrow keys to move, Delete to remove.`} onPointerDown={(e) => down(e, i)} onPointerMove={(e) => onMove(e, i)} onPointerUp={drop} onPointerCancel={drop} onFocus={() => setSel(i.id)} onClick={() => setSel(i.id)} onKeyDown={(e) => key(e, i)}><ItemArt key={i.anim} item={i} /></button>
              {sel === i.id && <span className="grip" aria-hidden="true" onPointerDown={(e) => grab(e, i)} onPointerMove={(e) => onGrab(e, i)} onPointerUp={drop} onPointerCancel={drop} />}
            </div>
          ))}
        </div>

        <div className="answers edit">
          {answers.map((a, i) => (
            <div key={i} className={`tile c${i}`}>
              <Mark i={i} />
              <input id={`designer-answer-${i}`} aria-label={`Answer ${i + 1}`} placeholder={`Answer ${i + 1}`} maxLength={40} value={a} onChange={(e) => set({ answers: answers.map((v, j) => (j === i ? e.target.value : v)) })} />
              <label className="tick" title="Mark as the right answer"><input type="radio" name="designer-right" aria-label={`Answer ${i + 1} is right`} checked={right === i} onChange={() => set({ right: i })} /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L20 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg></label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
