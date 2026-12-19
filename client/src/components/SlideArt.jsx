import { Icon } from './Icons.jsx';

export const FONTS = {
  bubblegum: ['Bubblegum', "'Bubblegum Sans', cursive"], lucky: ['Lucky', "'Luckiest Guy', cursive"], hand: ['Handwriting', "'Patrick Hand', cursive"],
  pacifico: ['Fancy', "'Pacifico', cursive"], poppins: ['Simple', "'Poppins', sans-serif"],
};
export const ANIMATIONS = { '': 'None', float: 'Float', bounce: 'Bounce', spin: 'Spin', pulse: 'Pulse', wiggle: 'Wiggle', zoom: 'Zoom in', slide: 'Slide in' };
export const QUESTION_ANIMATIONS = { '': 'None', zoom: 'Zoom in', slide: 'Slide in', pulse: 'Pulse', wiggle: 'Wiggle' };
export const BOXES = { white: 'White', dark: 'Dark', clear: 'No box' };
export const SHAPES = {
  circle: <circle cx="50" cy="50" r="48" />, square: <rect x="3" y="3" width="94" height="94" rx="14" />, triangle: <path d="M50 5 97 92H3z" strokeLinejoin="round" />,
  star: <path d="M50 3l14.500 30 33 4.500-24 23 6 33L50 78 20.500 93.500l6-33-24-23 33-4.500z" />, heart: <path d="M50 92C18 68 4 52 4 33 4 18 15 9 27 9c10 0 18 5 23 14C55 14 63 9 73 9c12 0 23 9 23 24 0 19-14 35-46 59z" />,
  bubble: <path d="M14 8h72c7 0 11 5 11 12v40c0 7-4 12-11 12H48L26 94V72H14C7 72 3 67 3 60V20C3 13 7 8 14 8z" />, arrow: <path d="M4 36h50V12l43 38-43 38V64H4z" />,
};

export const groundStyle = (s) => (s.photo ? { background: `#fff url("${s.photo}") center / cover` } : { background: s.ground });
export const questionStyle = (s) => ({ fontFamily: FONTS[s.font ?? 'bubblegum']?.[1], color: s.ink ?? (s.box === 'dark' ? '#ffffff' : '#32309a') });

// Where an item sits. Sizes are a share of the slide's width, so a slide looks the same at any size.
export const itemStyle = (i) => ({ left: `${i.x}%`, top: `${i.y}%`, width: i.kind === 'text' ? 'max-content' : `${i.size ?? 14}%`, transform: `translate(-50%, -50%) rotate(${i.rot ?? 0}deg)` });

export function ItemArt({ item }) {
  const { kind, anim, flip } = item;
  return (
    <span className={`item-art ${anim ? `an-${anim}` : ''}`}>
      <span style={flip ? { transform: 'scaleX(-1)' } : undefined}>
        {kind === 'photo' ? <img src={item.src} alt="" draggable="false" className={`photo ${item.frame ?? ''}`} />
          : kind === 'text' ? <span className="words" style={{ color: item.color, fontFamily: FONTS[item.font]?.[1], fontSize: `${(item.size ?? 14) * 0.4}cqw` }}>{item.text || 'Text'}</span>
          : kind === 'shape' ? <svg viewBox="0 0 100 100" fill={item.color}>{SHAPES[item.shape]}</svg>
          : <Icon name={item.name} />}
      </span>
    </span>
  );
}

// A finished slide, as players and quiz lists see it.
export function SlideArt({ slide, className = '', children }) {
  return (
    <div className={`stage show ${className}`} style={groundStyle(slide)}>
      {children ?? <p className={`q box-${slide.box ?? 'white'} ${slide.qAnim ? `an-${slide.qAnim}` : ''}`} style={questionStyle(slide)}>{slide.question || 'New question'}</p>}
      {slide.items.map((i) => <div key={i.id} className="sticker" style={itemStyle(i)}><ItemArt item={i} /></div>)}
    </div>
  );
}
